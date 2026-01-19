/**
 * API Service for communicating with the backend
 * Handles all gesture recognition and data fetching
 */

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export interface GestureResponse {
  gesture: string;
  text: string;
  audio: string;
  confidence: number;
  alertTriggered: boolean;
}

export const gestureApi = {
  /**
   * Send frame data to backend for gesture recognition
   * @param frameData - Base64 encoded image or frame data
   * @param userId - Optional user identifier
   * @returns GestureResponse with gesture, text, audio, confidence, and alert status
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
   * Health check endpoint
   */
  checkHealth: async (): Promise<{ status: string }> => {
    try {
      const response = await fetch(`${API_URL}/health`);
      return await response.json();
    } catch (error) {
      console.error("Health check failed:", error);
      throw error;
    }
  },
};
