import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "pethouse-secret-key-2026";

export function authenticateToken(req, res, next) {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];
  if (!token) {
    return res.status(401).json({ error: { code: "UNAUTHORIZED", message: "Token autentikasi tidak ditemukan" } });
  }
  jwt.verify(token, JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(403).json({ error: { code: "FORBIDDEN", message: "Token tidak valid" } });
    }
    req.user = { id: decoded.id, email: decoded.email, role: decoded.role };
    next();
  });
}

/** Optional auth — attaches user when a valid token is provided, otherwise continues anonymously. */
export function optionalAuth(req, res, next) {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];
  if (!token) return next();
  jwt.verify(token, JWT_SECRET, (err, decoded) => {
    if (!err && decoded) {
      req.user = { id: decoded.id, email: decoded.email, role: decoded.role };
    }
    next();
  });
}
