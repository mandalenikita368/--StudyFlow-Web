
import { useEffect, useState } from "react";
import { Play, Pause, Square, Clock } from "lucide-react";
import api from "../services/api";
import Sidebar from "../components/Sidebar";

const StudyTimer = () => {
    const [subjects, setSubjects] = useState([]);
    const [selectedSubject, setSelectedSubject] = useState("");
    const [title, setTitle] = useState("");
    const [session, setSession] = useState(null);
    const [elapsed, setElapsed] = useState(0);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [subjectResponse, sessionResponse] = await Promise.all([
                    api.get("/subjects"),
                    api.get("/sessions")
                ]);

                setSubjects(subjectResponse.data.subjects);

                const existingSession = sessionResponse.data.sessions.find(
                    (item) => item.status === "active" || item.status === "paused"
                );

                if (existingSession) {
                    setSession(existingSession);
                    setElapsed(
                        existingSession.duration +
                        (existingSession.status === "active"
                            ? Math.floor(
                                (Date.now() - new Date(existingSession.currentSegmentStart).getTime()) / 1000
                            )
                            : 0)
                    );
                }
            } catch (err) {
                setError(err.response?.data?.message || "Unable to load study timer.");
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    useEffect(() => {
        if (!session || session.status !== "active") return;

        const interval = setInterval(() => {
            setElapsed(
                session.duration +
                Math.floor(
                    (Date.now() - new Date(session.currentSegmentStart).getTime()) / 1000
                )
            );
        }, 1000);

        return () => clearInterval(interval);
    }, [session]);

    const formatTime = (seconds) => {
        const hrs = Math.floor(seconds / 3600);
        const mins = Math.floor((seconds % 3600) / 60);
        const secs = seconds % 60;

        return [hrs, mins, secs]
            .map((value) => String(value).padStart(2, "0"))
            .join(":");
    };

    const handleStart = async () => {
        if (!selectedSubject || !title.trim()) {
            setError("Please select a subject and enter a session title.");
            return;
        }

        setError("");
        setMessage("");
        setSaving(true);

        try {
            const response = await api.post("/sessions", {
                subjectId: selectedSubject,
                title: title.trim()
            });

            setSession(response.data.session);
            setElapsed(response.data.session.duration || 0);
            setMessage("Study session started!");
        } catch (err) {
            setError(err.response?.data?.message || "Unable to start session.");
        } finally {
            setSaving(false);
        }
    };

    const handlePause = async () => {
        try {
            const response = await api.patch(`/sessions/${session._id}/pause`);
            setSession(response.data.session);
            setElapsed(response.data.session.duration);
            setMessage("Study session paused.");
        } catch (err) {
            setError(err.response?.data?.message || "Unable to pause session.");
        }
    };

    const handleResume = async () => {
        try {
            const response = await api.patch(`/sessions/${session._id}/resume`);
            setSession(response.data.session);
            setMessage("Study session resumed!");
        } catch (err) {
            setError(err.response?.data?.message || "Unable to resume session.");
        }
    };

    const handleComplete = async () => {
        if (!window.confirm("Are you sure you want to complete this session?")) return;

        try {
            const response = await api.patch(`/sessions/${session._id}/complete`);
            setElapsed(response.data.session.duration);
            setSession(null);
            setMessage("Session completed successfully!");
        } catch (err) {
            setError(err.response?.data?.message || "Unable to complete session.");
        }
    };

    if (loading) {
        return <div className="dashboard-loading">Loading study timer...</div>;
    }

    return (
        <div className="app-layout">
            <Sidebar />

            <div className="main-content">
                <header className="dashboard-header">
                    <div>
                        <h1>Study Timer</h1>
                        <p>Stay focused and make every minute count.</p>
                    </div>
                </header>

                <main className="dashboard-content">
                    <section className="subject-form-card timer-card">
                        <div className="timer-icon">
                            <Clock size={32} />
                        </div>

                        <h2>
                            {session ? session.title : "Ready to Focus?"}
                        </h2>

                        <p>
                            {session
                                ? session.status === "active"
                                    ? "Your study session is running."
                                    : "Your study session is paused."
                                : "Start a new study session."}
                        </p>

                        <div className="timer-display">
                            {formatTime(elapsed)}
                        </div>

                        {!session ? (
                            <>
                                <div className="form-group">
                                    <label>Choose Subject</label>
                                    <select
                                        value={selectedSubject}
                                        onChange={(e) => setSelectedSubject(e.target.value)}
                                    >
                                        <option value="">Select a subject</option>
                                        {subjects.map((subject) => (
                                            <option key={subject._id} value={subject._id}>
                                                {subject.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label>Session Title</label>
                                    <input
                                        type="text"
                                        placeholder="e.g. Java Practice"
                                        value={title}
                                        onChange={(e) => setTitle(e.target.value)}
                                    />
                                </div>

                                <button onClick={handleStart} disabled={saving || subjects.length === 0}>
                                    <Play size={17} />
                                    {saving ? "Starting..." : "Start Studying"}
                                </button>

                                {subjects.length === 0 && (
                                    <p>Please add a subject before starting.</p>
                                )}
                            </>
                        ) : (
                            <div className="timer-actions">
                                {session.status === "active" ? (
                                    <button onClick={handlePause}>
                                        <Pause size={17} /> Pause
                                    </button>
                                ) : (
                                    <button onClick={handleResume}>
                                        <Play size={17} /> Resume
                                    </button>
                                )}

                                <button className="cancel-button" onClick={handleComplete}>
                                    <Square size={17} /> Complete Session
                                </button>
                            </div>
                        )}

                        {error && <p className="error-message">{error}</p>}
                        {message && <p className="success-message">{message}</p>}
                    </section>
                </main>
            </div>
        </div>
    );
};

export default StudyTimer;
