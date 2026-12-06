export default function errorHandler(err, req, res, next) {
  console.error("Unhandled API error:", err);
  res.status(500).json({ error: { code: "INTERNAL_ERROR", message: "Terjadi kesalahan pada server." } });
}
