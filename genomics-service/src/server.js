import app from "./app.js";
import { sequelize } from "./config/database.js";

const PORT = process.env.PORT || 4003;

const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log("🟢 Conexión exitosa con la base de datos (genomics)");

    await sequelize.sync({ alter: true });
    console.log("📚 Modelos sincronizados (genomics)");

    app.listen(PORT, () => {
      console.log(`🧬 Genomics-Service corriendo en puerto ${PORT}`);
    });
  } catch (err) {
    console.error("❌ Error al iniciar Genomics-Service:", err);
  }
};

startServer();
