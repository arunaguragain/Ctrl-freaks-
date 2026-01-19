import cv2
import mediapipe as mp
import time
from collections import deque, Counter

# ==============================
# LANGUAGE MODE
# ==============================
LANGUAGE_MODE = "EN"   # "EN" or "NP"

# ==============================
# CONFIGURATION
# ==============================
BUFFER_SIZE = 15
STABILITY_RATIO = 0.7
HOLD_TIME = 1.5
FRAME_DELAY = 10
REQUIRED_CONFIRMATIONS = 2
SWIPE_THRESHOLD = 0.08

# ==============================
# INITIALIZE MEDIAPIPE
# ==============================
mp_hands = mp.solutions.hands
hands = mp_hands.Hands(
    static_image_mode=False,
    max_num_hands=1,
    model_complexity=0,
    min_detection_confidence=0.6,
    min_tracking_confidence=0.6
)
mp_draw = mp.solutions.drawing_utils

# ==============================
# GESTURE MAP
# ==============================
GESTURE_MAP = {
    (1,1,1,1,1): "EMERGENCY",
    (0,0,0,0,0): "WATER",
    (1,0,0,0,0): "THUMB",
    (0,1,0,0,0): "ATTENTION",
    (0,1,1,0,0): "TWO_FINGER"
}

# ==============================
# MESSAGES (BILINGUAL)
# ==============================
MESSAGES_EN = {
    "EMERGENCY": "EMERGENCY – Need help!",
    "WATER": "I need water.",
    "MEDICINE_TAKEN": "I have taken my medicine.",
    "CALL_NURSE": "Please call the nurse.",
    "HEADACHE": "I have a headache.",
    "STOMACH_PAIN": "I have stomach pain.",
    "LEFT_PAIN": "I have pain on my left side.",
    "RIGHT_PAIN": "I have pain on my right side.",
    "LEFT_DIRECTION": "Left side pain.",
    "RIGHT_DIRECTION": "Right side pain."
}

MESSAGES_NP = {
    "EMERGENCY": "आपतकालीन अवस्था – मद्दत चाहियो!",
    "WATER": "मलाई पानी चाहियो।",
    "MEDICINE_TAKEN": "मैले औषधि खाइसके।",
    "CALL_NURSE": "कृपया नर्सलाई बोलाउनुहोस्।",
    "HEADACHE": "मलाई टाउको दुखिरहेको छ।",
    "STOMACH_PAIN": "मलाई पेट दुखिरहेको छ।",
    "LEFT_PAIN": "मेरो बाँया पट्टि दुखिरहेको छ।",
    "RIGHT_PAIN": "मेरो दायाँ पट्टि दुखिरहेको छ।",
    "LEFT_DIRECTION": "बाँया पट्टि दुखाइ।",
    "RIGHT_DIRECTION": "दायाँ पट्टि दुखाइ।"
}

# ==============================
# UTILITIES
# ==============================
def count_fingers(hand, label):
    fingers = []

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
# STATE VARIABLES
# ==============================
gesture_buffer = deque(maxlen=BUFFER_SIZE)
last_gesture = ""
gesture_start_time = 0

prev_x = None
swipe_count = 0
swipe_direction = ""

# ==============================
# CAMERA
# ==============================
cap = cv2.VideoCapture(0)

while True:
    ret, frame = cap.read()
    if not ret:
        break

    frame = cv2.flip(frame, 1)
    rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
    result = hands.process(rgb)

    detected_gesture = ""
    patient_text = "Show gesture"
    text_color = (0, 255, 255)

    if result.multi_hand_landmarks:
        hand = result.multi_hand_landmarks[0]
        label = result.multi_handedness[0].classification[0].label
        mp_draw.draw_landmarks(frame, hand, mp_hands.HAND_CONNECTIONS)

        wrist = hand.landmark[0]
        index_tip = hand.landmark[8]
        thumb_tip = hand.landmark[4]
        thumb_joint = hand.landmark[2]

        fingers = count_fingers(hand, label)
        finger_count = sum(fingers)
        base_gesture = GESTURE_MAP.get(fingers, "")

        direction = ""
        if index_tip.y > wrist.y + 0.12:
            direction = "DOWN"
        elif index_tip.y < wrist.y - 0.12:
            direction = "UP"
        elif index_tip.x < wrist.x - 0.2:
            direction = "LEFT"
        elif index_tip.x > wrist.x + 0.2:
            direction = "RIGHT"

        thumb_direction = ""
        if thumb_tip.x < thumb_joint.x - 0.05:
            thumb_direction = "LEFT"
        elif thumb_tip.x > thumb_joint.x + 0.05:
            thumb_direction = "RIGHT"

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
            if thumb_direction == "LEFT":
                detected_gesture = "LEFT_DIRECTION"
            elif thumb_direction == "RIGHT":
                detected_gesture = "RIGHT_DIRECTION"
            else:
                detected_gesture = "MEDICINE_TAKEN"

        elif base_gesture in ["EMERGENCY", "WATER"]:
            detected_gesture = base_gesture

    if detected_gesture:
        gesture_buffer.append(detected_gesture)

    stable_gesture = ""
    if len(gesture_buffer) == BUFFER_SIZE:
        g, freq = Counter(gesture_buffer).most_common(1)[0]
        if freq / BUFFER_SIZE >= STABILITY_RATIO:
            stable_gesture = g

    now = time.time()
    if stable_gesture == last_gesture and stable_gesture:
        if now - gesture_start_time >= HOLD_TIME:
            if LANGUAGE_MODE == "EN":
                patient_text = MESSAGES_EN.get(stable_gesture, patient_text)
            else:
                patient_text = MESSAGES_NP.get(stable_gesture, patient_text)

            if stable_gesture == "EMERGENCY":
                text_color = (0,0,255)
    else:
        last_gesture = stable_gesture
        gesture_start_time = now

    cv2.putText(frame, patient_text, (20, 50),
                cv2.FONT_HERSHEY_SIMPLEX, 1, text_color, 2)

    cv2.putText(frame, f"Language: {LANGUAGE_MODE}",
                (450, 30),
                cv2.FONT_HERSHEY_SIMPLEX, 0.6, (0,255,0), 2)

    cv2.imshow("Hospital Gesture Communication System", frame)

    key = cv2.waitKey(FRAME_DELAY) & 0xFF
    if key == ord('q'):
        break
    elif key == ord('e'):
        LANGUAGE_MODE = "EN"
    elif key == ord('n'):
        LANGUAGE_MODE = "NP"

hands.close()
cap.release()
cv2.destroyAllWindows()
