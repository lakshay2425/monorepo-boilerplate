import express from "express";
const app = express();

// import router from "./routes/route.js";
// import { connectToDatabase } from "./config/mongoose.js"
// import { initializeMinio } from "./config/minio.js";

import type { Request, Response, NextFunction } from 'express';
import cors from "cors";

// Type for Express error handler
type ExpressError = Error & { statusCode?: number };


// import { config } from "./config/config.js";
import cookieParser from "cookie-parser";

app.use(cors({
    origin: ["http://localhost:5173"],
    credentials: true,
    methods: ['GET', 'POST', 'DELETE', "PATCH"],
    allowedHeaders: ['Content-Type', 'Authorization', 'withCredentials', 'X-Requested-With', 'Accept'],
}));

app.use(cookieParser());
app.use(express.json());



// connectToDatabase();
// app.use("/api", router);
app.get("/health", (req, res) => {
    return res.status(200).json({
        message: "Welcome to the Server"
    });
})

const globalErrorHandler = (err: ExpressError, _req: Request, res: Response, _next: NextFunction) => {
    const statusCode = err.statusCode || 500;
    res.status(statusCode).json({
        // errStack: config.get("NODE_ENVIRONMENT") === 'development' ? err.stack : "",
        message: err.message || 'Internal Server Error'
    });
}

app.use(globalErrorHandler);

export default app;
