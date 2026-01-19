import { Request, Response } from "express";
import GestureLog from "../models/GestureLog";
import { getTextFromGesture } from "../utils/gestureMapping";
import axios from "axios";
import configModule from "../utils/config";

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

    // Call AI service
    const aiResponse = await axios.post(configModule.AI_SERVER_URL, { frameData });
    const { gesture, message } = aiResponse.data;

    // Skip if no gesture detected
    if (!gesture) {
      return res.json({ gesture: null, text: null, textNepali: null, audio: null, alertTriggered: false });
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

    console.log("Creating gesture log with:", { gesture, text, textNepali, userId, alertTriggered });

    // Save gesture log in MongoDB
    const logEntry = await GestureLog.create({
      gesture,
      text,
      audio,
      userId,
      alertTriggered
    });

    console.log("Gesture log saved:", logEntry);

    // Return response to frontend with both languages
    res.json({ 
      gesture, 
      text,
      textNepali,
      audio,
      alertTriggered 
    });

  } catch (err: any) {
    console.error("Gesture controller error:", err?.message || err);
    res.status(500).json({ error: "Server error", message: err?.message || "Unknown error" });
  }
};
