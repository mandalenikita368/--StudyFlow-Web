
import { useEffect, useState } from "react";
import { Target, Flame, Clock, CalendarDays } from "lucide-react";
import api from "../services/api";
import Sidebar from "../components/Sidebar";

function Goals() {
    const [goals, setGoals] = useState({
        dailyGoalMinutes: 120,
        weeklyGoalMinutes: 840
    });

    const [progress, setProgress] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const formatTime = (seconds = 0) => {
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);

        if (hours > 0) {
            return `${hours}h ${minutes}m`;
        }

        return `${minutes}m`;
    };

    const fetchGoalData = async () => {
        try {
            setLoading(true);
            setError("");

            const [goalResponse, progressResponse] = await Promise.all([
                api.get("/goals"),
                api.get("/goals/progress")
            ]);

            setGoals({
                dailyGoalMinutes: goalResponse.data.goal.dailyGoalMinutes,
                weeklyGoalMinutes: goalResponse.data.goal.weeklyGoalMinutes
            });

            setProgress(progressResponse.data.progress);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load your goals."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchGoalData();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setGoals((previous) => ({
            ...previous,
            [name]: value
        }));
    };

    const handleSave = async (e) => {
        e.preventDefault();

        const daily = Number(goals.dailyGoalMinutes);
        const weekly = Number(goals.weeklyGoalMinutes);

        if (
            !Number.isInteger(daily) ||
            !Number.isInteger(weekly) ||
            daily < 1 ||
            weekly < 1
        ) {
            setError("Please enter valid positive whole numbers.");
            return;
        }

        setSaving(true);
        setError("");
        setMessage("");

        try {
            await api.put("/goals", {
                dailyGoalMinutes: daily,
                weeklyGoalMinutes: weekly
            });

            setMessage("Your goals have been updated!");
            await fetchGoalData();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to update your goals."
            );
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <div className="page-loading">Loading your goals...</div>;
    }

    return (
        <div className="dashboard-layout">
            <Sidebar />

            <main className="dashboard-main">
                <div className="page-header">
                    <div>
                        <h1>Goals & Streaks</h1>
                        <p>Set targets, track progress, and build consistency.</p>
                    </div>
                </div>

                {error && <div className="error-message">{error}</div>}
                {message && <div className="success-message">{message}</div>}

                <section className="goal-stats-grid">
                    <div className="goal-card">
                        <div className="goal-card-icon">
                            <Clock size={24} />
                        </div>
                        <h3>Today's Study Time</h3>
                        <h2>{formatTime(progress?.dailyStudySeconds)}</h2>
                        <p>
                            Target: {formatTime(progress?.dailyGoalSeconds)}
                        </p>
                    </div>

                    <div className="goal-card">
                        <div className="goal-card-icon">
                            <CalendarDays size={24} />
                        </div>
                        <h3>This Week</h3>
                        <h2>{formatTime(progress?.weeklyStudySeconds)}</h2>
                        <p>
                            Target: {formatTime(progress?.weeklyGoalSeconds)}
                        </p>
                    </div>

                    <div className="goal-card">
                        <div className="goal-card-icon">
                            <Flame size={24} />
                        </div>
                        <h3>Current Streak</h3>
                        <h2>{progress?.currentStreak || 0} Days</h2>
                        <p>Keep your learning consistent!</p>
                    </div>
                </section>

                <section className="goal-progress-section">
                    <h2>Goal Progress</h2>

                    <div className="progress-item">
                        <div className="progress-heading">
                            <span>Daily Goal</span>
                            <strong>{progress?.dailyProgress || 0}%</strong>
                        </div>

                        <div className="progress-track">
                            <div
                                className="progress-fill"
                                style={{
                                    width: `${progress?.dailyProgress || 0}%`
                                }}
                            />
                        </div>
                    </div>

                    <div className="progress-item">
                        <div className="progress-heading">
                            <span>Weekly Goal</span>
                            <strong>{progress?.weeklyProgress || 0}%</strong>
                        </div>

                        <div className="progress-track">
                            <div
                                className="progress-fill"
                                style={{
                                    width: `${progress?.weeklyProgress || 0}%`
                                }}
                            />
                        </div>
                    </div>
                </section>

                <section className="goal-settings-section">
                    <div className="goal-settings-heading">
                        <Target size={24} />
                        <h2>Customize Your Goals</h2>
                    </div>

                    <form onSubmit={handleSave}>
                        <div className="goal-form-group">
                            <label htmlFor="dailyGoalMinutes">
                                Daily Study Goal (minutes)
                            </label>

                            <input
                                id="dailyGoalMinutes"
                                type="number"
                                name="dailyGoalMinutes"
                                min="1"
                                value={goals.dailyGoalMinutes}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="goal-form-group">
                            <label htmlFor="weeklyGoalMinutes">
                                Weekly Study Goal (minutes)
                            </label>

                            <input
                                id="weeklyGoalMinutes"
                                type="number"
                                name="weeklyGoalMinutes"
                                min="1"
                                value={goals.weeklyGoalMinutes}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <button type="submit" disabled={saving}>
                            {saving ? "Saving..." : "Save Goals"}
                        </button>
                    </form>
                </section>
            </main>
        </div>
    );
}

export default Goals;
