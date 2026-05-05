# Sign Language Healthcare 🏥🤝

A modern web application that enables seamless communication between healthcare providers and deaf patients through real-time **Nepali Sign Language** interpretation powered by AI and computer vision.

### Screenshots

#### 1. Dashboard
![Dashboard](frontend/public/images/screenshots/dashboard.png)
*Main landing dashboard with project overview and navigation*

#### 2. Video to Text
![Video to Text](frontend/public/images/screenshots/videototext.png)
*Live camera-to-text conversion interface*

#### 3. English Sign
![English Sign](frontend/public/images/screenshots/english-sign.png)
*English sign language recognition view*

#### 4. Nepali Sign
![Nepali Sign](frontend/public/images/screenshots/nepali-sign.png)
*Nepali sign language recognition view*

#### 5. Emergency
![Emergency](frontend/public/images/screenshots/emergency.png)
*Emergency alert and quick-response screen*

#### 6. Mission
![Mission](frontend/public/images/screenshots/mission.png)
*Project mission and purpose page*

#### 7. How It Works
![How It Works](frontend/public/images/screenshots/how-it-works.png)
*System workflow and explanation page*

#### 8. Guidelines
![Guidelines](frontend/public/images/screenshots/guidelines.png)
*Usage guidelines and best practices page*

---

## Overview

Sign Language Healthcare is a full-stack application that uses computer vision and AI to detect and interpret sign language gestures in real-time. This solution bridges the communication gap in healthcare settings by providing immediate text and audio translations of sign language, enabling better patient care and accessibility.

### Key Features

✨ **Real-time Gesture Detection** - AI-powered video frame analysis for instant sign recognition (Python + MediaPipe + OpenCV)  
🎥 **Live Webcam Capture** - Stream video directly from user's camera with auto-capture every 500ms  
🔊 **Bilingual Audio Feedback** - Web Speech API for natural English & Nepali text-to-speech  
📝 **Gesture Logging** - Track and store communication history with timestamps in MongoDB  
⚠️ **Emergency Detection** - Alert system for critical healthcare gestures  
🌐 **Modern Web UI** - Responsive Next.js frontend with Tailwind CSS  
📱 **User-Friendly Interface** - Intuitive design optimized for accessibility  
🇳🇵 **Bilingual Support** - Full English & Nepali translation (25+ healthcare gestures)  

## Tech Stack

### Python AI Server
- **Flask** with SocketIO for real-time communication
- **MediaPipe** for hand pose detection
- **OpenCV (cv2)** for image processing
- **NumPy** for numerical computations
- Gesture buffer & stability detection (configurable thresholds)

### Backend
- **Node.js** with Express.js 5.x
- **TypeScript** for type safety
- **MongoDB** for gesture logging and frame storage
- **Axios** for AI service communication
- **CORS** enabled for cross-origin requests

### Frontend
- **React** 19.x with **Next.js** 16.x
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **PostCSS** for advanced CSS processing
- **ESLint** for code quality
- **Web Speech API** for bilingual text-to-speech

## Project Structure

```
sign-language-healthcare/
├── server.py                           # Main Flask AI server
├── gesture.py                          # Gesture detection logic
├── text_voice.py                       # Text-to-speech utilities
├── requirements.txt                    # Python dependencies
│
├── backend/                            # Express.js backend server
│   ├── src/
│   │   ├── controllers/
│   │   │   ├── gestureController.ts   # Gesture processing logic
│   │   │   └── frameController.ts     # Frame storage logic
│   │   ├── models/
│   │   │   └── GestureLog.ts          # MongoDB gesture log schema
│   │   ├── routes/
│   │   │   ├── gesture.ts             # Gesture API routes
│   │   │   └── frame.ts               # Frame storage routes
│   │   ├── services/
│   │   │   └── aiService.ts           # AI service integration
│   │   ├── utils/
│   │   │   ├── config.ts              # Configuration & DB connection
│   │   │   └── gestureMapping.ts      # Gesture-to-text mapping (Bilingual)
│   │   └── index.ts                   # Server entry point
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/                           # Next.js frontend application
│   ├── app/
│   │   ├── layout.tsx                 # Root layout
│   │   ├── page.tsx                   # Homepage
│   │   ├── interpreter/
│   │   │   └── page.tsx               # Main gesture interpreter
│   │   ├── about/
│   │   │   └── page.tsx               # About page
│   │   ├── emergency/
│   │   │   └── page.tsx               # Emergency gestures
│   │   └── globals.css                # Global styles
│   ├── components/
│   │   ├── Navbar.tsx                 # Navigation component
│   │   ├── Sidebar.tsx                # Sidebar navigation
│   │   └── LayoutContent.tsx          # Layout wrapper
│   ├── hooks/
│   │   ├── useVideoCapture.ts         # Webcam capture logic
│   │   └── useGestureDetection.ts     # Gesture detection logic
│   ├── context/
│   │   └── GestureContext.tsx         # Global state management
│   ├── lib/
│   │   └── api.ts                     # Backend API client
│   ├── public/
│   │   └── images/                    # Static assets
│   ├── package.json
│   └── tsconfig.json
│
├── FRONTEND_SETUP.md                  # Frontend architecture documentation
├── BILINGUAL_SETUP_COMPLETE.md        # Bilingual system documentation
└── README.md                           # This file
```

