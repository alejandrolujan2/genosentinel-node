// src/routes/authRoutes.js
import express from "express";
import {
  register,
  login,
  verifyEmail,
  verifyCode,
} from "../controllers/authController.js";

import {
  getProfile,
  getAllUsers,
} from "../controllers/userController.js";

import { authMiddleware } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Rutas públicas
router.post("/register", register);
router.post("/login", login);
router.post("/verify-email", verifyEmail);
router.post("/verify-code", verifyCode);

// Rutas protegidas con JWT
router.get("/me", authMiddleware(), getProfile);              // cualquier usuario logueado
router.get("/users", authMiddleware(["admin"]), getAllUsers); // solo admin

export default router;
