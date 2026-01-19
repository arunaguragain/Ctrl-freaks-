'use client';

import { useState, useEffect, useRef } from 'react';
import { useVideoCapture } from '@/hooks/useVideoCapture';
import { useGestureDetection } from '@/hooks/useGestureDetection';
import { useGestureContext } from '@/context/GestureContext';
import { gestureApi } from '@/lib/api';

export default function Interpreter() {
  const [language, setLanguage] = useState<'english' | 'nepali'>('nepali');
  const [audioEnabled, setAudioEnabled] = useState(true); // Enable audio by default
  const [cameraActive, setCameraActive] = useState(false);
  const [recognizedText, setRecognizedText] = useState<string>('');
  const [recognizedTextNepali, setRecognizedTextNepali] = useState<string>('');
  const captureIntervalRef = useRef<NodeJS.Timeout | null>(null);
  
  const { state: videoCaptureState, startCapture, stopCapture, videoRef, canvasRef } = useVideoCapture();
  const { detectGesture, playAudio } = useGestureDetection();
  const { addToHistory } = useGestureContext();

  useEffect(() => {
    if (cameraActive) {
      startCapture();
    } else {
      stopCapture();
    }

    return () => {
      if (captureIntervalRef.current) {
        clearInterval(captureIntervalRef.current);
      }
      stopCapture();
    };
  }, [cameraActive, startCapture, stopCapture]);

  // Auto-capture frames every 500ms when camera is active
  useEffect(() => {
    if (videoCaptureState.isActive && cameraActive) {
      captureIntervalRef.current = setInterval(async () => {
        await captureAndSendFrame();
      }, 500);
    } else {
      if (captureIntervalRef.current) {
        clearInterval(captureIntervalRef.current);
        captureIntervalRef.current = null;
      }
    }

    return () => {
      if (captureIntervalRef.current) {
        clearInterval(captureIntervalRef.current);
      }
    };
  }, [videoCaptureState.isActive, cameraActive]);

  const captureAndSendFrame = async () => {
    try {
      if (!videoRef.current || !canvasRef.current) return;

      const canvas = canvasRef.current;
      const context = canvas.getContext('2d');
      if (!context) return;

      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      context.drawImage(videoRef.current, 0, 0);
      
      const frameData = canvas.toDataURL('image/jpeg', 0.8);
      
      const result = await detectGesture(frameData);
      console.log('🎯 Detection result received:', result);

      // Only process if a valid gesture was detected
      if (result && result.gesture && result.text) {
        console.log('✅ Valid gesture detected:', result.gesture);
        console.log('📝 Full result object:', JSON.stringify(result, null, 2));
        
        addToHistory(result);

        // Store both language versions
        setRecognizedText(result.text);
        setRecognizedTextNepali(result.textNepali || result.text);
        console.log('Updated text - EN:', result.text, 'NP:', result.textNepali);

        // Get text based on selected language for display
        const displayText = language === 'nepali' ? (result.textNepali || result.text) : result.text;
        console.log('🌐 Selected language:', language, '| Display text:', displayText);
        console.log('🔊 Audio enabled state:', audioEnabled);

        // Play audio in BOTH languages if enabled
        if (audioEnabled) {
          console.log('🔊 Playing audio - First English, then Nepali');
          console.log('🔊 English text:', result.text);
          console.log('🔊 Nepali text:', result.textNepali);
          
          // Play English first
          playAudio(result.text);
          
          // Wait 3 seconds then play Nepali
          if (result.textNepali) {
            setTimeout(() => {
              console.log('🔊 Now playing Nepali audio');
              playAudio(result.textNepali);
            }, 3000);
          }
        } else {
          console.log('🔇 Audio is disabled');
        }

        // Upload frame to database only when gesture is detected
        try {
          await gestureApi.uploadFrame(frameData, result.gesture, result.text);
          console.log('📤 Frame uploaded to database');
        } catch (uploadError) {
          console.error('Error uploading frame:', uploadError);
          // Don't fail the gesture detection if upload fails
        }
      }
    } catch (error) {
      console.error('Error capturing frame:', error);
    }
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50/30 flex flex-col">
      <div className="flex-1 flex flex-col px-4 py-4">


        {/* Main Content - Camera and Text Side by Side */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 flex-1 min-h-0">
          {/* Live Camera Feed */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200 flex flex-col overflow-hidden">
            <h2 className="text-lg font-bold text-slate-900 mb-4">Live Camera Feed</h2>
            <div className="relative flex-1 bg-gradient-to-br from-slate-100 to-slate-200 rounded-xl flex items-center justify-center overflow-hidden">
              {cameraActive && !videoCaptureState.error ? (
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-slate-300 flex items-center justify-center">
                    <svg className="w-8 h-8 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      <line x1="1" y1="1" x2="23" y2="23" strokeWidth={2} />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-slate-700 mb-2">
                    {videoCaptureState.error ? 'Camera Error' : 'Camera Inactive'}
                  </h3>
                  <p className="text-sm text-slate-600 mb-4">
                    {videoCaptureState.error || 'Click the button below to enable camera'}
                  </p>
                  <button 
                    onClick={() => setCameraActive(!cameraActive)}
                    className="px-6 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors inline-flex items-center gap-2"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {cameraActive ? 'Disable' : 'Enable'} Camera
                  </button>
                </div>
              )}
              {cameraActive && !videoCaptureState.error && (
                <button 
                  onClick={() => setCameraActive(false)}
                  className="absolute top-4 right-4 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors inline-flex items-center gap-2 text-sm font-medium"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  Close
                </button>
              )}
            </div>
          </div>

          {/* Recognized Text */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200 flex flex-col overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-slate-900">Recognized Text</h2>
              <div className="flex items-center gap-2">
                {/* Language Selection */}
                <div className="flex items-center gap-2 bg-slate-100 rounded-lg p-1">
                  <button 
                    onClick={() => setLanguage('english')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all ${
                      language === 'english' 
                        ? 'bg-blue-600 text-white shadow-md' 
                        : 'text-slate-700 hover:bg-white'
                    }`}
                  >
                    English
                  </button>
                  <button 
                    onClick={() => setLanguage('nepali')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all ${
                      language === 'nepali' 
                        ? 'bg-blue-600 text-white shadow-md' 
                        : 'text-slate-700 hover:bg-white'
                    }`}
                  >
                    नेपाली
                  </button>
                </div>

                {/* Audio Output */}
                <button 
                  onClick={() => setAudioEnabled(!audioEnabled)}
                  className={`p-2 rounded-lg transition-all flex items-center justify-center font-medium ${
                    audioEnabled 
                      ? 'bg-green-500 text-white hover:bg-green-600' 
                      : 'bg-slate-200 text-slate-600 hover:bg-slate-300'
                  }`}
                  title={audioEnabled ? 'Audio enabled' : 'Audio disabled'}
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
                  </svg>
                </button>
              </div>
            </div>
            <div className="flex-1 bg-gradient-to-br from-slate-50 to-blue-50/30 rounded-xl p-8 flex flex-col items-center justify-center border border-slate-200 overflow-auto">
              {(language === 'english' && recognizedText) || (language === 'nepali' && recognizedTextNepali) ? (
                <div className="text-center">
                  <p className={`text-2xl font-bold ${language === 'nepali' ? 'text-3xl leading-loose' : ''}`}>
                    {language === 'english' ? recognizedText : recognizedTextNepali}
                  </p>
                </div>
              ) : (
                <>
                  <svg className="w-12 h-12 text-blue-400 mb-4 animate-pulse flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
                  </svg>
                  <p className="text-slate-700 font-medium mb-1">Waiting for sign language input...</p>
                  <p className="text-sm text-slate-500">Show hand gestures to the camera</p>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="text-center text-sm text-slate-600 mt-4">
          <p>© 2026 Nepali Sign Language Interpreter - Healthcare Edition</p>
          <p className="text-xs text-slate-500 mt-1">Designed for accessibility and ease of use</p>
        </footer>

        {/* Hidden canvas for frame capture */}
        <canvas ref={canvasRef} style={{ display: 'none' }} />
      </div>
    </div>
  );
}
