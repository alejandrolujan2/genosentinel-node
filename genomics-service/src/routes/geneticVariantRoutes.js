import { Router } from "express";
import { GeneticVariant } from "../models/GeneticVariant.js";

const router = Router();

router.post("/", async (req, res) => {
  try {
    const nuevo = await GeneticVariant.create(req.body);
    res.json(nuevo);
  } catch (error) {
    res.status(500).json({ error: "Error creando variante genética" });
  }
});

router.get("/", async (req, res) => {
  try {
    const variantes = await GeneticVariant.findAll();
    res.json(variantes);
  } catch (error) {
    res.status(500).json({ error: "Error obteniendo variantes" });
  }
});

export default router;
