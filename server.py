import cv2
import mediapipe as mp
import time
import base64
import numpy as np
from collections import deque, Counter
from flask import Flask, request, jsonify
from flask_socketio import SocketIO

# ==============================
# FLASK + SOCKET INIT
# ==============================
app = Flask(__name__)
socketio = SocketIO(app, cors_allowed_origins="*")

# ==============================
# CONFIG
# ==============================
LANGUAGE_MODE = "EN"

BUFFER_SIZE = 10
STABILITY_RATIO = 0.6
HOLD_TIME = 1.0
SWIPE_THRESHOLD = 0.08
REQUIRED_CONFIRMATIONS = 2

gesture_buffer = deque(maxlen=BUFFER_SIZE)
last_gesture = ""
gesture_start_time = 0

prev_x = None
swipe_count = 0
swipe_direction = ""

# ==============================
# MEDIAPIPE INIT
# ==============================
mp_hands = mp.solutions.hands
hands = mp_hands.Hands(
    static_image_mode=False,
    max_num_hands=1,
    model_complexity=0,
    min_detection_confidence=0.6,
    min_tracking_confidence=0.6
)

# ==============================
# GESTURE MAP
# ==============================
GESTURE_MAP = {
    (1,1,1,1,1): "EMERGENCY",
    (0,0,0,0,0): "WATER",
    (1,0,0,0,0): "THUMB",
    (0,1,0,0,0): "ATTENTION",
    (0,1,1,0,0): "TWO_FINGER",
    (1,1,0,0,0): "PEACE",
    (1,1,1,0,0): "THREE",
    (1,1,1,1,0): "FOUR"
}

# ==============================
# MESSAGES
# ==============================
MESSAGES_EN = {
    "EMERGENCY": "EMERGENCY – Need help!",
    "WATER": "WATER – Need water!",
    "MEDICINE_TAKEN": "Medicine taken",
    "CALL_NURSE": "NURSE – Call nurse!",
    "HEADACHE": "HEADACHE – Head pain!",
    "STOMACH_PAIN": "STOMACH PAIN – Stomach pain!",
    "LEFT_PAIN": "LEFT PAIN – Pain on left side!",
    "RIGHT_PAIN": "RIGHT PAIN – Pain on right side!"
}

# ==============================
# UTIL FUNCTIONS
# ==============================
def decode_image(base64_str):
    img_bytes = base64.b64decode(base64_str.split(",")[1])
    np_arr = np.frombuffer(img_bytes, np.uint8)
    return cv2.imdecode(np_arr, cv2.IMREAD_COLOR)

def count_fingers(hand, label):
    fingers = []

    # Thumb
    if label == "Right":
        fingers.append(1 if hand.landmark[4].x < hand.landmark[3].x else 0)
    else:
        fingers.append(1 if hand.landmark[4].x > hand.landmark[3].x else 0)

    tips = [8, 12, 16, 20]
    pips = [6, 10, 14, 18]

    for t, p in zip(tips, pips):
        fingers.append(1 if hand.landmark[t].y < hand.landmark[p].y - 0.02 else 0)

    return tuple(fingers)

