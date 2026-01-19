import cv2
import mediapipe as mp

# ------------------------------
# Initialize MediaPipe
# ------------------------------
mp_hands = mp.solutions.hands
hands = mp_hands.Hands(
    static_image_mode=False,
    max_num_hands=1,
    min_detection_confidence=0.7,
    min_tracking_confidence=0.7
)

mp_draw = mp.solutions.drawing_utils

# ------------------------------
# Open Camera
# ------------------------------
cap = cv2.VideoCapture(0)

while True:
    success, frame = cap.read()
    if not success:
        break

    frame = cv2.flip(frame, 1)
    rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
    result = hands.process(rgb)

    pain_location = "Not detected"

    if result.multi_hand_landmarks:
        for hand_landmarks in result.multi_hand_landmarks:
            mp_draw.draw_landmarks(
                frame,
                hand_landmarks,
                mp_hands.HAND_CONNECTIONS
            )

            # ------------------------------
            # INDEX FINGER TIP
            # ------------------------------
            index_finger_tip = hand_landmarks.landmark[8]

            # ------------------------------
            # LEFT / RIGHT DETECTION
            # ------------------------------
            side = "Center"
            if index_finger_tip.x < 0.4:
                side = "Left"
            elif index_finger_tip.x > 0.6:
                side = "Right"

            # ------------------------------
            # BODY PART DETECTION (UP / MID / DOWN)
            # ------------------------------
            if index_finger_tip.y < 0.4:
                pain_location = "Head"
            elif index_finger_tip.y > 0.6:
                pain_location = "Stomach"
            else:
                pain_location = "Chest"

            # Combine side + body part
            if side != "Center":
                pain_location = f"{side} {pain_location}"

    # ------------------------------
    # Display Output
    # ------------------------------
    cv2.putText(
        frame,
        f"Pain Location: {pain_location}",
        (20, 50),
        cv2.FONT_HERSHEY_SIMPLEX,
        1,
        (0, 255, 0),
        2
    )

    cv2.imshow("Hospital Gesture Communication System", frame)

    if cv2.waitKey(10) & 0xFF == ord('q'):
        break

cap.release()
cv2.destroyAllWindows()
