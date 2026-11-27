
const express = require("express");
const mongoose = require("mongoose");
const Consultation = require("../models/Consultation");
const adminAuth = require("../middleware/adminAuth");

const router = express.Router();

// Validate and clean consultation information
function validateConsultation(data) {
    const allowedTreatments = [
        "Dental Care",
        "Hair Transplant",
        "Eye Care",
        "Other Procedures"
    ];

    const allowedCountries = [
        "United States",
        "Egypt",
        "Turkey",
        "Not Sure"
    ];

    const name = typeof data.name === "string" ? data.name.trim() : "";
    const email = typeof data.email === "string"
        ? data.email.trim().toLowerCase()
        : "";
    const treatment = typeof data.treatment === "string"
        ? data.treatment.trim()
        : "";
    const country = typeof data.country === "string"
        ? data.country.trim()
        : "";
    const message = typeof data.message === "string"
        ? data.message.trim()
        : "";

    if (name.length < 2 || name.length > 80) {
        return { error: "Name must be between 2 and 80 characters." };
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 120) {
        return { error: "Please enter a valid email address." };
    }

    if (!allowedTreatments.includes(treatment)) {
        return { error: "Please select a valid treatment." };
    }

    if (!allowedCountries.includes(country)) {
        return { error: "Please select a valid destination." };
    }

    if (message.length > 1000) {
        return { error: "Your message cannot exceed 1000 characters." };
    }

    return {
        data: { name, email, treatment, country, message }
    };
}

// CREATE - Submit a consultation request (public)
router.post("/", async (req, res) => {
    try {
        const validation = validateConsultation(req.body || {});

        if (validation.error) {
            return res.status(400).json({
                message: validation.error
            });
        }

        const consultation = await Consultation.create(validation.data);

        res.status(201).json({
            message: "Consultation request submitted successfully.",
            consultation
        });

    } catch (error) {
        console.error("Create consultation error:", error);

        res.status(500).json({
            message: "Unable to submit your request."
        });
    }
});

// READ - Get all consultation requests (admin only)
router.get("/", adminAuth, async (req, res) => {
    try {
        const consultations = await Consultation.find()
            .sort({ createdAt: -1 })
            .lean();

        res.json(consultations);

    } catch (error) {
        console.error("Read consultations error:", error);

        res.status(500).json({
            message: "Unable to retrieve consultation requests."
        });
    }
});

// READ - Get one consultation request (admin only)
router.get("/:id", adminAuth, async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: "Invalid consultation ID."
            });
        }

        const consultation = await Consultation.findById(req.params.id).lean();

        if (!consultation) {
            return res.status(404).json({
                message: "Consultation request not found."
            });
        }

        res.json(consultation);

    } catch (error) {
        console.error("Read consultation error:", error);

        res.status(500).json({
            message: "Unable to retrieve the request."
        });
    }
});

// UPDATE - Change consultation status (admin only)
router.put("/:id", adminAuth, async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: "Invalid consultation ID."
            });
        }

        const allowedStatuses = ["New", "Contacted", "Completed"];

        const status = typeof req.body.status === "string"
            ? req.body.status.trim()
            : "";

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                message: "Please provide a valid status."
            });
        }

        const consultation = await Consultation.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true, runValidators: true }
        );

        if (!consultation) {
            return res.status(404).json({
                message: "Consultation request not found."
            });
        }

        res.json({
            message: "Consultation status updated.",
            consultation
        });

    } catch (error) {
        console.error("Update consultation error:", error);

        res.status(500).json({
            message: "Unable to update the request."
        });
    }
});

// DELETE - Remove a consultation request (admin only)
router.delete("/:id", adminAuth, async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: "Invalid consultation ID."
            });
        }

        const consultation = await Consultation.findByIdAndDelete(req.params.id);

        if (!consultation) {
            return res.status(404).json({
                message: "Consultation request not found."
            });
        }

        res.json({
            message: "Consultation request deleted successfully."
        });

    } catch (error) {
        console.error("Delete consultation error:", error);

        res.status(500).json({
            message: "Unable to delete the request."
        });
    }
});

module.exports = router;
