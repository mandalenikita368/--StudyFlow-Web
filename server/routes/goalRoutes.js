
import express from "express";

import {
    getGoals,
    updateGoals,
    getGoalProgress
} from "../controllers/goalController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);

router.get("/", getGoals);
router.put("/", updateGoals);
router.get("/progress", getGoalProgress);

export default router;
