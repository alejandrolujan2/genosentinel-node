import { DataTypes } from "sequelize";
import { genomicsDb } from "../config/database.js";

export const GenomicTest = genomicsDb.define("genomic_test", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },

  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },

  nombre_muestra: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  tipo_test: {
    type: DataTypes.ENUM("ancestria", "riesgos", "farmacogenomica", "screening"),
    allowNull: false,
  },

  estado: {
    type: DataTypes.ENUM("pendiente", "procesando", "completado"),
    defaultValue: "pendiente",
  },

  resultados: {
    type: DataTypes.JSON,
    allowNull: true,
  },

  archivo: {
    type: DataTypes.STRING,
    allowNull: true, // ruta del archivo FASTQ/VCF si existiera
  },
});
