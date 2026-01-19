import cv2
import mediapipe as mp
import os
import time

mp_hands = mp.solutions.hands
hands = mp_hands.Hands(max_num_hands=1)
mp_draw = mp.solutions.drawing_utils

cap = cv2.VideoCapture(0)

finger_tips = [4, 8, 12, 16, 20]
last_text = ""
last_time = 0

def speak(text):
    global last_text, last_time
    if text != last_text and time.time() - last_time > 2:
        os.system(f'say "{text}"')
        last_text = text
        last_time = time.time()

def count_fingers(hand):
    fingers = []

    fingers.append(1 if hand.landmark[4].x < hand.landmark[3].x else 0)
    for tip in finger_tips[1:]:
        fingers.append(
            1 if hand.landmark[tip].y < hand.landmark[tip - 2].y else 0
        )

    return fingers, sum(fingers)

while True:
    success, frame = cap.read()
    if not success:
        break

    frame = cv2.flip(frame, 1)
    rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
    result = hands.process(rgb)

    gesture = "..."

    if result.multi_hand_landmarks:
        for hand_landmarks in result.multi_hand_landmarks:
            mp_draw.draw_landmarks(
                frame,
                hand_landmarks,
                mp_hands.HAND_CONNECTIONS
            )

            fingers, count = count_fingers(hand_landmarks)

            if count == 0:
                gesture = "STOP"
            elif count == 1:
                gesture = "GOOD"
            elif count == 5:
                gesture = "HELLO"

            if gesture != "...":
                speak(gesture)

    cv2.putText(
        frame,
        f"Message: {gesture}",
        (20, 60),
        cv2.FONT_HERSHEY_SIMPLEX,
        1.2,
        (0, 255, 0),
        3
    )

    cv2.imshow("Deaf Assist Mode", frame)

    if cv2.waitKey(1) & 0xFF == ord('q'):
        break

cap.release()
cv2.destroyAllWindows()
