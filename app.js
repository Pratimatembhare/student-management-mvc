import express from "express";

import cors from "cors";

import path from "path";

import { fileURLToPath } from "url";

import studentRoutes from "./routes/studentRoutes.js";

import pageRoutes from "./routes/pageRoutes.js";

import authRoutes from "./routes/authRoutes.js";

import errorMiddleware from "./middleware/errorMiddleware.js";

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// EJS Configuration
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Middleware
app.use(cors());





app.use(express.json());
app.use(express.urlencoded({ extended: true }));


// Static Files
app.use(express.static(path.join(__dirname, "public")));


// EJS Home Page
app.use("/", pageRoutes);
app.use("/auth", authRoutes);


// Student APIs
app.use("/api/students", studentRoutes);


// 404 Handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});


// Error Middleware
app.use(errorMiddleware);


export default app;
