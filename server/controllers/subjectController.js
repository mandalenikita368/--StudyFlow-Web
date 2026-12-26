
import Subject from "../models/Subject.js";

// CREATE SUBJECT
export const createSubject = async (req, res) => {
    try {
        const { name, description, color } = req.body;

        if (!name || !name.trim()) {
            return res.status(400).json({
                success: false,
                message: "Subject name is required"
            });
        }

        const subject = await Subject.create({
            name: name.trim(),
            description: description?.trim() || "",
            color: color || "#6366f1",
            user: req.user._id
        });

        return res.status(201).json({
            success: true,
            message: "Subject created successfully",
            subject
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to create subject",
            error: error.message
        });
    }
};


// GET ALL SUBJECTS
export const getSubjects = async (req, res) => {
    try {
        const subjects = await Subject.find({
            user: req.user._id
        }).sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: subjects.length,
            subjects
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to fetch subjects",
            error: error.message
        });
    }
};


// GET SINGLE SUBJECT
export const getSubjectById = async (req, res) => {
    try {
        const subject = await Subject.findOne({
            _id: req.params.id,
            user: req.user._id
        });

        if (!subject) {
            return res.status(404).json({
                success: false,
                message: "Subject not found"
            });
        }

        return res.status(200).json({
            success: true,
            subject
        });

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                success: false,
                message: "Invalid subject ID"
            });
        }

        return res.status(500).json({
            success: false,
            message: "Failed to fetch subject",
            error: error.message
        });
    }
};


// UPDATE SUBJECT
export const updateSubject = async (req, res) => {
    try {
        const { name, description, color } = req.body;

        const updates = {};

        if (name !== undefined) {
            if (!name.trim()) {
                return res.status(400).json({
                    success: false,
                    message: "Subject name cannot be empty"
                });
            }
            updates.name = name.trim();
        }

        if (description !== undefined) {
            updates.description = description.trim();
        }

        if (color !== undefined) {
            updates.color = color;
        }

        const subject = await Subject.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user._id
            },
            updates,
            {
                new: true,
                runValidators: true
            }
        );

        if (!subject) {
            return res.status(404).json({
                success: false,
                message: "Subject not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Subject updated successfully",
            subject
        });

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                success: false,
                message: "Invalid subject ID"
            });
        }

        return res.status(500).json({
            success: false,
            message: "Failed to update subject",
            error: error.message
        });
    }
};


// DELETE SUBJECT
export const deleteSubject = async (req, res) => {
    try {
        const subject = await Subject.findOneAndDelete({
            _id: req.params.id,
            user: req.user._id
        });

        if (!subject) {
            return res.status(404).json({
                success: false,
                message: "Subject not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Subject deleted successfully"
        });

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                success: false,
                message: "Invalid subject ID"
            });
        }

        return res.status(500).json({
            success: false,
            message: "Failed to delete subject",
            error: error.message
        });
    }
};
