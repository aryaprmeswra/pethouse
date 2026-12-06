export function requireStaff(req, res, next) {
  if (!req.user || !["admin", "cashier"].includes(req.user.role)) {
    return res.status(403).json({ error: { code: "FORBIDDEN", message: "Akses khusus kasir/admin" } });
  }
  next();
}
