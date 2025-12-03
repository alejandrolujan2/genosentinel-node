// src/models/Gene.js
import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";

export const Gene = sequelize.define("Gene", {
  nombre: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  simbolo: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  descripcion: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
});
