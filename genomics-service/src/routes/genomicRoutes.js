import { Router } from "express";
import { GenomicTest } from "../models/GenomicTest.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";

const router = Router();

// Crear análisis genómico (cliente o admin)
router.post("/", authMiddleware(["cliente", "admin"]), async (req, res) => {
  try {
    const { nombre_muestra, tipo_test } = req.body;

    const nuevo = await GenomicTest.create({
      userId: req.user.id,
      nombre_muestra,
      tipo_test,
    });

    res.json({ message: "Test genómico registrado", data: nuevo });
  } catch (err) {
    res.status(500).json({ error: "Error creando test genómico" });
  }
});

// Obtener MIS análisis (solo cliente)
router.get("/mis-tests", authMiddleware(["cliente"]), async (req, res) => {
  try {
    const tests = await GenomicTest.findAll({
      where: { userId: req.user.id },
    });

    res.json(tests);
  } catch (err) {
    res.status(500).json({ error: "Error obteniendo tests" });
  }
});

// Obtener TODOS los análisis (solo admin)
router.get("/all", authMiddleware(["admin"]), async (req, res) => {
  try {
    const tests = await GenomicTest.findAll();
    res.json(tests);
  } catch (err) {
    res.status(500).json({ error: "Error obteniendo todos los tests" });
  }
});

// Actualizar estado del análisis (solo admin)
router.put("/:id/estado", authMiddleware(["admin"]), async (req, res) => {
  try {
    const { estado } = req.body;

    const test = await GenomicTest.findByPk(req.params.id);
    if (!test) return res.status(404).json({ error: "Test no encontrado" });

    test.estado = estado;
    await test.save();

    res.json({ message: "Estado actualizado", test });
  } catch (err) {
    res.status(500).json({ error: "Error actualizando estado" });
  }
});

export default router;