## Quick Start

### Prerequisites
- **Node.js** 16+ and **npm** or **yarn**
- **Python** 3.8+ with pip
- **MongoDB** instance (local or cloud)
- Modern web browser with webcam support

### Complete System Setup (3 Terminal Windows)

#### Terminal 1: Start Python AI Server

1. **Install Python dependencies:**
   ```bash
   pip install -r requirements.txt
   ```
   
   Required packages:
   - opencv-python (cv2)
   - mediapipe
   - flask
   - flask-socketio
   - numpy

2. **Run the AI server:**
   ```bash
   python server.py
   ```

   Expected output:
   ```
   Running on http://127.0.0.1:5005
   ```

#### Terminal 2: Start Node Backend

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
   AI_SERVER_URL=http://localhost:5005
   PORT=5000
   NODE_ENV=development
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

   Expected output:
   ```
   Backend running on port 5000
   MongoDB connected
   ```

#### Terminal 3: Start Next.js Frontend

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

   Expected output:
   ```
   ▲ Next.js 16.1.3
   - Local: http://localhost:3000
   ```

5. **Open browser:**
   - Navigate to `http://localhost:3000`
   - Click on **Interpreter** to start gesture detection

### Build for Production

**Python Server:**
```bash
# Just run the server in production
python server.py
```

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

