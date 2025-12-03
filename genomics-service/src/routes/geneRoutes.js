// src/routes/geneRoutes.js
import express from "express";
import {
  getGenes,
  createGene,
  updateGene,
  deleteGene,
} from "../controllers/geneController.js";

const router = express.Router();

router.get("/", getGenes);
router.post("/", createGene);
router.put("/:id", updateGene);
router.delete("/:id", deleteGene);

export default router;
