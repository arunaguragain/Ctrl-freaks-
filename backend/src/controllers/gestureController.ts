import { Request, Response } from "express";
import GestureLog from "../models/GestureLog";

interface GestureRequestBody {
  frameData: string;
  userId?: string;
}

export const handleGesture = async (req: Request<{}, {}, GestureRequestBody>, res: Response) => {
  try {
    const { frameData, userId } = req.body;

    // MOCK RESPONSE for testing
    const gesture = "help";
    const confidence = 95;

    // Determine if emergency alert should be triggered
    const alertTriggered = (gesture === "help" || gesture === "emergency") && confidence >= 90;

    // Save gesture log in MongoDB
    const logEntry = await GestureLog.create({
      gesture,
      confidence,
      userId,
      alertTriggered
    });

    // Return response to frontend
    res.json({ gesture, confidence, alertTriggered });

  } catch (err: any) {
    console.error("Gesture controller error:", err?.message || err);
    res.status(500).json({ error: "Server error", message: err?.message || "Unknown error" });
  }
};