Sends a video frame for gesture recognition with bilingual support.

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
  "gesture": "EMERGENCY",
  "text": "EMERGENCY – Need help!",
  "textNepali": "आपतकालीन अवस्था – मद्दत चाहियो!",
  "confidence": 0.95,
  "alertTriggered": true,
  "timestamp": "2024-05-05T12:34:56Z"
}
```

### Frame Storage Endpoint

**POST** `/frame`

Store captured frames with gesture metadata.

**Request Body:**
```json
{
  "frameData": "base64_encoded_image_string",
  "gesture": "WATER",
  "text": "WATER – Need water!",
  "textNepali": "पानी – पानी चाहियो!",
  "confidence": 0.87,
  "userId": "user123",
  "timestamp": "2024-05-05T12:34:56Z"
}
```

**Response:**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "gesture": "WATER",
  "text": "WATER – Need water!",
  "textNepali": "पानी – पानी चाहियो!",
  "frameDataStored": true,
  "storedAt": "2024-05-05T12:34:56Z"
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

## Bilingual Features

### Supported Gestures (English & Nepali)

The system supports 25+ healthcare-related gestures with full bilingual translation:

| Gesture | English | Nepali |
|---------|---------|--------|
| EMERGENCY | EMERGENCY – Need help! | आपतकालीन अवस्था – मद्दत चाहियो! |
| WATER | WATER – Need water! | पानी – पानी चाहियो! |
| MEDICINE_TAKEN | Medicine taken | औषध लिइसकेको छु |
| CALL_NURSE | NURSE – Call nurse! | नर्स – नर्स बोलाउनुस्! |
| HEADACHE | HEADACHE – Head pain! | सिरदर्द – सिर दुखेको छ! |
| STOMACH_PAIN | STOMACH PAIN – Stomach pain! | पेट दर्द – पेट दुखेको छ! |
| LEFT_PAIN | LEFT PAIN – Pain on left side! | बायाँ पक्षको दर्द – बायाँ पक्षमा दर्द छ! |
| RIGHT_PAIN | RIGHT PAIN – Pain on right side! | दायाँ पक्षको दर्द – दायाँ पक्षमा दर्द छ! |

### Language Toggle

Users can switch between English and Nepali:
- **Language Selection**: Buttons in the interpreter interface
- **Dynamic Text Display**: Text updates instantly based on selected language
- **Audio Playback**: Web Speech API automatically detects language and uses appropriate pronunciation
- **Persistent Selection**: Language preference is remembered during session

### Text-to-Speech (Web Speech API)

- **Native Browser TTS**: Uses `window.speechSynthesis` for natural speech
- **Language Detection**: Automatically detects English vs Nepali text
- **No External Dependencies**: Works without external TTS services
- **Customizable**: Rate, pitch, and volume can be adjusted

---

## Frontend Pages & Features

## Frontend Pages & Features

### Pages

#### `/` (Home)
- Beautiful landing page with project overview
- Call-to-action buttons
- Feature highlights
- Navigation to other pages

#### `/interpreter` (Main Gesture Interpreter)
- **Left Panel**: Live camera feed
- **Right Panel**: Recognized text (bilingual)
- **Language Toggle**: Switch between English & নেপাली
- **Audio Toggle**: Enable/disable audio playback
- **Auto-Capture**: Automatically captures frames every 500ms
- **Gesture History**: Shows detection history

#### `/about`
- Project information
- How the system works
- Team/contact information

#### `/emergency`
- Quick-access emergency gestures
- High-priority healthcare alerts
- Emergency button combinations

### Frontend Hooks

#### `useVideoCapture` Hook
Manages webcam access and frame capture with auto-capture feature.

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

**Auto-Capture:** Frames are automatically captured every 500ms when camera is active.

#### `useGestureDetection` Hook
Handles gesture detection logic, API communication, and bilingual audio playback.

```typescript
const {
  state,              // { isDetecting, currentGesture, error, isPlayingAudio }
  detectGesture(frameData, userId),  // Send frame to backend
  playAudio(text),       // Play audio using Web Speech API
  stopAudio(),           // Stop audio playback
  reset()                // Reset state
} = useGestureDetection();
```

**Features:**
- Automatic language detection for TTS
- Queue-based audio playback
- Support for both English and Nepali

#### `GestureContext` Hook
Global state management for gesture data and user preferences.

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

---

## Components

## Data Flow

```
┌─────────────────────────────────────────────────────────────────┐
│ FRONTEND (Next.js)                                              │
│ 1. User enables camera (useVideoCapture)                        │
│ 2. Auto-capture frames every 500ms                             │
│ 3. Convert frame to base64                                      │
└──────────────────────────┬──────────────────────────────────────┘
                          │ POST /gesture
                          ▼
