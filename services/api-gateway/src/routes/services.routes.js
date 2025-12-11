import { Router } from "express";
import { createProxyMiddleware } from "http-proxy-middleware";
import { SERVICES } from "../config/services.js";

const router = Router();



router.use(
  "/api/v1/auth",
  createProxyMiddleware({
    target: SERVICES.AUTH,          // e.g. "http://localhost:4001"
    changeOrigin: true,
    logLevel: "debug",
    // pathRewrite: { "^/auth": "/api/v1/auth" },
  })
);

export default router;
