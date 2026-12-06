import { Router } from "express";
import jwt from "jsonwebtoken";
import pool from "../config/database.js";
import { authenticateToken } from "../middleware/auth.js";
import { generateId } from "../utils/generateId.js";

const router = Router();

const JWT_SECRET = process.env.JWT_SECRET || "pethouse-secret-key-2026";
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "7d";

function mapUser(row) {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    phone: row.phone,
    avatarUrl: row.avatar_url,
    loyaltyPoints: row.loyalty_points,
    memberTier: row.member_tier,
    role: row.role,
    createdAt: row.created_at,
  };
}

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: { code: "VALIDATION_ERROR", message: "Email dan password wajib diisi" } });
    }
    const [rows] = await pool.query("SELECT * FROM users WHERE email = ?", [email]);
    if (rows.length === 0) {
      return res.status(401).json({ error: { code: "INVALID_CREDENTIALS", message: "Email atau password salah" } });
    }
    const user = rows[0];
    // Plain-text password check (no hashing)
    if (password !== user.password) {
      return res.status(401).json({ error: { code: "INVALID_CREDENTIALS", message: "Email atau password salah" } });
    }
    const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
    res.json({ token, user: mapUser(user) });
  } catch (e) {
    res.status(500).json({ error: { code: "SERVER_ERROR", message: e.message } });
  }
});

router.post("/register", async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ error: { code: "VALIDATION_ERROR", message: "Nama, email, dan password wajib diisi" } });
    }
    const [existing] = await pool.query("SELECT id FROM users WHERE email = ?", [email]);
    if (existing.length > 0) {
      return res.status(409).json({ error: { code: "EMAIL_TAKEN", message: "Email sudah terdaftar" } });
    }
    const id = generateId("usr");
    // Plain-text password stored (no hashing)
    await pool.query(
      "INSERT INTO users (id, name, email, password, phone, role) VALUES (?, ?, ?, ?, ?, 'customer')",
      [id, name, email, password, phone || null]
    );

    // Notifikasi sambutan khusus akun baru ini saja (akun lain tidak terpengaruh).
    await pool.query(
      "INSERT INTO notifications (id, user_id, type, title, body, is_read) VALUES (?, ?, 'system', ?, ?, 0)",
      [
        generateId("notif"),
        id,
        "Selamat Datang di PetHouse!",
        `Halo ${name}, akun Anda berhasil dibuat. Lengkapi profil anabul Anda agar proses reservasi dan pemesanan jadi lebih cepat.`,
      ]
    );

    const [rows] = await pool.query("SELECT * FROM users WHERE id = ?", [id]);
    const user = rows[0];
    const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
    res.status(201).json({ token, user: mapUser(user) });
  } catch (e) {
    res.status(500).json({ error: { code: "SERVER_ERROR", message: e.message } });
  }
});

router.get("/me", authenticateToken, async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT id, name, email, phone, avatar_url, loyalty_points, member_tier, role, created_at FROM users WHERE id = ?",
      [req.user.id]
    );
    if (rows.length === 0) {
      return res.status(404).json({ error: { code: "NOT_FOUND", message: "User tidak ditemukan" } });
    }

    const [addrRows] = await pool.query(
      "SELECT full_address FROM addresses WHERE user_id = ? ORDER BY is_default DESC, created_at DESC LIMIT 1",
      [req.user.id]
    );
    const address = addrRows.length > 0 ? addrRows[0].full_address : null;

    res.json({ user: { ...mapUser(rows[0]), address } });
  } catch (e) {
    res.status(500).json({ error: { code: "SERVER_ERROR", message: e.message } });
  }
});

export default router;