┌──────────────────────────────────────────────────────────────────┐
│ BACKEND (Express.js)                                             │
│ 4. gestureController receives frameData                          │
│ 5. Send frameData to AI_SERVER_URL (http://localhost:5005)     │
└──────────────────────┬───────────────────────────────────────────┘
                      │ POST http://localhost:5005/detect
                      ▼
┌──────────────────────────────────────────────────────────────────┐
│ PYTHON AI SERVER (Flask)                                         │
│ 6. server.py receives base64 frame                               │
│ 7. gesture.py processes frame with MediaPipe                    │
│ 8. Detect hand pose & gestures with stability checking          │
│ 9. Return: { gesture, confidence }                              │
└──────────────────────┬───────────────────────────────────────────┘
                      │ JSON Response
                      ▼
┌──────────────────────────────────────────────────────────────────┐
│ BACKEND (Express.js)                                             │
│ 10. gestureMapping.ts: Translate to English & Nepali             │
│ 11. Store in MongoDB via GestureLog model                        │
│ 12. Return: {gesture, text, textNepali, confidence, alert}     │
└──────────────────────┬───────────────────────────────────────────┘
                      │ JSON Response
                      ▼
┌──────────────────────────────────────────────────────────────────┐
│ FRONTEND (Next.js)                                               │
│ 13. useGestureDetection receives response                        │
│ 14. Display text based on language toggle (English/Nepali)       │
│ 15. playAudio(): Web Speech API plays TTS                        │
│ 16. addToHistory(): Store in GestureContext                      │
│ 17. Update UI with gesture, confidence, alert status            │
└──────────────────────────────────────────────────────────────────┘
```

## Usage Example

```typescript
import { useVideoCapture } from "@/hooks/useVideoCapture";
import { useGestureDetection } from "@/hooks/useGestureDetection";
import { useGestureContext } from "@/context/GestureContext";
import { useState, useEffect, useRef } from 'react';

export function GestureDetectionComponent() {
  const [language, setLanguage] = useState<'english' | 'nepali'>('nepali');
  const [audioEnabled, setAudioEnabled] = useState(true);
  const [cameraActive, setCameraActive] = useState(false);
  const captureIntervalRef = useRef<NodeJS.Timeout | null>(null);
  
  const { videoRef, canvasRef, startCapture, stopCapture } = useVideoCapture();
  const { detectGesture, playAudio } = useGestureDetection();
  const { addToHistory } = useGestureContext();

  // Handle camera toggle
  useEffect(() => {
    if (cameraActive) {
      startCapture();
      // Auto-capture every 500ms
      captureIntervalRef.current = setInterval(captureAndSendFrame, 500);
    } else {
      stopCapture();
      if (captureIntervalRef.current) clearInterval(captureIntervalRef.current);
    }
    return () => {
      if (captureIntervalRef.current) clearInterval(captureIntervalRef.current);
      stopCapture();
    };
  }, [cameraActive]);

  const captureAndSendFrame = async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const frameData = canvas.toDataURL('image/jpeg');
    const result = await detectGesture(frameData);
    
    if (result) {
      addToHistory(result);
      
      // Display appropriate language
      const displayText = language === 'english' 
        ? result.text 
        : result.textNepali;
      
      console.log(`Gesture: ${result.gesture}`);
      console.log(`Text: ${displayText}`);
      console.log(`Confidence: ${result.confidence}`);
      
      // Play audio if enabled
      if (audioEnabled) {
        playAudio(displayText);
      }
      
      // Show alert if emergency
      if (result.alertTriggered) {
        console.warn('⚠️ ALERT! Emergency gesture detected!');
      }
    }
  };

  return (
    <div className="flex gap-8">
      {/* Video Section */}
      <div className="flex-1">
        <video 
          ref={videoRef} 
          autoPlay 
          className="w-full rounded-lg bg-black"
        />
        <button 
          onClick={() => setCameraActive(!cameraActive)}
          className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg"
        >
          {cameraActive ? 'Stop Camera' : 'Enable Camera'}
        </button>
      </div>

      {/* Controls & Display Section */}
      <div className="flex-1">
        {/* Language Toggle */}
        <div className="flex gap-2 mb-4">
          <button 
            onClick={() => setLanguage('english')}
            className={language === 'english' ? 'bg-blue-600 text-white px-4 py-2 rounded' : 'bg-gray-200 px-4 py-2 rounded'}
          >
            English
          </button>
          <button 
            onClick={() => setLanguage('nepali')}
            className={language === 'nepali' ? 'bg-blue-600 text-white px-4 py-2 rounded' : 'bg-gray-200 px-4 py-2 rounded'}
          >
            नेपाली
          </button>
        </div>

        {/* Audio Toggle */}
        <label className="flex items-center gap-2 mb-4">
          <input 
            type="checkbox" 
            checked={audioEnabled}
            onChange={() => setAudioEnabled(!audioEnabled)}
          />
          Enable Audio
        </label>

        {/* Hidden Canvas for Frame Capture */}
        <canvas ref={canvasRef} style={{ display: 'none' }} />
      </div>
    </div>
  );
}
```

**Key Features Demonstrated:**
- ✅ Bilingual language toggle (English/Nepali)
- ✅ Audio playback toggle
- ✅ Auto-capture frames every 500ms
- ✅ Display appropriate language based on selection
- ✅ Alert for emergency gestures
- ✅ Gesture history tracking

## Environment Variables

### Python AI Server
- No configuration needed for local development
- Default runs on `http://127.0.0.1:5005`
- ✅ CORS enabled for frontend/backend communication

### Backend (`.env`)
```env
# MongoDB Connection
MONGO_URI=mongodb://localhost:27017/sign-language-healthcare

# Python AI Server
AI_SERVER_URL=http://localhost:5005

# Server Configuration
PORT=5000
NODE_ENV=development

# Optional: CORS Origins
CORS_ORIGIN=http://localhost:3000
```

