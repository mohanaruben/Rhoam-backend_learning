

import dotenv from "dotenv";
dotenv.config();

// Load service URLs from .env
export const SERVICES = {
  AUTH: process.env.AUTH_SERVICE_URL || "http://localhost:4001",
  NOTIFY: process.env.NOTIFICATION_SERVICE_URL || "http://localhost:4002"
};

// DEBUG LOGS — confirm values during startup
console.log("DEBUG: SERVICES.AUTH =", SERVICES.AUTH);
// console.log("DEBUG: SERVICES.NOTIFY =", SERVICES.NOTIFY);
