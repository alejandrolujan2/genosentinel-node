// genomics-service/src/app.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

// DB
import { sequelize } from "./config/database.js";

// Models
import "./models/Gene.js";
import "./models/GeneticVariant.js";
import "./models/GenomicTest.js";
import "./models/Variant.js";   // 👈 ESTA SÍ, es el nombre correcto

// Routes
import geneRoutes from "./routes/geneRoutes.js";
import geneticVariantRoutes from "./routes/geneticVariantRoutes.js";
import genomicRoutes from "./routes/genomicRoutes.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Registrar rutas
app.use("/api/genes", geneRoutes);
app.use("/api/genetic-variants", geneticVariantRoutes);
app.use("/api/genomic-tests", genomicRoutes);

app.get("/", (req, res) => {
  res.send("Genomics-Service funcionando correctamente");
});

export default app;