### Frontend (`.env.local`)
```env
# Backend API
NEXT_PUBLIC_API_URL=http://localhost:5000

# Optional: Analytics
NEXT_PUBLIC_ANALYTICS_ID=your_id_here
```

## Database Schema

### GestureLog Collection
```typescript
{
  _id: ObjectId,
  gesture: string,           // Detected gesture name (e.g., "WATER", "EMERGENCY")
  text: string,              // English translation
  textNepali: string,        // Nepali translation
  confidence: number,        // Confidence score (0-1)
  userId: string,            // Associated user ID
  alertTriggered: boolean,   // Emergency alert flag
  timestamp: Date,           // Detection timestamp
  frameStored: boolean,      // Whether frame was stored
  frameId: ObjectId          // Reference to Frame collection (optional)
}
```

### Frame Collection
```typescript
{
  _id: ObjectId,
  frameData: string,         // Base64 encoded image
  gesture: string,           // Associated gesture
  confidence: number,        // Detection confidence
  userId: string,            // User who captured
  storedAt: Date,            // Storage timestamp
  gestureId: ObjectId        // Reference to GestureLog
}
```

**Indexes:**
- `GestureLog`: `userId`, `timestamp`, `gesture`
- `Frame`: `storedAt`, `userId`, `gestureId`

## Available Scripts

### Python AI Server
- `python server.py` - Start Flask AI server on port 5005
- `python gesture.py` - Test gesture detection logic
- `python text_voice.py` - Test text-to-speech utilities

### Backend
- `npm run dev` - Start development server with hot reload (nodemon)
- `npm start` - Run production build
- `npm run build` - Compile TypeScript to JavaScript
- `npm test` - Run tests (if implemented)

### Frontend
- `npm run dev` - Start Next.js development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Testing

### Test All Components

1. **Python AI Server Health:**
   ```bash
   curl http://localhost:5005/health
   # Expected: 200 OK
   ```

2. **Backend Health:**
   ```bash
   curl http://localhost:5000/health
   # Response: { "status": "ok", "timestamp": "...", "uptime": 3600 }
   ```

3. **Backend Info:**
   ```bash
   curl http://localhost:5000/info
   # Response: { "name": "Sign Language Healthcare Backend", "endpoints": {...} }
   ```

4. **Frontend UI:**
   - Navigate to `http://localhost:3000`
   - Click **Interpreter** in navigation
   - Expected: Camera feed appears with gesture detection interface

5. **Test Gesture Detection:**
   - Enable camera in interpreter
   - Show hand gesture (e.g., open palm, thumbs up, peace sign)
   - Expected: Gesture text appears in real-time
   - Expected: If audio enabled, text-to-speech plays

### Integration Test

Use Postman or similar to test complete flow:

```
POST http://localhost:5000/gesture
Body (raw JSON):
{
  "frameData": "data:image/jpeg;base64,...",
  "userId": "test_user"
}

Expected Response:
{
  "gesture": "WATER",
  "text": "WATER – Need water!",
  "textNepali": "पानी – पानी चाहियो!",
  "confidence": 0.87,
  "timestamp": "2024-05-05T12:34:56Z"
}
```

## Performance Considerations

### Frame Processing
- **Capture Rate**: Auto-capture every 500ms balances responsiveness and CPU usage
- **Frame Size**: Optimize image dimensions to reduce transmission time
- **Compression**: Use JPEG compression for base64 encoding

### AI Detection
- **Gesture Buffer**: 10-frame buffer reduces false positives
- **Stability Ratio**: 60% threshold prevents jitter
- **Confidence Threshold**: Adjust in `server.py` for accuracy vs speed trade-off

### Database Optimization
- Use MongoDB indexes on frequently queried fields
- Implement data archival for old gesture logs
- Consider frame storage limits

### Frontend Optimization
- Lazy load pages using Next.js dynamic imports
- Optimize bundle size with tree-shaking
- Use React.memo for expensive components
- Debounce API calls during rapid gesture detection

## Security Considerations

⚠️ **Important Security Notes:**

✅ **Input Validation**
- Validate all user inputs on both client and server
- Sanitize base64 frame data
- Use TypeScript strict mode

✅ **Authentication & Authorization**
- Implement user authentication for healthcare compliance
- Add role-based access control (RBAC)
- Protect gesture history endpoints

