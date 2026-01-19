import { Request, Response } from "express";
import GestureLog from "../models/GestureLog";
import { getTextFromGesture } from "../utils/gestureMapping";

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
    // ----------------------------
    // Comment out the axios call temporarily to test without AI server
    // const aiResponse = await axios.post(configModule.AI_SERVER_URL, { frameData });
    // const { gesture, confidence } = aiResponse.data;

    // MOCK RESPONSE for testing
    const gesture = "help";
    const confidence = 95;
    // ----------------------------

    // Get text translation from gesture
    const text = getTextFromGesture(gesture);

    // Generate audio URL for the text
    const audio = generateAudioUrl(text);

    // Determine if emergency alert should be triggered
    const alertTriggered = (gesture === "help" || gesture === "emergency") && confidence >= 90;

    console.log("Creating gesture log with:", { gesture, text, confidence, userId, alertTriggered });

    // Save gesture log in MongoDB
    const logEntry = await GestureLog.create({
      gesture,
      text,
      audio,
      confidence,
      userId,
      alertTriggered
    });

    console.log("Gesture log saved:", logEntry);

    // Return response to frontend
    res.json({ 
      gesture, 
      text,
      audio,
      confidence, 
      alertTriggered 
    });

  } catch (err: any) {
    console.error("Gesture controller error:", err?.message || err);
    res.status(500).json({ error: "Server error", message: err?.message || "Unknown error" });
  }
};
