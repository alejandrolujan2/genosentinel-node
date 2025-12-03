// src/controllers/variantController.js
import { Variant } from "../models/Variant.js";
import { Gene } from "../models/Gene.js";

export const getVariants = async (req, res) => {
  try {
    const variants = await Variant.findAll({ include: [Gene] });
    res.json(variants);
  } catch (error) {
    console.error("Error al obtener variantes:", error);
    res.status(500).json({ msg: "Error al obtener variantes" });
  }
};

export const createVariant = async (req, res) => {
  try {
    const { geneId, tipo, cambio, impacto } = req.body;

    const gene = await Gene.findByPk(geneId);
    if (!gene) return res.status(404).json({ msg: "Gen no encontrado" });

    const nueva = await Variant.create({ geneId, tipo, cambio, impacto });
    res.status(201).json({ msg: "Variante creada correctamente", variant: nueva });
  } catch (error) {
    console.error("Error al crear variante:", error);
    res.status(500).json({ msg: "Error al crear variante" });
  }
};

export const updateVariant = async (req, res) => {
  try {
    const { id } = req.params;
    const variant = await Variant.findByPk(id);
    if (!variant) return res.status(404).json({ msg: "Variante no encontrada" });

    await variant.update(req.body);
    res.json({ msg: "Variante actualizada", variant });
  } catch (error) {
    console.error("Error al actualizar variante:", error);
    res.status(500).json({ msg: "Error al actualizar variante" });
  }
};

export const deleteVariant = async (req, res) => {
  try {
    const { id } = req.params;
    const variant = await Variant.findByPk(id);
    if (!variant) return res.status(404).json({ msg: "Variante no encontrada" });

    await variant.destroy();
    res.json({ msg: "Variante eliminada correctamente" });
  } catch (error) {
    console.error("Error al eliminar variante:", error);
    res.status(500).json({ msg: "Error al eliminar variante" });
  }
};
