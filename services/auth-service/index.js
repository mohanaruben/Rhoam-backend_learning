// import express from "express";
// import dotenv from "dotenv";
// dotenv.config();

// import { connectDB, sequelize } from "./src/config/db.js";
// import authRoutes from "./src/routes/auth.routes.js";

// const app = express();
// app.use(express.json());

// // Connect to Database
// connectDB();

// // Sync all models with database
// sequelize.sync({ alter: true }).then(() => {
//   console.log("Database synced!");
// });

// // Load Routes
// app.use("/api/v1/auth", authRoutes);

// const PORT = process.env.PORT || 4001;
// app.listen(PORT, () => console.log(`Auth Service running on port ${PORT}`));


// import express from "express";
// import dotenv from "dotenv";
// dotenv.config();

// import authRoutes from "./src/routes/auth.routes.js";
// import { connectDB, sequelize } from "./src/config/db.js";

// const app = express();

// // parse JSON normally at the target
// app.use(express.json({ limit: "10mb" }));

// // log incoming + watch for abort/close
// app.use((req, res, next) => {
//   console.log("[Auth] Incoming:", req.method, req.originalUrl);
//   console.log("[Auth] headers content-length:", req.headers["content-length"]);

//   req.on("aborted", () => {
//     console.warn("[Auth] EVENT: request aborted by client");
//   });
//   req.on("close", () => {
//     console.warn("[Auth] EVENT: request close");
//   });

//   next();
// });

// connectDB();
// sequelize.sync({ alter: true }).then(() => console.log("Database synced!"));

// app.use("/api/v1/auth", authRoutes);

// const PORT = process.env.PORT || 4001;
// app.listen(PORT, () => console.log(`Auth Service running on port ${PORT}`));


import express from "express";
import dotenv from "dotenv";
import morgan from "morgan";
dotenv.config();

import authRoutes from "./src/routes/auth.routes.js";
import { connectDB, sequelize } from "./src/config/db.js";

const app = express();
app.use(express.json());
app.use(morgan("dev"))

// parse JSON at the target
// app.use(express.json({ limit: "10mb" }));

app.use("/api/v1/auth", authRoutes);


// connect db if you want
connectDB();
sequelize.sync({ alter: true }).then(() => console.log("Database synced!"));


const PORT = process.env.PORT || 4001;
app.listen(PORT, () => console.log(`Auth Service running on port ${PORT}`));
