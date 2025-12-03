// src/routes/variantRoutes.js
import express from "express";
import {
  getVariants,
  createVariant,
  updateVariant,
  deleteVariant,
} from "../controllers/variantController.js";

const router = express.Router();

router.get("/", getVariants);
router.post("/", createVariant);
router.put("/:id", updateVariant);
router.delete("/:id", deleteVariant);

export default router;
