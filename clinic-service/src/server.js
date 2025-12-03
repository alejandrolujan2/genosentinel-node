import dotenv from "dotenv";
import { clinicDb } from "./config/database.js";
import app from "./app.js";

dotenv.config();

const PORT = process.env.PORT || 4001;

async function startServer() {
  try {
    await clinicDb.authenticate();
    console.log("🟢 BD conectada (clinic-service)");

    await clinicDb.sync({ alter: true });
    console.log("📌 Tablas sincronizadas (clinic-service)");

    app.listen(PORT, () =>
      console.log(`🏥 Clinic-Service escuchando en puerto ${PORT}`)
    );
  } catch (error) {
    console.error("❌ Error al iniciar Clinic-Service:", error);
    process.exit(1);
  }
}

startServer();
