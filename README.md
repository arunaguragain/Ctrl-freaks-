# Sign Language Healthcare 🏥🤝

A modern web application that enables seamless communication between healthcare providers and deaf patients through real-time **Nepali Sign Language** interpretation powered by AI.

## Overview

Sign Language Healthcare is a full-stack application that uses computer vision and AI to detect and interpret sign language gestures in real-time. This solution bridges the communication gap in healthcare settings by providing immediate text and audio translations of sign language, enabling better patient care and accessibility.

### Key Features

✨ **Real-time Gesture Detection** - AI-powered video frame analysis for instant sign recognition  
🎥 **Live Webcam Capture** - Stream video directly from user's camera  
🔊 **Audio Feedback** - Text-to-speech conversion for detected gestures  
📝 **Gesture Logging** - Track and store communication history with timestamps  
⚠️ **Emergency Detection** - Alert system for critical healthcare gestures  
🌐 **Modern Web UI** - Responsive Next.js frontend with Tailwind CSS  
📱 **User-Friendly Interface** - Intuitive design for accessibility  

## Tech Stack

### Backend
- **Node.js** with Express.js 5.x
- **TypeScript** for type safety
- **MongoDB** for gesture logging
- **Axios** for AI service communication
- **CORS** enabled for cross-origin requests

### Frontend
- **React** 19.x with **Next.js** 16.x
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **PostCSS** for advanced CSS processing
- **ESLint** for code quality

### AI Integration
- External AI service for gesture recognition
- Google Translate TTS API for audio generation

## Project Structure

```
sign-language-healthcare/
├── backend/                          # Express.js backend server
│   ├── src/
│   │   ├── controllers/
│   │   │   └── gestureController.ts # Gesture processing logic
│   │   ├── models/
│   │   │   └── GestureLog.ts        # MongoDB gesture log schema
│   │   ├── routes/
│   │   │   └── gesture.ts           # API routes
│   │   ├── services/
│   │   │   └── aiService.ts         # AI service integration
│   │   ├── utils/
│   │   │   ├── config.ts            # Configuration & DB connection
│   │   │   └── gestureMapping.ts    # Gesture-to-text mapping
│   │   └── index.ts                 # Server entry point
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/                         # Next.js frontend application
│   ├── app/
│   │   ├── layout.tsx              # Root layout
│   │   ├── page.tsx                # Homepage
│   │   └── interpreter/
│   │       └── page.tsx            # Gesture interpreter page
│   ├── components/
│   │   ├── Navbar.tsx              # Navigation component
│   │   ├── Sidebar.tsx             # Sidebar navigation
│   │   └── LayoutContent.tsx       # Layout wrapper
│   ├── hooks/
│   │   ├── useVideoCapture.ts      # Webcam capture logic
│   │   └── useGestureDetection.ts  # Gesture detection logic
│   ├── context/
│   │   └── GestureContext.tsx      # Global state management
│   ├── lib/
│   │   └── api.ts                  # Backend API client
│   ├── public/
│   │   └── images/                 # Static assets
│   ├── package.json
│   └── tsconfig.json
│
├── FRONTEND_SETUP.md               # Frontend architecture documentation
└── README.md                        # This file
```

## Quick Start

### Prerequisites
- **Node.js** 16+ and **npm** or **yarn**
- **MongoDB** instance (local or cloud)
- Modern web browser with webcam support
- AI service endpoint configured

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create `.env` file:**
   ```env
   MONGO_URI=mongodb://localhost:27017/sign-language-healthcare
   AI_SERVER_URL=http://localhost:5000  # Your AI service endpoint
   PORT=5000
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

   The backend will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create `.env.local` file:**
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:5000
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

   The frontend will run on `http://localhost:3000`

### Build for Production

**Backend:**
```bash
cd backend
npm run build
npm start
```

**Frontend:**
```bash
cd frontend
npm run build
npm start
```

## API Documentation

### Gesture Detection Endpoint

**POST** `/gesture`

Sends a video frame for gesture recognition.

**Request Body:**
```json
{
  "frameData": "base64_encoded_image_string",
  "userId": "optional_user_id"
}
```

**Response:**
```json
{
  "gesture": "hello",
  "text": "Hello, how are you?",
  "audio": "https://translate.google.com/translate_tts?...",
  "confidence": 0.95,
  "alertTriggered": false,
  "timestamp": "2024-05-05T12:34:56Z"
}
```

### Health Check Endpoints

**GET** `/health` - Backend health status
```json
{
  "status": "ok",
  "timestamp": "2024-05-05T12:34:56Z",
  "uptime": 3600
}
```

