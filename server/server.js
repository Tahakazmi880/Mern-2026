require("dotenv").config();

const express = require("express");
const cors = require("cors");
const path = require("path");
const fs = require("fs");
const cookieParser = require("cookie-parser");

const app = express();

const router = require("./router/auth-router");

const contactrouter = require("./router/contact-router");
const servicerouter = require("./router/service-router");
const orderrouter = require("./router/order-router");
const connectDb = require('./utils/db');
const errorMiddleware = require('./middlewares/error-middleware');

// Required Environment Variables Validation
const requiredEnvVars = ['PORT', 'mongodb_uri', 'JWT_SECRET_KEY'];
const missingEnvVars = requiredEnvVars.filter(varName => !process.env[varName]);

if (missingEnvVars.length > 0) {
    console.error(`\n[CRITICAL ERROR] Missing required environment variables: ${missingEnvVars.join(', ')}`);
    console.log("Please check your .env file.");
    process.exit(1);
}


// Create uploads directory if it doesn't exist
const uploadsDir = path.join(__dirname, 'uploads/profiles');
if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
}

// Middleware
app.use(cors({
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    methods: "GET, POST, PUT, DELETE, PATCH, HEAD",
    credentials: true,
}));
app.use(express.json()); // Parse JSON bodies
app.use(cookieParser()); // Parse cookies from requests

app.use('/uploads', express.static(path.join(__dirname, 'uploads'))); // Serve uploaded files


// VIP Level Logging & Security Mockup
app.use((req, res, next) => {
    const start = Date.now();
    res.on('finish', () => {
        const duration = Date.now() - start;
        console.log(`[${new Date().toISOString()}] ${req.method} ${req.path} - ${res.statusCode} (${duration}ms)`);
    });
    next();
});

// Routes
app.use("/api/auth", router);
app.use("/api/form", contactrouter);
app.use("/api/data", servicerouter);
app.use("/api/order", orderrouter);

// Error handling middleware (must be last)
app.use(errorMiddleware);



const PORT = process.env.PORT;

connectDb().then(() => {
    app.listen(PORT, () => {
        console.log(`\nServer is listening on PORT: ${PORT}`);
        console.log(`\nhttp://localhost:${PORT}/api/`);
    });
});