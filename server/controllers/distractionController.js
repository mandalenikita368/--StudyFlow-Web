
import Distraction from "../models/Distraction.js";
import StudySession from "../models/StudySession.js";

// RECORD A DISTRACTION
export const createDistraction = async (req, res) => {
    try {
        const { sessionId, reason, duration } = req.body;

        if (!sessionId || !reason?.trim()) {
            return res.status(400).json({
                success: false,
                message: "Session ID and distraction reason are required"
            });
        }

        if (
            duration !== undefined &&
            (!Number.isFinite(duration) || duration < 0)
        ) {
            return res.status(400).json({
                success: false,
                message: "Duration must be a valid non-negative number"
            });
        }

        // Verify that the session belongs to the logged-in user
        const session = await StudySession.findOne({
            _id: sessionId,
            user: req.user._id
        });

        if (!session) {
            return res.status(404).json({
                success: false,
                message: "Study session not found"
            });
        }

        const distraction = await Distraction.create({
            user: req.user._id,
            session: sessionId,
            reason: reason.trim(),
            duration: duration ?? 0,
            occurredAt: new Date()
        });

        return res.status(201).json({
            success: true,
            message: "Distraction recorded successfully",
            distraction
        });

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                success: false,
                message: "Invalid session ID"
            });
        }

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// GET ALL DISTRACTIONS
export const getDistractions = async (req, res) => {
    try {
        const distractions = await Distraction.find({
            user: req.user._id
        })
            .populate({
                path: "session",
                select: "title startTime status"
            })
            .sort({ occurredAt: -1 });

        return res.status(200).json({
            success: true,
            count: distractions.length,
            distractions
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// GET DISTRACTIONS FOR A PARTICULAR SESSION
export const getSessionDistractions = async (req, res) => {
    try {
        const session = await StudySession.findOne({
            _id: req.params.sessionId,
            user: req.user._id
        });

        if (!session) {
            return res.status(404).json({
                success: false,
                message: "Study session not found"
            });
        }

        const distractions = await Distraction.find({
            user: req.user._id,
            session: req.params.sessionId
        }).sort({ occurredAt: -1 });

        return res.status(200).json({
            success: true,
            count: distractions.length,
            distractions
        });

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                success: false,
                message: "Invalid session ID"
            });
        }

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


 
// DELETE A DISTRACTION
export const deleteDistraction = async (req, res) => {
    try {
        const distraction = await Distraction.findOneAndDelete({
            _id: req.params.id,
            user: req.user._id
        });

        if (!distraction) {
            return res.status(404).json({
                success: false,
                message: "Distraction not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Distraction deleted successfully"
        });

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                success: false,
                message: "Invalid distraction ID"
            });
        }

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

