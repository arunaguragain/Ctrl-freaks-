import express from "express";
import { handleGesture } from "../controllers/gestureController";

const router = express.Router();

router.post("/", handleGesture);

export default router;
