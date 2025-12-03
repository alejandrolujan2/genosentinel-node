import jwt from "jsonwebtoken";

export const authMiddleware = (rolesPermitidos = []) => {
  return (req, res, next) => {
    try {
      const token = req.headers.authorization?.split(" ")[1];

      if (!token)
        return res.status(401).json({ error: "No se proporcionó token" });

      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      
      req.user = decoded; // { id, email, rol }

      // Si no se piden roles → solo validar token
      if (rolesPermitidos.length > 0) {
        if (!rolesPermitidos.includes(decoded.rol)) {
          return res.status(403).json({ error: "No tienes permisos" });
        }
      }

      next();
    } catch (err) {
      return res.status(401).json({ error: "Token inválido" });
    }
  };
};
