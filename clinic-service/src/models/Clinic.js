// src/models/Clinic.js
import { DataTypes } from "sequelize";
import { clinicDb } from "../config/database.js";

export const Clinic = clinicDb.define(
  "Clinic",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    nombre: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    direccion: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },
    ciudad: {
      type: DataTypes.STRING(80),
      allowNull: false,
    },
    telefono: {
      type: DataTypes.STRING(20),
      allowNull: true,
    },
    estado: {
      type: DataTypes.ENUM("activa", "inactiva"),
      allowNull: false,
      defaultValue: "activa",
    },
  },
  {
    tableName: "clinics",
    timestamps: true,
  }
);
