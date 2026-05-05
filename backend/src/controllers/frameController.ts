import { Request, Response } from "express";
import Frame from "../models/Frame";

interface FrameRequestBody {
  frameData: string;
  gesture?: string;
  text?: string;
  userId?: string;
}

/**
 * Upload and store a frame
 */
export const uploadFrame = async (req: Request<{}, {}, FrameRequestBody>, res: Response) => {
  try {
    const { frameData, gesture, text, userId } = req.body;

    if (!frameData) {
      return res.status(400).json({ error: "frameData is required" });
    }

    // Save frame to MongoDB
    const frame = await Frame.create({
      frameData,
      gesture,
      text,
      userId,
    });

    console.log("Frame uploaded and saved:", { gesture, text, userId, timestamp: frame.timestamp });

    res.status(201).json({
      id: frame._id,
      timestamp: frame.timestamp,
      gesture,
      text,
      message: "Frame uploaded successfully",
    });
  } catch (err: any) {
    console.error("Frame upload error:", err?.message || err);
    res.status(500).json({ error: "Server error", message: err?.message || "Unknown error" });
  }
};

/**
 * Get frames with optional filtering
 */
export const getFrames = async (req: Request, res: Response) => {
  try {
    const { userId, limit = 50, skip = 0 } = req.query;

    const query: any = {};
    if (userId) query.userId = userId;

    const frames = await Frame.find(query)
      .sort({ timestamp: -1 })
      .limit(parseInt(limit as string))
      .skip(parseInt(skip as string));

    const total = await Frame.countDocuments(query);

    res.json({
      total,
      limit: parseInt(limit as string),
      skip: parseInt(skip as string),
      frames: frames.map((f) => ({
        id: f._id,
        timestamp: f.timestamp,
        gesture: f.gesture,
        text: f.text,
        userId: f.userId,
        // Don't send large base64 in list - only in detail view
      })),
    });
  } catch (err: any) {
    console.error("Get frames error:", err?.message || err);
    res.status(500).json({ error: "Server error", message: err?.message || "Unknown error" });
  }
};

/**
 * Delete a frame by ID
 */
export const deleteFrame = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const frame = await Frame.findByIdAndDelete(id);

    if (!frame) {
      return res.status(404).json({ error: "Frame not found" });
    }

    res.json({ message: "Frame deleted successfully", id });
  } catch (err: any) {
    console.error("Delete frame error:", err?.message || err);
    res.status(500).json({ error: "Server error", message: err?.message || "Unknown error" });
  }
};
