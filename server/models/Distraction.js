
import mongoose from "mongoose";

const distractionSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        session: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "StudySession",
            required: true
        },

        reason: {
            type: String,
            required: [true, "Distraction reason is required"],
            trim: true
        },

        duration: {
            type: Number,
            default: 0
        },

        occurredAt: {
            type: Date,
            default: Date.now
        }
    },
    {
        timestamps: true
    }
);

const Distraction = mongoose.model("Distraction", distractionSchema);

export default Distraction;
