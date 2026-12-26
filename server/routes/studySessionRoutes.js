
import express from "express";

import {
    startSession,
    getSessions,
    getSessionById,
    pauseSession,
    resumeSession,
    completeSession
} from "../controllers/studySessionController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// All study session routes require authentication
router.use(protect);

// Start a new study session
router.post("/", startSession);

// Get all study sessions
router.get("/", getSessions);

// Get a single study session
router.get("/:id", getSessionById);

// Pause a study session
router.patch("/:id/pause", pauseSession);

// Resume a paused study session
router.patch("/:id/resume", resumeSession);

// Complete a study session
router.patch("/:id/complete", completeSession);

export default router;
