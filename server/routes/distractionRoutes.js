
import express from "express";

import {
    createDistraction,
    getDistractions,
    getSessionDistractions,
    deleteDistraction
} from "../controllers/distractionController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);

router.post("/", createDistraction);
router.get("/", getDistractions);
router.get("/session/:sessionId", getSessionDistractions);
router.delete("/:id", deleteDistraction);

export default router;
