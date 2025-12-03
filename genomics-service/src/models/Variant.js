// src/models/Variant.js
import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";
import { Gene } from "./Gene.js";

export const Variant = sequelize.define("Variant", {
  tipo: {
    type: DataTypes.STRING, // ej: SNP, INDEL
    allowNull: false,
  },
  cambio: {
    type: DataTypes.STRING, // ej: c.35G>T
    allowNull: false,
  },
  impacto: {
    type: DataTypes.STRING, // ej: patogénica, benigna
    allowNull: true,
  },
});

// Relaciones
Gene.hasMany(Variant, { foreignKey: "geneId" });
Variant.belongsTo(Gene, { foreignKey: "geneId" });
