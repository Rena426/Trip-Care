
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

// Security headers
app.use(helmet());

// Allow requests from the local TripCare website
app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:3000"
}));

// Read JSON data
app.use(express.json({ limit: "10kb" }));

// Limit repeated requests
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    message: {
        message: "Too many requests. Please try again later."
    }
});

app.use(limiter);

// Serve frontend files
app.use(express.static("public"));

// Test API route
app.get("/api/test", (req, res) => {
    res.json({
        message: "Welcome to TripCare API!",
        status: "Server is running"
    });
});

// Consultation API routes
const consultationRoutes = require("./routes/consultations");
app.use("/api/consultations", consultationRoutes);

// Connect to MongoDB and start server
async function startServer() {
    try {
        if (!process.env.MONGODB_URI) {
            console.error("MongoDB connection string is missing. Check your .env file.");
            process.exit(1);
        }

        await mongoose.connect(process.env.MONGODB_URI);

        console.log("Connected to MongoDB successfully!");

        // Listen on the network interface required by Render
        app.listen(PORT, "0.0.0.0", () => {
            console.log(`TripCare server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Unable to connect to MongoDB:", error.message);
        process.exit(1);
    }
}

startServer();
