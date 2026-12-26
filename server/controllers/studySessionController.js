
import StudySession from "../models/StudySession.js";
import Subject from "../models/Subject.js";

// START STUDY SESSION
export const startSession = async (req, res) => {
    try {
        const { subjectId, title } = req.body;

        if (!subjectId || !title?.trim()) {
            return res.status(400).json({
                success: false,
                message: "Subject and session title are required"
            });
        }

        // Verify that the subject belongs to the logged-in user
        const subject = await Subject.findOne({
            _id: subjectId,
            user: req.user._id
        });

        if (!subject) {
            return res.status(404).json({
                success: false,
                message: "Subject not found"
            });
        }

        // Prevent multiple active or paused sessions
        const existingSession = await StudySession.findOne({
            user: req.user._id,
            status: { $in: ["active", "paused"] }
        });

        if (existingSession) {
            return res.status(400).json({
                success: false,
                message: "You already have an ongoing study session"
            });
        }

        const now = new Date();

        const session = await StudySession.create({
            user: req.user._id,
            subject: subjectId,
            title: title.trim(),
            startTime: now,
            currentSegmentStart: now,
            status: "active"
        });

        return res.status(201).json({
            success: true,
            message: "Study session started successfully",
            session
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// GET ALL STUDY SESSIONS
export const getSessions = async (req, res) => {
    try {
        const sessions = await StudySession.find({
            user: req.user._id
        })
            .populate("subject", "name color")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: sessions.length,
            sessions
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// GET SINGLE STUDY SESSION
export const getSessionById = async (req, res) => {
    try {
        const session = await StudySession.findOne({
            _id: req.params.id,
            user: req.user._id
        }).populate("subject", "name color");

        if (!session) {
            return res.status(404).json({
                success: false,
                message: "Study session not found"
            });
        }

        return res.status(200).json({
            success: true,
            session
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


// PAUSE STUDY SESSION
export const pauseSession = async (req, res) => {
    try {
        const session = await StudySession.findOne({
            _id: req.params.id,
            user: req.user._id,
            status: "active"
        });

        if (!session) {
            return res.status(404).json({
                success: false,
                message: "Active study session not found"
            });
        }

        const now = new Date();

        // Add the current active segment to accumulated duration
        const elapsedSeconds = Math.floor(
            (now - session.currentSegmentStart) / 1000
        );

        session.duration += Math.max(0, elapsedSeconds);
        session.currentSegmentStart = null;
        session.pausedAt = now;
        session.status = "paused";

        await session.save();

        return res.status(200).json({
            success: true,
            message: "Study session paused successfully",
            session
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// RESUME STUDY SESSION
export const resumeSession = async (req, res) => {
    try {
        const session = await StudySession.findOne({
            _id: req.params.id,
            user: req.user._id,
            status: "paused"
        });

        if (!session) {
            return res.status(404).json({
                success: false,
                message: "Paused study session not found"
            });
        }

        session.currentSegmentStart = new Date();
        session.pausedAt = null;
        session.status = "active";

        await session.save();

        return res.status(200).json({
            success: true,
            message: "Study session resumed successfully",
            session
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// COMPLETE STUDY SESSION
export const completeSession = async (req, res) => {
    try {
        const session = await StudySession.findOne({
            _id: req.params.id,
            user: req.user._id,
            status: { $in: ["active", "paused"] }
        });

        if (!session) {
            return res.status(404).json({
                success: false,
                message: "Ongoing study session not found"
            });
        }

        const now = new Date();

        // If active, add the final active segment
        if (session.status === "active" && session.currentSegmentStart) {
            const elapsedSeconds = Math.floor(
                (now - session.currentSegmentStart) / 1000
            );

            session.duration += Math.max(0, elapsedSeconds);
        }

        session.currentSegmentStart = null;
        session.pausedAt = null;
        session.endTime = now;
        session.status = "completed";

        await session.save();

        return res.status(200).json({
            success: true,
            message: "Study session completed successfully",
            session
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
