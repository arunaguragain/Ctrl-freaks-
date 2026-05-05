import express from "express";
import { handleGesture, healthCheck, getServiceInfo } from "../controllers/gestureController";

const router = express.Router();

router.post("/", handleGesture);
router.get("/health", healthCheck);
router.get("/info", getServiceInfo);

export default router;
