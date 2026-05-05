/**
 * API Service for communicating with the backend
 * Handles all gesture recognition and data fetching
 */

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export interface GestureResponse {
  gesture: string;
  text: string;
  textNepali: string;
  audio: string;
  alertTriggered: boolean;
}

export interface FrameUploadRequest {
  frameData: string;
  gesture?: string;
  text?: string;
  userId?: string;
}

export interface FrameUploadResponse {
  id: string;
  timestamp: string;
  gesture?: string;
  text?: string;
  message: string;
}

export const gestureApi = {
  /**
   * Send frame data to backend for gesture recognition
   * @param frameData - Base64 encoded image or frame data
   * @param userId - Optional user identifier
   * @returns GestureResponse with gesture, text, audio, and alert status
   */
  sendFrame: async (frameData: string, userId?: string): Promise<GestureResponse> => {
    try {
      const response = await fetch(`${API_URL}/gesture`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          frameData,
          userId,
        }),
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error("Error sending frame to backend:", error);
      throw error;
    }
  },

  /**
   * Upload frame with gesture result to database
   * @param frameData - Base64 encoded image
   * @param gesture - Detected gesture name
   * @param text - Gesture text translation
   * @param userId - Optional user identifier
   * @returns FrameUploadResponse with frame ID and metadata
   */
  uploadFrame: async (
    frameData: string,
    gesture?: string,
    text?: string,
    userId?: string
  ): Promise<FrameUploadResponse> => {
    try {
      const response = await fetch(`${API_URL}/frame`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          frameData,
          gesture,
          text,
          userId,
        }),
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error("Error uploading frame:", error);
      throw error;
    }
  },
};
