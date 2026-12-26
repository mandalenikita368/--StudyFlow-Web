
import Goal from "../models/Goal.js";
import StudySession from "../models/StudySession.js";

// GET USER GOALS
export const getGoals = async (req, res) => {
    try {
        let goal = await Goal.findOne({ user: req.user._id });

        if (!goal) {
            goal = await Goal.create({
                user: req.user._id
            });
        }

        return res.status(200).json({
            success: true,
            goal
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Unable to fetch goals."
        });
    }
};

// UPDATE USER GOALS
export const updateGoals = async (req, res) => {
    try {
        const { dailyGoalMinutes, weeklyGoalMinutes } = req.body;

        if (
            !Number.isInteger(dailyGoalMinutes) ||
            !Number.isInteger(weeklyGoalMinutes) ||
            dailyGoalMinutes < 1 ||
            weeklyGoalMinutes < 1
        ) {
            return res.status(400).json({
                success: false,
                message: "Daily and weekly goals must be positive whole numbers."
            });
        }

        const goal = await Goal.findOneAndUpdate(
            { user: req.user._id },
            {
                dailyGoalMinutes,
                weeklyGoalMinutes
            },
            {
                new: true,
                upsert: true,
                runValidators: true,
                setDefaultsOnInsert: true
            }
        );

        return res.status(200).json({
            success: true,
            message: "Goals updated successfully!",
            goal
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Unable to update goals."
        });
    }
};

// GET GOAL PROGRESS
export const getGoalProgress = async (req, res) => {
    try {
        let goal = await Goal.findOne({ user: req.user._id });

        if (!goal) {
            goal = await Goal.create({
                user: req.user._id
            });
        }

        const now = new Date();

        // Calculate today's UTC boundaries
        const todayStart = new Date(Date.UTC(
            now.getUTCFullYear(),
            now.getUTCMonth(),
            now.getUTCDate()
        ));

        const tomorrowStart = new Date(todayStart);
        tomorrowStart.setUTCDate(tomorrowStart.getUTCDate() + 1);

        // Calculate Monday's UTC boundary
        const weekStart = new Date(todayStart);
        const day = weekStart.getUTCDay();
        weekStart.setUTCDate(
            weekStart.getUTCDate() - (day === 0 ? 6 : day - 1)
        );

        // Fetch completed sessions for this user
        const sessions = await StudySession.find({
            user: req.user._id,
            status: "completed",
            startTime: { $gte: weekStart, $lt: tomorrowStart }
        }).select("startTime duration");

        let dailyStudySeconds = 0;
        let weeklyStudySeconds = 0;

        const studiedDays = new Set();

        sessions.forEach((session) => {
            const duration = session.duration || 0;

            weeklyStudySeconds += duration;

            const sessionDate = new Date(session.startTime);

            const dateKey = sessionDate.toISOString().split("T")[0];
            studiedDays.add(dateKey);

            if (
                sessionDate >= todayStart &&
                sessionDate < tomorrowStart
            ) {
                dailyStudySeconds += duration;
            }
        });

        // Calculate current streak from completed study sessions
        const allSessions = await StudySession.find({
            user: req.user._id,
            status: "completed"
        }).select("startTime duration");

        const allStudiedDays = new Set(
            allSessions
                .filter((session) => session.duration > 0)
                .map((session) =>
                    new Date(session.startTime).toISOString().split("T")[0]
                )
        );

        let currentStreak = 0;
        const checkDate = new Date(todayStart);

        const todayKey = checkDate.toISOString().split("T")[0];

        // Allow the streak to continue if the user studied yesterday
        if (!allStudiedDays.has(todayKey)) {
            checkDate.setUTCDate(checkDate.getUTCDate() - 1);
        }

        while (
            allStudiedDays.has(checkDate.toISOString().split("T")[0])
        ) {
            currentStreak++;
            checkDate.setUTCDate(checkDate.getUTCDate() - 1);
        }

        const dailyGoalSeconds = goal.dailyGoalMinutes * 60;
        const weeklyGoalSeconds = goal.weeklyGoalMinutes * 60;

        return res.status(200).json({
            success: true,
            progress: {
                dailyStudySeconds,
                weeklyStudySeconds,
                dailyGoalSeconds,
                weeklyGoalSeconds,
                dailyProgress: Math.min(
                    Math.round((dailyStudySeconds / dailyGoalSeconds) * 100),
                    100
                ),
                weeklyProgress: Math.min(
                    Math.round((weeklyStudySeconds / weeklyGoalSeconds) * 100),
                    100
                ),
                currentStreak
            }
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Unable to calculate goal progress."
        });
    }
};
