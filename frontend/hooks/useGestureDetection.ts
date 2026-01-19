/**
 * Hook for detecting gestures by sending frames to backend
 * Manages gesture detection state and audio playback
 */

import { useState, useCallback, useRef } from "react";
import { gestureApi, GestureResponse } from "@/lib/api";

export interface DetectionState {
  isDetecting: boolean;
  currentGesture: GestureResponse | null;
  error: string | null;
  isPlayingAudio: boolean;
}

export const useGestureDetection = () => {
  const [state, setState] = useState<DetectionState>({
    isDetecting: false,
    currentGesture: null,
    error: null,
    isPlayingAudio: false,
  });

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioPlayingRef = useRef<boolean>(false);

  /**
   * Detect gesture from frame data
   * @param frameData - Base64 encoded image
   * @param userId - Optional user identifier
   */
  const detectGesture = useCallback(
    async (frameData: string, userId?: string) => {
      try {
        setState((prev) => ({
          ...prev,
          isDetecting: true,
          error: null,
        }));

        const response = await gestureApi.sendFrame(frameData, userId);

        setState((prev) => ({
          ...prev,
          currentGesture: response,
          isDetecting: false,
        }));

        return response;
      } catch (error) {
        const errorMessage =
          error instanceof Error
            ? error.message
            : "Failed to detect gesture";

        setState((prev) => ({
          ...prev,
          error: errorMessage,
          isDetecting: false,
        }));

        console.error("Gesture detection error:", error);
        throw error;
      }
    },
    []
  );

  /**
   * Play audio for detected gesture using Web Speech API
   * @param text - Text to speak
   */
  const playAudio = useCallback((text: string) => {
    try {
      console.log('🔊 playAudio called with text:', text);
      
      // Don't play if audio is already playing
      if (audioPlayingRef.current) {
        console.log('⏸️ Audio already playing, skipping...');
        return;
      }

      // Use Web Speech API (browser native)
      if ('speechSynthesis' in window) {
        // Cancel any ongoing speech
        window.speechSynthesis.cancel();

        // Wait for voices to load
        const speak = () => {
          const utterance = new SpeechSynthesisUtterance(text);
          
          // Get available voices
          const voices = window.speechSynthesis.getVoices();
          console.log('📢 Available voices:', voices.length);
          
          // Detect language from text (Nepali characters vs English)
          const hasNepaliChars = /[\u0900-\u097F]/.test(text);
          
          if (hasNepaliChars) {
            // Try to find Hindi/Nepali voice (they're similar)
            const nepaliVoice = voices.find(v => 
              v.lang.includes('ne') || v.lang.includes('hi') || v.lang.includes('HI')
            );
            
            if (nepaliVoice) {
              utterance.voice = nepaliVoice;
              utterance.lang = nepaliVoice.lang;
              console.log('🎵 Using voice:', nepaliVoice.name, '| Lang:', nepaliVoice.lang);
            } else {
              // Fallback: use default voice without language restriction
              utterance.lang = 'en-US';
              console.log('⚠️ No Nepali/Hindi voice found, using default voice');
            }
          } else {
            // English text - find English voice
            const englishVoice = voices.find(v => v.lang.includes('en'));
            if (englishVoice) {
              utterance.voice = englishVoice;
              utterance.lang = englishVoice.lang;
              console.log('🎵 Using voice:', englishVoice.name, '| Lang:', englishVoice.lang);
            } else {
              utterance.lang = 'en-US';
            }
          }
          
          utterance.rate = 0.85;
          utterance.pitch = 1;
          utterance.volume = 1;

          audioPlayingRef.current = true;
          setState((prev) => ({ ...prev, isPlayingAudio: true }));

          utterance.onstart = () => {
            console.log('▶️ Audio started playing');
          };

          utterance.onend = () => {
            console.log('✅ Audio finished');
            audioPlayingRef.current = false;
            setState((prev) => ({ ...prev, isPlayingAudio: false }));
          };

          utterance.onerror = (event) => {
            console.error('❌ Speech error:', event.error, event);
            audioPlayingRef.current = false;
            setState((prev) => ({ ...prev, isPlayingAudio: false }));
          };

          window.speechSynthesis.speak(utterance);
        };

        // Chrome needs voices to load first
        if (window.speechSynthesis.getVoices().length === 0) {
          window.speechSynthesis.onvoiceschanged = () => {
            speak();
          };
        } else {
          speak();
        }
      } else {
        console.warn('⚠️ Web Speech API not supported in this browser');
      }
    } catch (error) {
      console.error('❌ Error setting up audio:', error);
      audioPlayingRef.current = false;
      setState((prev) => ({ ...prev, isPlayingAudio: false }));
    }
  }, []);

  /**
   * Stop audio playback
   */
  const stopAudio = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    audioPlayingRef.current = false;
    setState((prev) => ({ ...prev, isPlayingAudio: false }));
  }, []);

  /**
   * Reset detection state
   */
  const reset = useCallback(() => {
    stopAudio();
    setState({
      isDetecting: false,
      currentGesture: null,
      error: null,
      isPlayingAudio: false,
    });
  }, [stopAudio]);

  return {
    state,
    detectGesture,
    playAudio,
    stopAudio,
    reset,
  };
};