# ==============================
# PREDICTION ENGINE
# ==============================
def predict_gesture(frame):
    global prev_x, swipe_count, swipe_direction
    global last_gesture, gesture_start_time

    frame = cv2.flip(frame, 1)
    rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
    result = hands.process(rgb)

    detected_gesture = None

    if result.multi_hand_landmarks:
        hand = result.multi_hand_landmarks[0]
        label = result.multi_handedness[0].classification[0].label

        wrist = hand.landmark[0]
        index_tip = hand.landmark[8]
        thumb_tip = hand.landmark[4]
        thumb_joint = hand.landmark[2]

        fingers = count_fingers(hand, label)
        finger_count = sum(fingers)
        base_gesture = GESTURE_MAP.get(fingers, "")
        
        # Debug logging
        print(f"🖐️ Fingers detected: {fingers} | Count: {finger_count} | Base gesture: {base_gesture}")

        # Direction
        direction = ""
        if index_tip.y > wrist.y + 0.12:
            direction = "DOWN"
        elif index_tip.y < wrist.y - 0.12:
            direction = "UP"
        elif index_tip.x < wrist.x - 0.2:
            direction = "LEFT"
        elif index_tip.x > wrist.x + 0.2:
            direction = "RIGHT"

        # Thumb direction
        thumb_direction = ""
        if thumb_tip.x < thumb_joint.x - 0.05:
            thumb_direction = "LEFT"
        elif thumb_tip.x > thumb_joint.x + 0.05:
            thumb_direction = "RIGHT"

        # Logic
        if finger_count == 1 and base_gesture == "ATTENTION":
            if direction == "UP":
                detected_gesture = "HEADACHE"
            elif direction == "DOWN":
                detected_gesture = "STOMACH_PAIN"
            elif direction in ["LEFT", "RIGHT"]:
                detected_gesture = f"{direction}_PAIN"

        elif finger_count == 2 and base_gesture == "TWO_FINGER":
            if prev_x is not None:
                dx = index_tip.x - prev_x
                if abs(dx) > SWIPE_THRESHOLD:
                    swipe_direction = "LEFT" if dx < 0 else "RIGHT"
                    swipe_count += 1
                    if swipe_count >= REQUIRED_CONFIRMATIONS:
                        detected_gesture = f"{swipe_direction}_PAIN"
            prev_x = index_tip.x
            if swipe_count == 0:
                detected_gesture = "CALL_NURSE"

        elif finger_count == 1 and base_gesture == "THUMB":
            if thumb_direction in ["LEFT", "RIGHT"]:
                detected_gesture = f"{thumb_direction}_PAIN"
            else:
                detected_gesture = "MEDICINE_TAKEN"

        elif base_gesture in ["EMERGENCY", "WATER"]:
            detected_gesture = base_gesture

    if detected_gesture:
        gesture_buffer.append(detected_gesture)

    if len(gesture_buffer) == BUFFER_SIZE:
        g, freq = Counter(gesture_buffer).most_common(1)[0]
        print(f"📊 Buffer analysis: {g} appears {freq}/{BUFFER_SIZE} times (need {STABILITY_RATIO*100}%)")
        if freq / BUFFER_SIZE >= STABILITY_RATIO:
            now = time.time()
            if g == last_gesture:
                if now - gesture_start_time >= HOLD_TIME:
                    print(f"✅ CONFIRMED GESTURE: {g}")
                    return g
            else:
                last_gesture = g
                gesture_start_time = now
                print(f"🔄 New gesture detected, starting hold timer: {g}")

    return None

# ==============================
# SOCKET EVENTS
# ==============================
@socketio.on("message")
def handle_frame(data):
    frame = decode_image(data)
    gesture = predict_gesture(frame)

    if gesture:
        socketio.emit("prediction", {
            "gesture": gesture,
            "message": MESSAGES_EN.get(gesture, "")
        })

# ==============================
# REST API ENDPOINT (for Node.js backend)
# ==============================
@app.route('/predict', methods=['POST'])
def predict():
    try:
        data = request.json
        frame_data = data.get('frameData', '')
        
        if not frame_data:
            return jsonify({'error': 'No frameData provided'}), 400
        
        frame = decode_image(frame_data)
        gesture = predict_gesture(frame)
        
        if gesture:
            return jsonify({
                'gesture': gesture,
                'message': MESSAGES_EN.get(gesture, '')
            })
        else:
            # No gesture detected, return null
            return jsonify({'gesture': None, 'message': None})
            
    except Exception as e:
        return jsonify({'error': str(e)}), 500

# ==============================
# RUN SERVER
# ==============================
if __name__ == "__main__":
    socketio.run(app, host="0.0.0.0", port=5005)
