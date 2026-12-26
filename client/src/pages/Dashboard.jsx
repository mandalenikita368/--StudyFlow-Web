import Sidebar from "../components/Sidebar";
import { useEffect, useState } from "react";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from "recharts";

import api from "../services/api";
import { useAuth } from "../context/AuthContext";

const formatTime = (seconds = 0) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);

    if (hours > 0) return `${hours}h ${minutes}m`;
    return `${minutes}m`;
};

const Dashboard = () => {
    const { user, logout } = useAuth();

    const [statistics, setStatistics] = useState(null);
    const [weeklyActivity, setWeeklyActivity] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const response = await api.get("/dashboard/stats");

                setStatistics(response.data.statistics);
                setWeeklyActivity(
                    response.data.weeklyStudyActivity.map((day) => ({
                        day: new Date(
                            `${day._id}T00:00:00`
                        ).toLocaleDateString("en-US", {
                            weekday: "short"
                        }),
                        minutes: Math.round(day.totalDuration / 60)
                    }))
                );
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Unable to load dashboard statistics."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchDashboard();
    }, []);

    const cards = statistics
        ? [
            {
                title: "Total Subjects",
                value: statistics.totalSubjects,
                icon: "📚"
            },
            {
                title: "Study Sessions",
                value: statistics.totalSessions,
                icon: "⏱️"
            },
            {
                title: "Total Study Time",
                value: formatTime(statistics.totalStudyTimeSeconds),
                icon: "🎯"
            },
            {
                title: "Distractions",
                value: statistics.totalDistractions,
                icon: "🔔"
            }
        ]
        : [];

    if (loading) {
        return <div className="dashboard-loading">Loading dashboard...</div>;
    }

    if (error) {
        return <div className="error-message">{error}</div>;
    }

    

return (
    <div className="app-layout">
        <Sidebar />

        <div className="main-content">
            <header className="dashboard-header">
                <div>
                    <h1>StudyFlow</h1>
                    <p>Study smarter. Stay focused. Achieve more.</p>
                </div>

                <div className="user-section">
                    <span>Welcome, {user?.name || "Student"}!</span>
                </div>
            </header>

            <main className="dashboard-content">
                <section className="welcome-section">
                    <h2>Your Productivity Dashboard 👋</h2>
                    <p>Here's an overview of your learning progress.</p>
                </section>

                <section className="stats-grid">
                    {cards.map((card) => (
                        <div className="stat-card" key={card.title}>
                            <span className="stat-icon">{card.icon}</span>
                            <p>{card.title}</p>
                            <h2>{card.value}</h2>
                        </div>
                    ))}
                </section>

                <section className="chart-section">
                    <h2>Weekly Study Activity</h2>

                    {weeklyActivity.length > 0 ? (
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={weeklyActivity}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="day" />
                                <YAxis />
                                <Tooltip />
                                <Bar
                                    dataKey="minutes"
                                    name="Study Minutes"
                                    fill="#6366f1"
                                    radius={[6, 6, 0, 0]}
                                />
                            </BarChart>
                        </ResponsiveContainer>
                    ) : (
                        <p>No study activity available yet.</p>
                    )}
                </section>
            </main>
        </div>
    </div>
);


};

export default Dashboard;
