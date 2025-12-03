import { Router } from "express";
import { User } from "../models/User.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";

const router = Router();

// Obtener todos los usuarios
router.get(
  "/users",
  authMiddleware(["admin"]),
  async (req, res) => {
    try {
      const users = await User.findAll({
        attributes: ["id", "nombre", "email", "rol", "verificado"]
      });
      res.json(users);
    } catch (err) {
      res.status(500).json({ error: "Error al obtener usuarios" });
    }
  }
);

// Cambiar rol
router.put(
  "/users/:id/role",
  authMiddleware(["admin"]),
  async (req, res) => {
    const { rol } = req.body;

    if (!["admin", "cliente"].includes(rol)) {
      return res.status(400).json({ error: "Rol no válido" });
    }

    try {
      const user = await User.findByPk(req.params.id);
      if (!user) return res.status(404).json({ error: "Usuario no encontrado" });

      user.rol = rol;
      await user.save();

      res.json({ message: "Rol actualizado", user });
    } catch (err) {
      res.status(500).json({ error: "Error al actualizar rol" });
    }
  }
);

// Eliminar usuario
router.delete(
  "/users/:id",
  authMiddleware(["admin"]),
  async (req, res) => {
    try {
      const user = await User.findByPk(req.params.id);
      if (!user) return res.status(404).json({ error: "Usuario no encontrado" });

      await user.destroy();
      res.json({ message: "Usuario eliminado" });
    } catch (err) {
      res.status(500).json({ error: "Error al eliminar usuario" });
    }
  }
);

export default router;
