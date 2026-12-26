
import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, BookOpen } from "lucide-react";

import api from "../services/api";
import Sidebar from "../components/Sidebar";

const Subjects = () => {
    const [subjects, setSubjects] = useState([]);
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [color, setColor] = useState("#6366f1");
    const [editingId, setEditingId] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [saving, setSaving] = useState(false);

    const fetchSubjects = async () => {
        try {
            const response = await api.get("/subjects");
            setSubjects(response.data.subjects);
        } catch (err) {
            setError("Unable to load subjects.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSubjects();
    }, []);

    const resetForm = () => {
        setName("");
        setDescription("");
        setColor("#6366f1");
        setEditingId(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSaving(true);

        try {
            const subjectData = { name, description, color };

            if (editingId) {
                await api.put(`/subjects/${editingId}`, subjectData);
            } else {
                await api.post("/subjects", subjectData);
            }

            resetForm();
            await fetchSubjects();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to save subject."
            );
        } finally {
            setSaving(false);
        }
    };

    const handleEdit = (subject) => {
        setEditingId(subject._id);
        setName(subject.name);
        setDescription(subject.description || "");
        setColor(subject.color || "#6366f1");

        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this subject?")) {
            return;
        }

        try {
            await api.delete(`/subjects/${id}`);
            setSubjects((prev) =>
                prev.filter((subject) => subject._id !== id)
            );

            if (editingId === id) {
                resetForm();
            }
        } catch (err) {
            setError("Unable to delete subject.");
        }
    };

    return (
        <div className="app-layout">
            <Sidebar />

            <div className="main-content">
                <header className="dashboard-header">
                    <div>
                        <h1>My Subjects</h1>
                        <p>Organize your learning journey.</p>
                    </div>
                </header>

                <main className="dashboard-content">
                    <section className="subject-form-card">
                        <h2>
                            {editingId ? "Edit Subject" : "Add New Subject"}
                        </h2>

                        {error && (
                            <p className="error-message">{error}</p>
                        )}

                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label>Subject Name</label>
                                <input
                                    type="text"
                                    placeholder="e.g. Java Programming"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Description</label>
                                <input
                                    type="text"
                                    placeholder="Enter subject description"
                                    value={description}
                                    onChange={(e) =>
                                        setDescription(e.target.value)
                                    }
                                />
                            </div>

                            <div className="form-group">
                                <label>Subject Color</label>
                                <input
                                    type="color"
                                    value={color}
                                    onChange={(e) => setColor(e.target.value)}
                                />
                            </div>

                            <button type="submit" disabled={saving}>
                                <Plus size={17} />
                                {saving
                                    ? "Saving..."
                                    : editingId
                                    ? "Update Subject"
                                    : "Add Subject"}
                            </button>

                            {editingId && (
                                <button
                                    type="button"
                                    className="cancel-button"
                                    onClick={resetForm}
                                >
                                    Cancel Edit
                                </button>
                            )}
                        </form>
                    </section>

                    <section className="subjects-list-section">
                        <h2>Your Subjects ({subjects.length})</h2>

                        {loading ? (
                            <p>Loading subjects...</p>
                        ) : subjects.length === 0 ? (
                            <p>No subjects added yet. Create your first one!</p>
                        ) : (
                            <div className="subjects-grid">
                                {subjects.map((subject) => (
                                    <div
                                        className="subject-card"
                                        key={subject._id}
                                        style={{
                                            borderTop: `4px solid ${subject.color || "#6366f1"}`
                                        }}
                                    >
                                        <div className="subject-card-icon">
                                            <BookOpen size={23} />
                                        </div>

                                        <h3>{subject.name}</h3>

                                        <p>
                                            {subject.description ||
                                                "No description provided."}
                                        </p>

                                        <div className="subject-actions">
                                            <button
                                                onClick={() =>
                                                    handleEdit(subject)
                                                }
                                            >
                                                <Pencil size={16} />
                                                Edit
                                            </button>

                                            <button
                                                className="delete-button"
                                                onClick={() =>
                                                    handleDelete(subject._id)
                                                }
                                            >
                                                <Trash2 size={16} />
                                                Delete
                                            </button>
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

export default Subjects;
