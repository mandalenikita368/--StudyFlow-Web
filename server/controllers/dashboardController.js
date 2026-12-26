
import StudySession from "../models/StudySession.js";
import Subject from "../models/Subject.js";
import Distraction from "../models/Distraction.js";

// GET DASHBOARD STATISTICS
export const getDashboardStats = async (req, res) => {
    try {
        const userId = req.user._id;

        // Calculate today's date boundaries
        const now = new Date();

        const startOfToday = new Date(now);
        startOfToday.setHours(0, 0, 0, 0);

        const startOfTomorrow = new Date(startOfToday);
        startOfTomorrow.setDate(startOfTomorrow.getDate() + 1);

        // Calculate start of current week (Monday)
        const startOfWeek = new Date(startOfToday);
        const day = startOfWeek.getDay();

        const daysFromMonday = (day + 6) % 7;

        startOfWeek.setDate(
            startOfWeek.getDate() - daysFromMonday
        );

        // Total subjects
        const totalSubjects = await Subject.countDocuments({
            user: userId
        });

        // Total sessions
        const totalSessions = await StudySession.countDocuments({
            user: userId
        });

        // Completed sessions
        const completedSessions = await StudySession.countDocuments({
            user: userId,
            status: "completed"
        });

        // Total distractions
        const totalDistractions = await Distraction.countDocuments({
            user: userId
        });

        // Total completed study duration in seconds
        const totalStudyTime = await StudySession.aggregate([
            {
                $match: {
                    user: userId,
                    status: "completed"
                }
            },
            {
                $group: {
                    _id: null,
                    totalDuration: { $sum: "$duration" }
                }
            }
        ]);

        // Today's study duration
        const todayStudyTime = await StudySession.aggregate([
            {
                $match: {
                    user: userId,
                    status: "completed",
                    endTime: {
                        $gte: startOfToday,
                        $lt: startOfTomorrow
                    }
                }
            },
            {
                $group: {
                    _id: null,
                    totalDuration: { $sum: "$duration" }
                }
            }
        ]);

        // Weekly study activity
        const weeklyStudyActivity = await StudySession.aggregate([
            {
                $match: {
                    user: userId,
                    status: "completed",
                    endTime: {
                        $gte: startOfWeek,
                        $lt: startOfTomorrow
                    }
                }
            },
            {
                $group: {
                    _id: {
                        $dateToString: {
                            format: "%Y-%m-%d",
                            date: "$endTime"
                        }
                    },
                    totalDuration: { $sum: "$duration" },
                    sessions: { $sum: 1 }
                }
            },
            {
                $sort: { _id: 1 }
            }
        ]);

        // Total distraction duration in seconds
        const distractionTime = await Distraction.aggregate([
            {
                $match: {
                    user: userId
                }
            },
            {
                $group: {
                    _id: null,
                    totalDuration: { $sum: "$duration" }
                }
            }
        ]);

        return res.status(200).json({
            success: true,
            statistics: {
                totalSubjects,
                totalSessions,
                completedSessions,
                totalDistractions,

                totalStudyTimeSeconds:
                    totalStudyTime[0]?.totalDuration || 0,

                todayStudyTimeSeconds:
                    todayStudyTime[0]?.totalDuration || 0,

                totalDistractionTimeSeconds:
                    distractionTime[0]?.totalDuration || 0
            },
            weeklyStudyActivity
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
