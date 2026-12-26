
import { useEffect, useState } from "react";
import { Clock, CalendarDays, BookOpen, CheckCircle, PauseCircle, PlayCircle } from "lucide-react";
import api from "../services/api";
import Sidebar from "../components/Sidebar";

const SessionHistory = () => {
    const [sessions, setSessions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchSessions = async () => {
            try {
                const response = await api.get("/sessions");
                setSessions(response.data.sessions);
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Unable to load session history."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchSessions();
    }, []);

    const formatDuration = (seconds = 0) => {
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        const remainingSeconds = seconds % 60;

        if (hours > 0) {
            return `${hours}h ${minutes}m`;
        }

        if (minutes > 0) {
            return `${minutes}m ${remainingSeconds}s`;
        }

        return `${remainingSeconds}s`;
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

    const getStatusIcon = (status) => {
        if (status === "completed") {
            return <CheckCircle size={17} />;
        }

        if (status === "paused") {
            return <PauseCircle size={17} />;
        }

        return <PlayCircle size={17} />;
    };

    if (loading) {
        return (
            <div className="dashboard-loading">
                Loading session history...
            </div>
        );
    }

    return (
        <div className="app-layout">
            <Sidebar />

            <div className="main-content">
                <header className="dashboard-header">
                    <div>
                        <h1>Session History</h1>
                        <p>Track your previous study sessions.</p>
                    </div>
                </header>

                <main className="dashboard-content">
                    <section className="subjects-list-section">
                        <h2>
                            Your Study Sessions ({sessions.length})
                        </h2>

                        {error && (
                            <p className="error-message">{error}</p>
                        )}

                        {!error && sessions.length === 0 ? (
                            <div className="subject-form-card">
                                <Clock size={35} />
                                <h3>No study sessions yet</h3>
                                <p>
                                    Start your first study session to see
                                    your history here.
                                </p>
                            </div>
                        ) : (
                            <div className="subjects-grid">
                                {sessions.map((session) => (
                                    <div
                                        className="subject-card history-card"
                                        key={session._id}
                                    >
                                        <div className="history-card-header">
                                            <div className="subject-card-icon">
                                                <BookOpen size={23} />
                                            </div>

                                            <span
                                                className={`session-status ${session.status}`}
                                            >
                                                {getStatusIcon(session.status)}
                                                {session.status}
                                            </span>
                                        </div>

                                        <h3>{session.title}</h3>

                                        <p>
                                            Subject:{" "}
                                            {session.subject?.name ||
                                                "Unknown Subject"}
                                        </p>

                                        <div className="history-details">
                                            <div>
                                                <Clock size={16} />
                                                <span>
                                                    {formatDuration(
                                                        session.duration
                                                    )}
                                                </span>
                                            </div>

                                            <div>
                                                <CalendarDays size={16} />
                                                <span>
                                                    {formatDate(
                                                        session.startTime
                                                    )}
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

export default SessionHistory;
