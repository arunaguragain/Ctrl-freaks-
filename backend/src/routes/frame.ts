import express from "express";
import { uploadFrame, getFrames, deleteFrame } from "../controllers/frameController";

const router = express.Router();

// Upload a frame
router.post("/", uploadFrame);

// Get all frames (with optional filters)
router.get("/", getFrames);

// Delete a frame
router.delete("/:id", deleteFrame);

export default router;
