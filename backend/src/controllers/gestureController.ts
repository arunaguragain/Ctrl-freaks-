import { Request, Response } from "express";
import GestureLog from "../models/GestureLog";
import { getTextFromGesture } from "../utils/gestureMapping";
<<<<<<< HEAD
import aiService from "../services/aiService";
=======
import axios from "axios";
import configModule from "../utils/config";
>>>>>>> 8de63805f80c74cf49f24793919721bb0480df1a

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

<<<<<<< HEAD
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
=======
    // Call AI service
    const aiResponse = await axios.post(configModule.AI_SERVER_URL, { frameData });
    const { gesture, message } = aiResponse.data;

    // Skip if no gesture detected
    if (!gesture) {
      return res.json({ gesture: null, text: null, textNepali: null, audio: null, alertTriggered: false });
>>>>>>> 8de63805f80c74cf49f24793919721bb0480df1a
    }

    // Always use our bilingual gesture mapping (ignore Python message)
    const text = getTextFromGesture(gesture, "EN");
    const textNepali = getTextFromGesture(gesture, "NP") || text; // Fallback to English if Nepali not found

    console.log("Gesture from AI:", gesture);
    console.log("Text EN:", text);
    console.log("Text NP:", textNepali);

    // Generate audio URL for the text (use English text)
    const audio = generateAudioUrl(text);

    // Determine if emergency alert should be triggered
    const alertTriggered = gesture === "EMERGENCY";

<<<<<<< HEAD
    console.log("[gestureController] Creating gesture log with:", { gesture, text, confidence, userId, alertTriggered });
=======
    console.log("Creating gesture log with:", { gesture, text, textNepali, userId, alertTriggered });
>>>>>>> 8de63805f80c74cf49f24793919721bb0480df1a

    // Save gesture log in MongoDB
    const logEntry = await GestureLog.create({
      gesture,
      text,
      audio,
      userId,
      alertTriggered,
    });

    console.log("[gestureController] Gesture log saved:", logEntry._id);

    // Return response to frontend with both languages
    res.json({ 
      gesture, 
      text,
      textNepali,
      audio,
<<<<<<< HEAD
      confidence, 
      alertTriggered,
=======
      alertTriggered 
>>>>>>> 8de63805f80c74cf49f24793919721bb0480df1a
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
