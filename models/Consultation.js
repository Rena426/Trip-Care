
const mongoose = require("mongoose");

const consultationSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
            minlength: 2,
            maxlength: 80
        },

        email: {
            type: String,
            required: true,
            trim: true,
            lowercase: true,
            maxlength: 120,
            match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        },

        treatment: {
            type: String,
            required: true,
            enum: [
                "Dental Care",
                "Hair Transplant",
                "Eye Care",
                "Other Procedures"
            ]
        },

        country: {
            type: String,
            required: true,
            enum: [
                "United States",
                "Egypt",
                "Turkey",
                "Not Sure"
            ]
        },

        message: {
            type: String,
            trim: true,
            maxlength: 1000,
            default: ""
        },

        status: {
            type: String,
            enum: ["New", "Contacted", "Completed"],
            default: "New"
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Consultation", consultationSchema);
