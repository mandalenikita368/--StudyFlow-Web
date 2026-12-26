
import express from "express";

import {
    createSubject,
    getSubjects,
    getSubjectById,
    updateSubject,
    deleteSubject
} from "../controllers/subjectController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// All subject routes require authentication
router.use(protect);

// Create subject
router.post("/", createSubject);

// Get all subjects
router.get("/", getSubjects);

// Get single subject
router.get("/:id", getSubjectById);

// Update subject
router.put("/:id", updateSubject);

// Delete subject
router.delete("/:id", deleteSubject);

export default router;
