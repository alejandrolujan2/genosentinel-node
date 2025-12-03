// src/utils/mailer.js
import nodemailer from "nodemailer";

let transporter = null;

// Creamos el transporter solo si hay configuración de SMTP
if (process.env.MAIL_HOST && process.env.MAIL_USER && process.env.MAIL_PASS) {
  transporter = nodemailer.createTransport({
    host: process.env.MAIL_HOST,
    port: Number(process.env.MAIL_PORT) || 587,
    secure: false,
    auth: {
      user: process.env.MAIL_USER,
      pass: process.env.MAIL_PASS,
    },
  });
}

/**
 * Envía un correo o, si no hay SMTP configurado,
 * simplemente lo imprime por consola (modo demo).
 */
export const sendMail = async ({ to, subject, text, html }) => {
  if (!transporter) {
    console.log("📧 [MAIL MOCK] -> ", { to, subject, text });
    return;
  }

  await transporter.sendMail({
    from: process.env.MAIL_FROM || `"GenoSentinel" <no-reply@genosentinel.com>`,
    to,
    subject,
    text,
    html: html || text,
  });
};
