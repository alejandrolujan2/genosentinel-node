// src/routes/clinicRoutes.js
import express from "express";
import {
  createClinic,
  getClinics,
  getClinicById,
  updateClinic,
  deleteClinic,
} from "../controllers/clinicController.js";

import { authMiddleware } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Todas requieren estar logueado
router.get("/", authMiddleware(), getClinics);
router.get("/:id", authMiddleware(), getClinicById);

// Solo admin puede crear, actualizar, desactivar
router.post("/", authMiddleware(["admin"]), createClinic);
router.put("/:id", authMiddleware(["admin"]), updateClinic);
router.delete("/:id", authMiddleware(["admin"]), deleteClinic);

export default router;
