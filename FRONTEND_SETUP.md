# Frontend Architecture & Setup

## Project Structure

```
frontend/
├── lib/
│   └── api.ts                 # Backend API service
├── hooks/
│   ├── useVideoCapture.ts     # Webcam capture logic
│   └── useGestureDetection.ts # Gesture detection logic
├── context/
│   └── GestureContext.tsx     # Global state management
├── app/
│   ├── layout.tsx             # Root layout
│   └── page.tsx               # Main page (Your friend will build UI here)
└── .env.local                 # Environment variables
```

## Components & Hooks Your Friend Will Use

### `useVideoCapture` Hook
```typescript
const {
  videoRef,           // Attach to <video> element
  canvasRef,          // Hidden canvas for frame capture
  state,              // { isActive, isLoading, error }
  startCapture(),     // Start webcam
  stopCapture(),      // Stop webcam
  captureFrame()      // Get current frame as base64
} = useVideoCapture();
```

### `useGestureDetection` Hook
```typescript
const {
  state,              // { isDetecting, currentGesture, error, isPlayingAudio }
  detectGesture(frameData, userId),  // Send frame to backend
  playAudio(audioUrl),   // Play audio
  stopAudio(),           // Stop audio
  reset()                // Reset state
} = useGestureDetection();
```

### `GestureContext` (Global State)
```typescript
const {
  userId,
  setUserId,
  detectionHistory,      // Array of all detected gestures
  addToHistory(gesture),  // Add to history
  lastAlert,             // Last emergency gesture
  setLastAlert(gesture)
} = useGestureContext();
```

## Data Flow

1. **Capture Frame** → `useVideoCapture.captureFrame()` returns base64
2. **Send to Backend** → `useGestureDetection.detectGesture(frameData)`
3. **Backend Response** → `{ gesture, text, audio, confidence, alertTriggered }`
4. **Add to History** → `useGestureContext.addToHistory(response)`
5. **Play Audio** → `useGestureDetection.playAudio(audio)`
6. **Handle Alert** → Check `response.alertTriggered`

## Usage Example

```typescript
import { useVideoCapture } from "@/hooks/useVideoCapture";
import { useGestureDetection } from "@/hooks/useGestureDetection";
import { useGestureContext } from "@/context/GestureContext";

export function GestureDetectionComponent() {
  const { videoRef, startCapture, stopCapture, captureFrame } = useVideoCapture();
  const { state, detectGesture, playAudio } = useGestureDetection();
  const { userId, addToHistory } = useGestureContext();

  const handleDetect = async () => {
    const frameData = captureFrame();
    if (frameData) {
      const result = await detectGesture(frameData, userId || undefined);
      addToHistory(result);
      playAudio(result.audio);
    }
  };

  return (
    <div>
      <video ref={videoRef} autoPlay />
      <button onClick={startCapture}>Start</button>
      <button onClick={stopCapture}>Stop</button>
      <button onClick={handleDetect}>Detect Gesture</button>
      
      {state.currentGesture && (
        <div>
          <p>Gesture: {state.currentGesture.gesture}</p>
          <p>Text: {state.currentGesture.text}</p>
          <p>Confidence: {state.currentGesture.confidence}%</p>
          {state.currentGesture.alertTriggered && <p>⚠️ ALERT!</p>}
        </div>
      )}
    </div>
  );
}
```

## Environment Setup

1. Create `.env.local` (already created)
2. Set `NEXT_PUBLIC_API_URL` to your backend URL
3. Make sure backend is running on `http://localhost:5000`

## What's Included

✅ API service layer  
✅ Video capture with privacy (no frame storage)  
✅ Gesture detection with audio  
✅ Global state management  
✅ Error handling  
✅ Audio playback  
✅ Detection history tracking  

## What Your Friend Needs to Build

🎨 UI Components:
- Video display component
- Control buttons (Start/Stop/Detect)
- Gesture display card
- Confidence indicator
- Alert notification
- Detection history list
- User ID input (optional)

The logic hooks are ready, your friend just needs to design and connect them!
