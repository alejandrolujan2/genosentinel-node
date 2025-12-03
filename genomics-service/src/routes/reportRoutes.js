// genomics-service/src/routes/reportRoutes.js
import express from "express";
import { PatientVariantReport } from "../models/PatientVariantReport.js";

const router = express.Router();

// GET /api/reports
router.get("/", async (req, res) => {
  try {
    const reports = await PatientVariantReport.findAll();
    res.json(reports);
  } catch (error) {
    console.error("Error al obtener reports:", error);
    res.status(500).json({ message: "Error al obtener reports" });
  }
});

// POST /api/reports
router.post("/", async (req, res) => {
  try {
    const newReport = await PatientVariantReport.create(req.body);
    res.status(201).json(newReport);
  } catch (error) {
    console.error("Error al crear report:", error);
    res.status(500).json({ message: "Error al crear report" });
  }
});

export default router;
