// src/controllers/userController.js
import { User } from "../models/User.js";

/**
 * GET /auth/me
 * Devuelve el perfil del usuario autenticado (a partir del token JWT).
 */
export const getProfile = async (req, res) => {
  try {
    // req.user viene del authMiddleware (payload del JWT)
    const user = await User.findByPk(req.user.id, {
      attributes: {
        exclude: ["password", "verification_code", "verification_expires_at", "two_factor_code", "two_factor_expires_at"],
      },
    });

    if (!user) {
      return res.status(404).json({ msg: "Usuario no encontrado" });
    }

    return res.json(user);
  } catch (error) {
    console.error(" Error en getProfile:", error);
    return res.status(500).json({ msg: "Error al obtener el perfil" });
  }
};

/**
 * GET /auth/users
 * Solo para admin: lista todos los usuarios.
 */
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.findAll({
      attributes: {
        exclude: ["password", "verification_code", "verification_expires_at", "two_factor_code", "two_factor_expires_at"],
      },
    });

    return res.json(users);
  } catch (error) {
    console.error(" Error en getAllUsers:", error);
    return res.status(500).json({ msg: "Error al obtener usuarios" });
  }
};
