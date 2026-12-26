
import mongoose from "mongoose";

const goalSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            unique: true
        },

        dailyGoalMinutes: {
            type: Number,
            default: 120,
            min: 1
        },

        weeklyGoalMinutes: {
            type: Number,
            default: 840,
            min: 1
        }
    },
    {
        timestamps: true
    }
);

const Goal = mongoose.model("Goal", goalSchema);

export default Goal;
