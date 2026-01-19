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
   * Play audio for detected gesture
   * @param audioUrl - URL or data URL of audio
   */
  const playAudio = useCallback((audioUrl: string) => {
    try {
      setState((prev) => ({ ...prev, isPlayingAudio: true }));

      if (!audioRef.current) {
        audioRef.current = new Audio();
      }

      audioRef.current.src = audioUrl;
      audioRef.current.onended = () => {
        setState((prev) => ({ ...prev, isPlayingAudio: false }));
      };

      audioRef.current.play().catch((error) => {
        console.error("Error playing audio:", error);
        setState((prev) => ({ ...prev, isPlayingAudio: false }));
      });
    } catch (error) {
      console.error("Error setting up audio:", error);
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