**GET** `/info` - Backend information
```json
{
  "name": "Sign Language Healthcare Backend",
  "version": "1.0.0",
  "endpoints": { ... }
}
```

## Frontend Components & Hooks

### `useVideoCapture` Hook
Manages webcam access and frame capture.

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
Handles gesture detection logic and API communication.

```typescript
const {
  state,              // { isDetecting, currentGesture, error, isPlayingAudio }
  detectGesture(frameData, userId),  // Send frame to backend
  playAudio(audioUrl),   // Play audio
  stopAudio(),           // Stop audio
  reset()                // Reset state
} = useGestureDetection();
```

### `GestureContext` Hook
Global state management for gesture data.

```typescript
const {
  userId,
  setUserId,
  detectionHistory,      // Array of all detected gestures
  addToHistory(gesture), // Add to history
  lastAlert,             // Last emergency gesture
  setLastAlert(gesture)
} = useGestureContext();
```

## Data Flow

```
1. User starts webcam capture
        ↓
2. captureFrame() → base64 image
        ↓
3. detectGesture(frameData) → POST /gesture
        ↓
4. Backend processes with AI service
        ↓
5. Response: { gesture, text, audio, confidence, alertTriggered }
        ↓
6. Add to history & play audio
        ↓
7. Display result to user
```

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

## Environment Variables

### Backend (`.env`)
```env
MONGO_URI=mongodb://localhost:27017/sign-language-healthcare
AI_SERVER_URL=http://localhost:5000
PORT=5000
NODE_ENV=development
```

### Frontend (`.env.local`)
```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

## Database Schema

### GestureLog
```typescript
{
  _id: ObjectId,
  gesture: string,           // Detected gesture name
  text: string,              // Translated text
  confidence: number,        // Confidence score (0-1)
  userId: string,            // Associated user ID
  alertTriggered: boolean,   // Emergency alert flag
  timestamp: Date,           // Detection timestamp
  frameData: string          // Base64 encoded frame (optional)
}
```

## Available Scripts

### Backend
- `npm run dev` - Start development server with hot reload
- `npm start` - Run production build
- `npm run build` - Compile TypeScript to JavaScript
- `npm test` - Run tests (if implemented)

### Frontend
- `npm run dev` - Start Next.js development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Testing

Gesture detection can be tested using:
1. **Health endpoint**: `curl http://localhost:5000/health`
2. **Frontend UI**: Navigate to `http://localhost:3000/interpreter`
3. **Direct API testing**: Use Postman or similar tools

## Performance Considerations

- **Frame Rate**: Optimize camera capture frequency for real-time performance
- **Image Compression**: Convert frames to optimized base64 format before sending
- **Caching**: Implement gesture mapping cache for faster lookups
- **Database**: Use MongoDB indexes on frequently queried fields
- **Frontend**: Lazy load components and optimize bundle size with Next.js

## Security Considerations

⚠️ **Important Security Notes:**
- Validate all user inputs on both client and server
- Implement authentication for user-specific features
- Use HTTPS in production
- Secure MongoDB connection with credentials
- Consider GDPR compliance for healthcare data
- Implement rate limiting on API endpoints
- Sanitize all data before storage

## Accessibility

- ♿ Keyboard navigation support
- 🎨 High contrast color schemes
- 📱 Responsive design for various devices
- 🔊 Audio feedback for all interactions
- 📝 Text alternatives for visual elements

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit changes: `git commit -am 'Add feature'`
4. Push to branch: `git push origin feature/your-feature`
5. Submit a Pull Request

## Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running: `mongod`
- Check `MONGO_URI` in `.env`
- Verify MongoDB credentials if using authentication

### Webcam Not Accessing
- Check browser permissions for camera access
- Ensure HTTPS is used in production (required for camera access)
- Test in a different browser

### AI Service Connection Failed
- Verify `AI_SERVER_URL` is correct
- Ensure AI service is running and accessible
- Check network connectivity and firewall rules

### Frontend API Connection Issues
- Verify backend is running on correct port
- Check `NEXT_PUBLIC_API_URL` in `.env.local`
- Ensure CORS is enabled on backend

## Future Enhancements

🚀 Planned features:
- Multi-language sign language support
- Real-time translation to multiple spoken languages
- Mobile app (React Native)
- Advanced gesture combinations recognition
- Machine learning model optimization
- Integration with healthcare management systems
- Video call integration for remote consultations
- Gesture history analytics and reporting

## License

ISC

## Support

For issues, feature requests, or questions, please open an issue on the GitHub repository.

---

**Built with ❤️ to break barriers in healthcare communication**
