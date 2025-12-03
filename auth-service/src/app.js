import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { sequelize } from "./config/database.js";
import authRoutes from "./routes/authRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import { ensureAdminUser } from "./controllers/authController.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 4000;

// Rutas
app.get("/", (req, res) => {
  res.send("Auth / Gateway service de GenoSentinel funcionando");
});

app.get("/health", (req, res) =>
  res.json({ status: "ok", service: "auth-service" })
);

app.use("/auth", authRoutes);
app.use("/api/admin", adminRoutes);

const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log("🟢 BD conectada (auth-service)");

    await sequelize.sync({ alter: true });
    console.log("📌 Tablas sincronizadas (auth-service)");

    await ensureAdminUser();

    app.listen(PORT, () =>
      console.log(`🔐 Auth-Service escuchando en puerto ${PORT}`)
    );
  } catch (err) {
    console.error("❌ Error al iniciar Auth-Service:", err);
  }
};

startServer();

export default app;
