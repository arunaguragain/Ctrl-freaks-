import { Request, Response } from "express";
import GestureLog from "../models/GestureLog";
import { getTextFromGesture } from "../utils/gestureMapping";
import aiService from "../services/aiService";

interface GestureRequestBody {
  frameData: string;
  userId?: string;
}

// Simple Text-to-Speech using Web Speech API URL or similar service
const generateAudioUrl = (text: string): string => {
  // Using Google Translate TTS (free option)
  // In production, consider using a dedicated service like AWS Polly or Google Cloud TTS
  const encodedText = encodeURIComponent(text);
  return `https://translate.google.com/translate_tts?ie=UTF-8&q=${encodedText}&tl=en&client=tw-ob`;
};

export const handleGesture = async (req: Request<{}, {}, GestureRequestBody>, res: Response) => {
  try {
    const { frameData, userId } = req.body;

    // ----------------------------
    // TEMPORARY MOCK FOR TESTING
    console.log("[gestureController] Processing gesture detection request");

    // Call real AI service for gesture detection
    let gesture: string;
    let confidence: number;

    try {
      const aiResponse = await aiService.detectGesture(frameData);
      gesture = aiResponse.gesture;
      confidence = aiResponse.confidence;
      console.log(`[gestureController] AI detected: ${gesture} with confidence ${confidence}`);
    } catch (error) {
      console.error("[gestureController] AI service failed:", error);
      // Fallback to error response instead of mock data
      return res.status(503).json({
        error: "AI service unavailable",
        message: error instanceof Error ? error.message : "Unable to process gesture",
      });
    }

    // Get text translation from gesture
    const text = getTextFromGesture(gesture);

    // Generate audio URL for the text
    const audio = generateAudioUrl(text);

    // Determine if emergency alert should be triggered
    const alertTriggered = (gesture === "help" || gesture === "emergency") && confidence >= 90;

    console.log("[gestureController] Creating gesture log with:", { gesture, text, confidence, userId, alertTriggered });

    // Save gesture log in MongoDB
    const logEntry = await GestureLog.create({
      gesture,
      text,
      audio,
      confidence,
      userId,
      alertTriggered,
    });

    console.log("[gestureController] Gesture log saved:", logEntry._id);

    // Return response to frontend
    res.json({ 
      gesture, 
      text,
      audio,
      confidence, 
      alertTriggered,
    });

  } catch (err: any) {
    console.error("[gestureController] Error:", err?.message || err);
    res.status(500).json({
      error: "Server error",
      message: err?.message || "Unknown error",
    });
  }
};

/**
 * Health check endpoint
 */
export const healthCheck = async (req: Request, res: Response) => {
  try {
    const aiServiceHealthy = await aiService.healthCheck();

    res.json({
      status: "ok",
      timestamp: new Date().toISOString(),
      ai_service: aiServiceHealthy ? "connected" : "disconnected",
      message: aiServiceHealthy ? "All services operational" : "Warning: AI service not responding",
    });
  } catch (err: any) {
    console.error("[healthCheck] Error:", err?.message || err);
    res.status(503).json({
      status: "degraded",
      timestamp: new Date().toISOString(),
      ai_service: "disconnected",
      message: err?.message || "Health check failed",
    });
  }
};

/**
 * Get AI service information
 */
export const getServiceInfo = async (req: Request, res: Response) => {
  try {
    const serviceInfo = await aiService.getServiceInfo();
    res.json({
      backend: {
        status: "running",
        version: "1.0.0",
      },
      ai_service: serviceInfo,
    });
  } catch (err: any) {
    console.error("[getServiceInfo] Error:", err?.message || err);
    res.status(500).json({
      error: "Failed to retrieve service info",
      message: err?.message || "Unknown error",
    });
  }
};
