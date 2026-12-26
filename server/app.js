
import express from "express";
import goalRoutes from "./routes/goalRoutes.js";
import cors from "cors";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import distractionRoutes from "./routes/distractionRoutes.js";
import studySessionRoutes from "./routes/studySessionRoutes.js";
import subjectRoutes from "./routes/subjectRoutes.js";
import protect from "./middleware/authMiddleware.js";
import authRoutes from "./routes/authRoutes.js";

const app = express();

// Middleware
app.use(cors({
    origin: process.env.CLIENT_URL
}));

app.use(express.json());

// Welcome route
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Welcome to StudyFlow API!"
    });
});

// Health check
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        application: "StudyFlow",
        status: "Healthy"
    });
});

// Authentication routes
app.use("/api/auth", authRoutes);

// Protected test route
app.get("/api/auth/me", protect, (req, res) => {
    res.status(200).json({
        success: true,
        message: "You are authenticated!",
        user: {
            id: req.user._id,
            name: req.user.name,
            email: req.user.email
        }
    });
});

// Subject routes
app.use("/api/subjects", subjectRoutes);
export default app;

// Study session routes
app.use("/api/sessions", studySessionRoutes);

// Distraction routes
app.use("/api/distractions", distractionRoutes);

// Dashboard routes
app.use("/api/dashboard", dashboardRoutes);

app.use("/api/goals", goalRoutes);