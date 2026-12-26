
import mongoose from "mongoose";

const studySessionSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        subject: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Subject",
            required: true
        },

        title: {
            type: String,
            trim: true,
            required: true
        },

        startTime: {
            type: Date,
            default: Date.now
        },

        endTime: {
            type: Date,
            default: null
        },

        // Total active study time in seconds
        duration: {
            type: Number,
            default: 0,
            min: 0
        },

        // Time when the current active segment began
        currentSegmentStart: {
            type: Date,
            default: null
        },

        // Time when the session was paused
        pausedAt: {
            type: Date,
            default: null
        },

        status: {
            type: String,
            enum: ["active", "paused", "completed"],
            default: "active"
        },

        notes: {
            type: String,
            trim: true,
            default: ""
        }
    },
    {
        timestamps: true
    }
);

const StudySession = mongoose.model("StudySession", studySessionSchema);

export default StudySession;
