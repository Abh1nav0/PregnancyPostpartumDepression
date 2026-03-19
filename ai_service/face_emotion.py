import cv2
import numpy as np

def detect_face_emotion_from_frame(frame):
    # simplified placeholder: detect face and return neutral label
    gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
    face_cascade = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_frontalface_default.xml')
    faces = face_cascade.detectMultiScale(gray, 1.3, 5)
    if len(faces) == 0:
        return {'found': False}
    # placeholder — real model would classify expressions
    return {'found': True, 'expression': 'neutral'}

if __name__ == '__main__':
    # quick demo: open webcam (if available)
    cap = cv2.VideoCapture(0)
    while True:
        ret, frame = cap.read()
        if not ret:
            break
        out = detect_face_emotion_from_frame(frame)
        label = out.get('expression','none') if out.get('found') else 'no_face'
        cv2.putText(frame, label, (20,40), cv2.FONT_HERSHEY_SIMPLEX, 1, (0,255,0), 2)
        cv2.imshow('face emotion demo', frame)
        if cv2.waitKey(1) & 0xFF == ord('q'):
            break
    cap.release()
    cv2.destroyAllWindows()