✅ **Data Protection**
- Use HTTPS in production (SSL/TLS)
- Encrypt MongoDB connection with credentials
- Implement GDPR/HIPAA compliance for healthcare data
- Add data encryption at rest

✅ **API Security**
- Implement rate limiting on API endpoints
- Use API keys for AI server communication
- Add request signing/validation
- Implement CORS carefully

✅ **Deployment**
- Use environment variables for sensitive configs
- Never commit `.env` files
- Implement proper error handling (no stack traces in production)
- Regular security audits and dependency updates

## Accessibility

- ♿ Keyboard navigation support
- 🎨 High contrast color schemes
- 📱 Responsive design for various devices
- 🔊 Audio feedback for all interactions
- 📝 Text alternatives for visual elements
- 🌐 Bilingual UI (English & Nepali)

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit changes: `git commit -am 'Add feature'`
4. Push to branch: `git push origin feature/your-feature`
5. Submit a Pull Request

## Troubleshooting

### Python AI Server Issues

**Server won't start**
- Ensure Python 3.8+ is installed: `python --version`
- Check dependencies: `pip install -r requirements.txt`
- Verify MediaPipe is installed: `pip install mediapipe`
- Look for version conflicts in requirements.txt

**Port 5005 already in use**
- Find process: `netstat -ano | findstr :5005` (Windows)
- Kill process: `taskkill /PID <PID> /F`
- Or modify `server.py` to use a different port

**Gesture detection not working**
- Ensure webcam is properly connected
- Check if MediaPipe can detect hands (test with `gesture.py`)
- Verify lighting conditions are adequate
- Check gesture.py gesture mapping

### MongoDB Connection Issues
- Ensure MongoDB is running: `mongod`
- Check `MONGO_URI` in `.env`
- Verify MongoDB credentials if using authentication
- Ensure MongoDB port (27017) is accessible

### Webcam Access Issues
- Check browser permissions for camera access
- Ensure HTTPS is used in production (required for camera access)
- Test in a different browser
- Verify camera is not being used by another application

### Backend Connection Issues
- Verify backend is running on correct port (5000)
- Check `NEXT_PUBLIC_API_URL` in `.env.local` matches backend URL
- Ensure CORS is enabled on backend
- Check network connectivity and firewall rules

### Frontend Can't Reach Backend
- Verify both frontend and backend are running
- Check backend logs for CORS errors
- Ensure `AI_SERVER_URL` in backend `.env` points to Python server on port 5005
- Test connectivity: `curl http://localhost:5000/health`

### Gesture Not Recognized
- Ensure adequate lighting
- Show hand gesture clearly to camera
- Wait for gesture stability (buffer checking)
- Check gesture confidence threshold in `server.py`
- Verify gesture is in the supported list (`gestureMapping.ts`)

### Audio Not Playing
- Ensure `audioEnabled` state is true
- Check browser audio permissions
- Test in browser console: `window.speechSynthesis.speak(new SpeechSynthesisUtterance('test'))`
- Verify language is correctly set (EN/NP)

## Future Enhancements

🚀 **Planned Features:**
- 🌍 Multi-language sign language support (US Sign Language, Indian Sign Language)
- 🗣️ Real-time translation to multiple spoken languages
- 📱 Mobile app (React Native / Flutter)
- 🤝 Advanced gesture combinations recognition
- 🧠 Machine learning model optimization and fine-tuning
- 🏥 Integration with healthcare management systems (EHR)
- 📞 Video call integration for remote consultations
- 📊 Gesture history analytics and reporting dashboard
- 🔔 Push notifications for alerts
- 👥 Multi-user support with role-based access
- 🌙 Dark mode support
- 🔐 End-to-end encryption for sensitive data
- 🎯 Custom gesture training for individual users
- 📈 Performance metrics and usage statistics

---

## License

ISC

## Support

For issues, feature requests, or questions:
1. Open an issue on the [GitHub repository](https://github.com/arunaguragain/Ctrl-freaks-)
2. Check [BILINGUAL_SETUP_COMPLETE.md](BILINGUAL_SETUP_COMPLETE.md) for system setup details
3. Check [FRONTEND_SETUP.md](FRONTEND_SETUP.md) for frontend architecture

---

**Built with ❤️ to break barriers in healthcare communication**

*Last Updated: May 2024*
*Developed by: Team Sign Language Healthcare*
