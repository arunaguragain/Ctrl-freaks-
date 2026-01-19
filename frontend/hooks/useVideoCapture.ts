/**
 * Hook for capturing video frames from user's webcam
 * Handles camera permissions and frame extraction
 */

import { useRef, useState, useCallback } from "react";

export interface VideoCaptureState {
  isActive: boolean;
  isLoading: boolean;
  error: string | null;
}

export const useVideoCapture = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [state, setState] = useState<VideoCaptureState>({
    isActive: false,
    isLoading: false,
    error: null,
  });

  /**
   * Start video capture from webcam
   */
  const startCapture = useCallback(async () => {
    try {
      setState((prev) => ({ ...prev, isLoading: true, error: null }));

      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 640 },
          height: { ideal: 480 },
          facingMode: "user",
        },
      });

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        streamRef.current = stream;
      }

      setState((prev) => ({ ...prev, isActive: true, isLoading: false }));
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Failed to access camera";
      setState((prev) => ({
        ...prev,
        error: errorMessage,
        isLoading: false,
      }));
      console.error("Camera access error:", error);
    }
  }, []);

  /**
   * Stop video capture and close camera
   */
  const stopCapture = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }

    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }

    setState((prev) => ({ ...prev, isActive: false }));
  }, []);

  /**
   * Capture current frame from video and return as base64
   */
  const captureFrame = useCallback((): string | null => {
    if (!videoRef.current || !canvasRef.current) {
      console.error("Video or canvas reference not available");
      return null;
    }

    try {
      const context = canvasRef.current.getContext("2d");
      if (!context) {
        console.error("Could not get canvas context");
        return null;
      }

      // Set canvas size to match video
      canvasRef.current.width = videoRef.current.videoWidth;
      canvasRef.current.height = videoRef.current.videoHeight;

      // Draw video frame to canvas
      context.drawImage(videoRef.current, 0, 0);

      // Return as base64
      return canvasRef.current.toDataURL("image/jpeg", 0.8);
    } catch (error) {
      console.error("Error capturing frame:", error);
      return null;
    }
  }, []);

  return {
    videoRef,
    canvasRef,
    state,
    startCapture,
    stopCapture,
    captureFrame,
  };
};
