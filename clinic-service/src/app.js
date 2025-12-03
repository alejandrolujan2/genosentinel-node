import express from "express";
import cors from "cors";
import { authMiddleware } from "./middlewares/authMiddleware.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/ping", (req, res) => {
  res.json({ message: "Clinic OK" });
});

app.get("/api/clinic/profile", authMiddleware(), (req, res) => {
  res.json({
    message: "Perfil clínico del usuario autenticado",
    user: req.user,
  });
});

app.get("/api/clinic/admin-only", authMiddleware(["admin"]), (req, res) => {
  res.json({
    message: "Solo admins pueden ver esto",
    user: req.user,
  });
});

export default app;
