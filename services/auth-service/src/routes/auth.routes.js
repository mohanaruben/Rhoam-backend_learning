import { Router } from "express";
import { register } from "../controllers/AuthController.js"

const router = Router();



// Register user
router.post("/register", register);

export default router;

