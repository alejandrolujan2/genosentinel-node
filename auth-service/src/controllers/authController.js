// src/controllers/authController.js
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { User } from "../models/User.js";
import { sendMail } from "../utils/mailer.js";

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET || "super-secret";

// Helper para códigos de 6 dígitos
const generarCodigo6 = () =>
  Math.floor(100000 + Math.random() * 900000).toString();

//  función para crear un admin por defecto si no existe
export const ensureAdminUser = async () => {
  try {
    const existing = await User.findOne({
      where: { email: "admin@genosentinel.com" },
    });
    if (existing) {
      console.log("👤 Admin por defecto ya existe");
      return;
    }

    const hashed = await bcrypt.hash("admin123", 10);

    await User.create({
      nombre: "Admin GenoSentinel",
      email: "admin@genosentinel.com",
      password: hashed,
      rol: "admin",
      verificado: true, // el admin nace verificado
      two_factor_enabled: true, // ejemplo: admin con 2FA activo
    });

    console.log(
      " Admin por defecto creado: admin@genosentinel.com / admin123"
    );
  } catch (error) {
    console.error(" Error creando admin por defecto:", error);
  }
};

/**
 * Registro:
 * - Crea usuario con rol "cliente"
 * - Genera código de verificación
 * - Envía correo (o log) con el código
 */
export const register = async (req, res) => {
  try {
    const { nombre, email, password } = req.body;

    if (!nombre || !email || !password) {
      return res
        .status(400)
        .json({ msg: "nombre, email y password son obligatorios" });
    }

    const existing = await User.findOne({ where: { email } });
    if (existing) {
      return res.status(400).json({ msg: "El email ya está registrado" });
    }

    const hashed = await bcrypt.hash(password, 10);
    const codigo = generarCodigo6();
    const expira = new Date(Date.now() + 15 * 60 * 1000); // 15 minutos

    await User.create({
      nombre,
      email,
      password: hashed,
      rol: "cliente",
      verificado: false,
      verification_code: codigo,
      verification_expires_at: expira,
    });

    await sendMail({
      to: email,
      subject: "Verificación de cuenta - GenoSentinel",
      text: `Tu código de verificación es: ${codigo}. Tiene una validez de 15 minutos.`,
    });

    return res.status(201).json({
      msg:
        "Usuario registrado. Revisa tu correo para verificar la cuenta con el código enviado.",
    });
  } catch (error) {
    console.error(" Error en register:", error);
    return res.status(500).json({ msg: "Error en el registro" });
  }
};

/**
 * Verificar email tras registro
 * body: { email, code }
 */
export const verifyEmail = async (req, res) => {
  try {
    const { email, code } = req.body;

    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(404).json({ msg: "Usuario no encontrado" });
    }

    if (user.verificado) {
      return res.json({ msg: "La cuenta ya está verificada" });
    }

    if (!user.verification_code || !user.verification_expires_at) {
      return res
        .status(400)
        .json({ msg: "No hay un código de verificación activo" });
    }

    if (user.verification_code !== code) {
      return res.status(400).json({ msg: "Código de verificación incorrecto" });
    }

    if (user.verification_expires_at < new Date()) {
      return res.status(400).json({ msg: "El código de verificación expiró" });
    }

    user.verificado = true;
    user.verification_code = null;
    user.verification_expires_at = null;
    await user.save();

    return res.json({ msg: "Cuenta verificada correctamente" });
  } catch (error) {
    console.error(" Error en verifyEmail:", error);
    return res.status(500).json({ msg: "Error al verificar el correo" });
  }
};

/**
 * Login:
 * - Valida credenciales
 * - Si NO está verificado -> error
 * - Si tiene 2FA activado -> envía código 2FA y NO devuelve token todavía
 * - Si NO tiene 2FA -> devuelve token JWT directamente
 */
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(401).json({ msg: "Credenciales inválidas" });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(401).json({ msg: "Credenciales inválidas" });
    }

    if (!user.verificado) {
      return res
        .status(403)
        .json({ msg: "La cuenta no está verificada aún" });
    }

    // Si el usuario tiene 2FA, enviamos código y pedimos verificación extra
    if (user.two_factor_enabled) {
      const codigo2FA = generarCodigo6();
      const expira2FA = new Date(Date.now() + 10 * 60 * 1000); // 10 minutos

      user.two_factor_code = codigo2FA;
      user.two_factor_expires_at = expira2FA;
      await user.save();

      await sendMail({
        to: user.email,
        subject: "Código 2FA - GenoSentinel",
        text: `Tu código de doble factor es: ${codigo2FA}. Tiene una validez de 10 minutos.`,
      });

      return res.json({
        msg: "Código 2FA enviado a tu correo",
        requires2FA: true,
      });
    }

    // Si no tiene 2FA, devolvemos token directamente
    const payload = {
      id: user.id,
      email: user.email,
      rol: user.rol,
    };

    const token = jwt.sign(payload, JWT_SECRET, {
      expiresIn: "2h",
    });

    return res.json({
      msg: "Login exitoso",
      token,
    });
  } catch (error) {
    console.error(" Error en login:", error);
    return res.status(500).json({ msg: "Error en login" });
  }
};

/**
 * Verificar código 2FA
 * body: { email, code }
 * Si es correcto, genera y devuelve token JWT
 */
export const verifyCode = async (req, res) => {
  try {
    const { email, code } = req.body;

    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(404).json({ msg: "Usuario no encontrado" });
    }

    if (!user.two_factor_enabled) {
      return res
        .status(400)
        .json({ msg: "El usuario no tiene 2FA activado" });
    }

    if (!user.two_factor_code || !user.two_factor_expires_at) {
      return res.status(400).json({ msg: "No hay un código 2FA activo" });
    }

    if (user.two_factor_code !== code) {
      return res.status(400).json({ msg: "Código 2FA incorrecto" });
    }

    if (user.two_factor_expires_at < new Date()) {
      return res.status(400).json({ msg: "El código 2FA expiró" });
    }

    // Limpiamos el código
    user.two_factor_code = null;
    user.two_factor_expires_at = null;
    await user.save();

    const payload = {
      id: user.id,
      email: user.email,
      rol: user.rol,
    };

    const token = jwt.sign(payload, JWT_SECRET, {
      expiresIn: "2h",
    });

    return res.json({
      msg: "2FA verificado correctamente",
      token,
    });
  } catch (error) {
    console.error(" Error en verifyCode:", error);
    return res.status(500).json({ msg: "Error al verificar código 2FA" });
  }
};
