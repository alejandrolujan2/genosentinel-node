// src/controllers/reportController.js
import { PatientVariantReport } from "../models/PatientVariantReport.js";
import { Variant } from "../models/Variant.js";

export const getReports = async (req, res) => {
  try {
    const reports = await PatientVariantReport.findAll({
      include: [Variant],
    });
    res.json(reports);
  } catch (error) {
    console.error("Error al obtener reportes:", error);
    res.status(500).json({ msg: "Error al obtener reportes" });
  }
};

export const createReport = async (req, res) => {
  try {
    const { patientId, variantId, conclusion } = req.body;

    const variant = await Variant.findByPk(variantId);
    if (!variant)
      return res.status(404).json({ msg: "Variante asociada no encontrada" });

    // aquí podríamos validar patientId contra clinic-service más adelante
    const nuevo = await PatientVariantReport.create({
      patientId,
      variantId,
      conclusion,
    });

    res
      .status(201)
      .json({ msg: "Reporte creado correctamente", report: nuevo });
  } catch (error) {
    console.error("Error al crear reporte:", error);
    res.status(500).json({ msg: "Error al crear reporte" });
  }
};
