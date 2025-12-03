import mysql from "mysql2/promise";

export const waitForDB = async () => {
  let retries = 10;

  while (retries > 0) {
    try {
      const conn = await mysql.createConnection({
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
      });

      await conn.end();
      console.log("✔ Base de datos lista");
      return;
    } catch (err) {
      retries--;
      console.log(`⏳ Esperando base de datos... (${retries} intentos restantes)`);
      await new Promise(res => setTimeout(res, 5000));
    }
  }

  throw new Error("❌ No se pudo conectar a la base de datos");
};
