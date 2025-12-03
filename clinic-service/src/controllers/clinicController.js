// src/controllers/clinicController.js
import { Clinic } from "../models/Clinic.js";

/**
 * Crear clínica (solo admin)
 */
export const createClinic = async (req, res) => {
  try {
    const { nombre, direccion, ciudad, telefono } = req.body;

    if (!nombre || !direccion || !ciudad) {
      return res.status(400).json({ msg: "nombre, direccion y ciudad son obligatorios" });
    }

    const clinic = await Clinic.create({
      nombre,
      direccion,
      ciudad,
      telefono,
    });

    return res.status(201).json(clinic);
  } catch (error) {
    console.error(" Error en createClinic:", error);
    return res.status(500).json({ msg: "Error al crear la clínica" });
  }
};

/**
 * Listar todas las clínicas (cualquier usuario logueado)
 */
export const getClinics = async (req, res) => {
  try {
    const clinics = await Clinic.findAll();
    return res.json(clinics);
  } catch (error) {
    console.error(" Error en getClinics:", error);
    return res.status(500).json({ msg: "Error al obtener las clínicas" });
  }
};

/**
 * Obtener una clínica por id
 */
export const getClinicById = async (req, res) => {
  try {
    const { id } = req.params;
    const clinic = await Clinic.findByPk(id);

    if (!clinic) {
      return res.status(404).json({ msg: "Clínica no encontrada" });
    }

    return res.json(clinic);
  } catch (error) {
    console.error(" Error en getClinicById:", error);
    return res.status(500).json({ msg: "Error al obtener la clínica" });
  }
};

/**
 * Actualizar clínica (solo admin)
 */
export const updateClinic = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, direccion, ciudad, telefono, estado } = req.body;

    const clinic = await Clinic.findByPk(id);
    if (!clinic) {
      return res.status(404).json({ msg: "Clínica no encontrada" });
    }

    clinic.nombre = nombre ?? clinic.nombre;
    clinic.direccion = direccion ?? clinic.direccion;
    clinic.ciudad = ciudad ?? clinic.ciudad;
    clinic.telefono = telefono ?? clinic.telefono;
    clinic.estado = estado ?? clinic.estado;

    await clinic.save();

    return res.json(clinic);
  } catch (error) {
    console.error(" Error en updateClinic:", error);
    return res.status(500).json({ msg: "Error al actualizar la clínica" });
  }
};

/**
 * Borrado lógico (solo admin): pasa a estado "inactiva"
 */
export const deleteClinic = async (req, res) => {
  try {
    const { id } = req.params;

    const clinic = await Clinic.findByPk(id);
    if (!clinic) {
      return res.status(404).json({ msg: "Clínica no encontrada" });
    }

    clinic.estado = "inactiva";
    await clinic.save();

    return res.json({ msg: "Clínica desactivada correctamente" });
  } catch (error) {
    console.error(" Error en deleteClinic:", error);
    return res.status(500).json({ msg: "Error al desactivar la clínica" });
  }
};
