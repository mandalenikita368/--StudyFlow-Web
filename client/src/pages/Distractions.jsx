
import { useEffect, useState } from "react";
import { AlertCircle, Clock, CalendarDays, Trash2 } from "lucide-react";
import api from "../services/api";
import Sidebar from "../components/Sidebar";

const Distractions = () => {
    const [distractions, setDistractions] = useState([]);
    const [sessions, setSessions] = useState([]);
    const [selectedSession, setSelectedSession] = useState("");
    const [reason, setReason] = useState("");
    const [duration, setDuration] = useState("");
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const fetchData = async () => {
        try {
            const [distractionResponse, sessionResponse] =
                await Promise.all([
                    api.get("/distractions"),
                    api.get("/sessions")
                ]);

            setDistractions(distractionResponse.data.distractions);
            setSessions(sessionResponse.data.sessions);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load distraction data."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!selectedSession || !reason.trim() || duration === "") {
            setError("Please fill in all fields.");
            return;
        }

        if (Number(duration) < 0) {
            setError("Duration cannot be negative.");
            return;
        }

        setSaving(true);
        setError("");
        setMessage("");

        try {
            await api.post("/distractions", {
                sessionId: selectedSession,
                reason: reason.trim(),
                duration: Number(duration)
            });

            setReason("");
            setDuration("");
            setMessage("Distraction recorded successfully!");

            await fetchData();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to record distraction."
            );
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Delete this distraction record?")) return;

        try {
            await api.delete(`/distractions/${id}`);

            setDistractions((prev) =>
                prev.filter((item) => item._id !== id)
            );
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to delete distraction."
            );
        }
    };

    const formatDate = (date) => {
        return new Date(date).toLocaleString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit"
        });
    };

    if (loading) {
        return (
            <div className="dashboard-loading">
                Loading distractions...
            </div>
        );
    }

    return (
        <div className="app-layout">
            <Sidebar />

            <div className="main-content">
                <header className="dashboard-header">
                    <div>
                        <h1>Distraction Tracker</h1>
                        <p>Understand and manage your distractions.</p>
                    </div>
                </header>

                <main className="dashboard-content">
                    <section className="subject-form-card">
                        <h2>Record a Distraction</h2>

                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label>Study Session</label>

                                <select
                                    value={selectedSession}
                                    onChange={(e) =>
                                        setSelectedSession(e.target.value)
                                    }
                                    required
                                >
                                    <option value="">
                                        Select a study session
                                    </option>

                                    {sessions.map((session) => (
                                        <option
                                            key={session._id}
                                            value={session._id}
                                        >
                                            {session.title}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="form-group">
                                <label>Distraction Reason</label>

                                <input
                                    type="text"
                                    placeholder="e.g. Social Media, Phone Call"
                                    value={reason}
                                    onChange={(e) =>
                                        setReason(e.target.value)
                                    }
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Duration (seconds)</label>

                                <input
                                    type="number"
                                    min="0"
                                    placeholder="e.g. 120"
                                    value={duration}
                                    onChange={(e) =>
                                        setDuration(e.target.value)
                                    }
                                    required
                                />
                            </div>

                            <button type="submit" disabled={saving}>
                                <AlertCircle size={17} />
                                {saving
                                    ? "Recording..."
                                    : "Record Distraction"}
                            </button>
                        </form>

                        {error && (
                            <p className="error-message">{error}</p>
                        )}

                        {message && (
                            <p className="success-message">{message}</p>
                        )}
                    </section>

                    <section className="subjects-list-section">
                        <h2>
                            Distraction History ({distractions.length})
                        </h2>

                        {distractions.length === 0 ? (
                            <p>No distractions recorded yet.</p>
                        ) : (
                            <div className="subjects-grid">
                                {distractions.map((item) => (
                                    <div
                                        className="subject-card"
                                        key={item._id}
                                    >
                                        <div className="history-card-header">
                                            <div className="subject-card-icon">
                                                <AlertCircle size={23} />
                                            </div>

                                            <button
                                                className="delete-button"
                                                onClick={() =>
                                                    handleDelete(item._id)
                                                }
                                            >
                                                <Trash2 size={16} />
                                                Delete
                                            </button>
                                        </div>

                                        <h3>{item.reason}</h3>

                                        <div className="history-details">
                                            <div>
                                                <Clock size={16} />
                                                <span>
                                                    {item.duration} seconds
                                                </span>
                                            </div>

                                            <div>
                                                <CalendarDays size={16} />
                                                <span>
                                                    {formatDate(item.occurredAt)}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </section>
                </main>
            </div>
        </div>
    );
};

export default Distractions;
