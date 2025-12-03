// genomics-service/src/models/GeneticVariant.js
import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";

export const GeneticVariant = sequelize.define(
  "GeneticVariant",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    // Variante ligada a un gen (opcional, si luego relacionas con Gene)
    geneId: {
      type: DataTypes.INTEGER,
      allowNull: true, // ponlo en false si quieres que siempre tenga gen
    },

    // Por ejemplo: "c.123A>T"
    codigo: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    // Tipo de variante: SNP, deleción, inserción, etc.
    tipo: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    // Significado clínico: benigno, patogénico, etc.
    significado_clinico: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    // Impacto en la proteína o comentario
    descripcion: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    tableName: "genetic_variants",
    timestamps: true,
  }
);
