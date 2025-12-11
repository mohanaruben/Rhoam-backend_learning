


import express from "express";
import dotenv from "dotenv";
import morgan from "morgan";
dotenv.config();

import servicesRoutes from "./src/routes/services.routes.js";

console.log("DEBUG: AUTH_SERVICE_URL =", process.env.AUTH_SERVICE_URL);

const app = express();
app.use(morgan("dev"))


// IMPORTANT: receive JSON as raw bytes (do NOT parse into an object here)
// app.use(express.raw({ type: "application/json", limit: "10mb" }));

// minimal logger
app.use((req, res, next) => {
  console.log("[Gateway] Incoming:", req.method, req.originalUrl, "content-length:", req.headers["content-length"]);
  next();
});

// mount router at /api/v1
app.use("/", servicesRoutes);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`API Gateway running on port ${PORT}`));
