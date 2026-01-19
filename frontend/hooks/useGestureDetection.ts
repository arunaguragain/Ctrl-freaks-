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
      // Don't play if audio is already playing
      if (audioPlayingRef.current) {
        return;
      }

      // Use Web Speech API (browser native)
      if ('speechSynthesis' in window) {
        // Cancel any ongoing speech
        window.speechSynthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 1;
        utterance.pitch = 1;
        utterance.volume = 1;

        audioPlayingRef.current = true;
        setState((prev) => ({ ...prev, isPlayingAudio: true }));

        utterance.onend = () => {
          audioPlayingRef.current = false;
          setState((prev) => ({ ...prev, isPlayingAudio: false }));
        };

        utterance.onerror = () => {
          audioPlayingRef.current = false;
          setState((prev) => ({ ...prev, isPlayingAudio: false }));
          console.error("Speech synthesis error");
        };

        window.speechSynthesis.speak(utterance);
      } else {
        console.warn("Web Speech API not supported in this browser");
      }
    } catch (error) {
      console.error("Error setting up audio:", error);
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
