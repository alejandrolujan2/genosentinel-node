// src/controllers/geneController.js
import { Gene } from "../models/Gene.js";

export const getGenes = async (req, res) => {
  try {
    const genes = await Gene.findAll();
    res.json(genes);
  } catch (error) {
    console.error("Error al obtener genes:", error);
    res.status(500).json({ msg: "Error al obtener genes" });
  }
};

export const createGene = async (req, res) => {
  try {
    const { nombre, simbolo, descripcion } = req.body;
    const nuevo = await Gene.create({ nombre, simbolo, descripcion });
    res.status(201).json({ msg: "Gen creado correctamente", gene: nuevo });
  } catch (error) {
    console.error("Error al crear gen:", error);
    res.status(500).json({ msg: "Error al crear gen" });
  }
};

export const updateGene = async (req, res) => {
  try {
    const { id } = req.params;
    const gene = await Gene.findByPk(id);
    if (!gene) return res.status(404).json({ msg: "Gen no encontrado" });

    await gene.update(req.body);
    res.json({ msg: "Gen actualizado", gene });
  } catch (error) {
    console.error("Error al actualizar gen:", error);
    res.status(500).json({ msg: "Error al actualizar gen" });
  }
};

export const deleteGene = async (req, res) => {
  try {
    const { id } = req.params;
    const gene = await Gene.findByPk(id);
    if (!gene) return res.status(404).json({ msg: "Gen no encontrado" });

    await gene.destroy();
    res.json({ msg: "Gen eliminado correctamente" });
  } catch (error) {
    console.error("Error al eliminar gen:", error);
    res.status(500).json({ msg: "Error al eliminar gen" });
  }
};
