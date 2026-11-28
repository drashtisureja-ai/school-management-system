const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Routes = require("./routes/route.js");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const FRONTEND_URL = process.env.FRONTEND_URL ? process.env.FRONTEND_URL.replace(/\/$/, "") : null;

app.use(cors({
    origin: (origin, callback) => {
        // Allow server-to-server requests and local development.
        if (!origin) return callback(null, true);
        const allowedOrigins = [
            FRONTEND_URL,
            "http://localhost:3000",
            "http://127.0.0.1:3000"
        ].filter(Boolean);
        if (allowedOrigins.includes(origin) || origin.endsWith(".vercel.app") || origin.includes("vercel.app")) {
            return callback(null, true);
        }
        return callback(new Error("Origin is not allowed by CORS"));
    },
    credentials: true
}));
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

app.get("/", (req, res) => {
    res.status(200).json({ status: "ok", message: "School Management API is running" });
});
app.get("/health", (req, res) => {
    const database = mongoose.connection.readyState === 1 ? "connected" : "disconnected";
    res.status(database === "connected" ? 200 : 503).json({ status: "ok", database });
});

app.use("/", Routes);

app.use((req, res) => {
    res.status(404).json({ message: `Route ${req.method} ${req.originalUrl} not found` });
});

app.use((err, req, res, next) => {
    console.error("API error:", err);
    if (err.message === "Origin is not allowed by CORS") {
        return res.status(403).json({ message: "Request origin is not allowed" });
    }
    res.status(500).json({ message: "Internal server error" });
});

async function startServer() {
    if (!process.env.MONGO_URL) {
        console.error("Missing required environment variable: MONGO_URL");
        process.exit(1);
    }
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log("Connected to MongoDB");
        app.listen(PORT, "0.0.0.0", () => {
            console.log(`Server started on port ${PORT}`);
        });
    } catch (error) {
        console.error("MongoDB connection failed:", error.message);
        process.exit(1);
    }
}

startServer();
