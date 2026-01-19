import cv2
import mediapipe as mp
import math
import time
from collections import deque, Counter

# ==============================
# CONFIGURATION
# ==============================
BUFFER_SIZE = 15          # frames for consistency
STABILITY_RATIO = 0.7     # 70% agreement
HOLD_TIME = 1.5           # seconds
FRAME_DELAY = 10          # ms (CPU safe)

# ==============================
# INITIALIZE MEDIAPIPE
# ==============================
mp_hands = mp.solutions.hands
hands = mp_hands.Hands(
    static_image_mode=False,
    max_num_hands=1,
    model_complexity=0,     # lighter & stable
    min_detection_confidence=0.6,
    min_tracking_confidence=0.6
)
mp_draw = mp.solutions.drawing_utils

# ==============================
# UTILITIES
# ==============================
def distance(p1, p2):
    return math.sqrt((p1.x - p2.x) ** 2 + (p1.y - p2.y) ** 2)

def normalized_distance(p1, p2, ref):
    if ref == 0:
        return 0
    return distance(p1, p2) / ref

def count_fingers(hand):
    tips = [4, 8, 12, 16, 20]
    fingers = []

    # Thumb
    fingers.append(1 if hand.landmark[4].x < hand.landmark[3].x else 0)

    # Other fingers
    for tip in tips[1:]:
        fingers.append(
            1 if hand.landmark[tip].y < hand.landmark[tip - 2].y else 0
        )

    return fingers, sum(fingers)

# ==============================
# STATE VARIABLES
# ==============================
gesture_buffer = deque(maxlen=BUFFER_SIZE)
last_gesture = ""
gesture_start_time = 0

# ==============================
# CAMERA
# ==============================
cap = cv2.VideoCapture(0)

while True:
    success, frame = cap.read()
    if not success:
        break

    frame = cv2.flip(frame, 1)
    rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
    result = hands.process(rgb)

    detected_gesture = ""
    patient_text = "Show gesture"
    text_color = (0, 255, 255)

    if result.multi_hand_landmarks:
        for hand in result.multi_hand_landmarks:
            mp_draw.draw_landmarks(frame, hand, mp_hands.HAND_CONNECTIONS)

            # Landmarks
            wrist = hand.landmark[0]
            index_tip = hand.landmark[8]
            thumb_tip = hand.landmark[4]
            thumb_joint = hand.landmark[2]

            palm_size = distance(wrist, hand.landmark[9])
            fingers, finger_count = count_fingers(hand)

            # ==============================
            # PRIORITY-BASED GESTURE DETECTION
            # ==============================
            if finger_count == 5:
                detected_gesture = "EMERGENCY"

            elif finger_count == 0:
                detected_gesture = "WATER"

            elif fingers == [1, 0, 0, 0, 0]:
                detected_gesture = "MEDICINE_TAKEN"

            elif normalized_distance(index_tip, wrist, palm_size) < 0.8:
                detected_gesture = "NAUSEA"

            elif index_tip.y < wrist.y - 0.1:
                detected_gesture = "HEADACHE"

            elif index_tip.y > wrist.y + 0.15:
                side = "LEFT" if index_tip.x < 0.5 else "RIGHT"
                detected_gesture = f"{side}_STOMACH_PAIN"

            elif abs(index_tip.x - wrist.x) > 0.25:
                detected_gesture = "MEDICINE"

    # ==============================
    # TEMPORAL SMOOTHING (BUFFER)
    # ==============================
    if detected_gesture:
        gesture_buffer.append(detected_gesture)

    stable_gesture = ""
    if len(gesture_buffer) == BUFFER_SIZE:
        gesture, freq = Counter(gesture_buffer).most_common(1)[0]
        if freq / BUFFER_SIZE >= STABILITY_RATIO:
            stable_gesture = gesture

    # ==============================
    # HOLD LOGIC
    # ==============================
    now = time.time()
    if stable_gesture == last_gesture and stable_gesture:
        if now - gesture_start_time >= HOLD_TIME:

            if stable_gesture == "EMERGENCY":
                patient_text = "🚨 EMERGENCY – Need immediate help!"
                text_color = (0, 0, 255)

            elif stable_gesture == "WATER":
                patient_text = "I need water."

            elif stable_gesture == "MEDICINE":
                patient_text = "I need medicine."

            elif stable_gesture == "MEDICINE_TAKEN":
                patient_text = "I have taken my medicine."

            elif stable_gesture == "NAUSEA":
                patient_text = "I feel nauseous."

            elif stable_gesture == "HEADACHE":
                patient_text = "I have a headache."

            elif "STOMACH_PAIN" in stable_gesture:
                side = stable_gesture.split("_")[0].lower()
                patient_text = f"I have {side} stomach pain."

    else:
        last_gesture = stable_gesture
        gesture_start_time = now

    # ==============================
    # EMERGENCY FLASHING
    # ==============================
    if "EMERGENCY" in patient_text:
        text_color = (0, 0, 255) if int(time.time() * 2) % 2 == 0 else (0, 0, 0)

    # ==============================
    # DISPLAY
    # ==============================
    cv2.putText(
        frame,
        patient_text,
        (20, 50),
        cv2.FONT_HERSHEY_SIMPLEX,
        1,
        text_color,
        2
    )

    cv2.imshow("Hospital Gesture Communication System", frame)

    if cv2.waitKey(FRAME_DELAY) & 0xFF == ord('q'):
        break

# ==============================
# CLEANUP
# ==============================
hands.close()
cap.release()
cv2.destroyAllWindows()
