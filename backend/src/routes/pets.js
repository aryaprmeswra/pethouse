import { Router } from "express";
import pool from "../config/database.js";
import { authenticateToken } from "../middleware/auth.js";
import { generateId } from "../utils/generateId.js";

const router = Router();

function mapPet(row) {
  return {
    id: row.id,
    name: row.name,
    breed: row.breed,
    species: row.species_label,
    speciesLabel: row.species_label,
    weight: parseFloat(row.weight_label) || 0,
    weightLabel: row.weight_label,
    recordLabel: row.record_label,
    recordStatus: row.record_status,
    avatarUrl: row.avatar_url,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

router.get("/", authenticateToken, async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM pets WHERE user_id = ? ORDER BY created_at DESC", [req.user.id]);
    res.json({ pets: rows.map(mapPet) });
  } catch (e) {
    res.status(500).json({ error: { code: "SERVER_ERROR", message: e.message } });
  }
});

router.get("/:id", authenticateToken, async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM pets WHERE id = ? AND user_id = ?", [req.params.id, req.user.id]);
    if (rows.length === 0) return res.status(404).json({ error: { code: "NOT_FOUND", message: "Pet tidak ditemukan" } });
    res.json({ pet: mapPet(rows[0]) });
  } catch (e) {
    res.status(500).json({ error: { code: "SERVER_ERROR", message: e.message } });
  }
});

router.post("/", authenticateToken, async (req, res) => {
  try {
    const { name, breed, speciesLabel, weightLabel, recordLabel, recordStatus, avatarUrl } = req.body;
    if (!name || !breed || !speciesLabel) {
      return res.status(400).json({ error: { code: "VALIDATION_ERROR", message: "Nama, breed, dan species wajib diisi" } });
    }
    const id = generateId("pet");
    await pool.query(
      "INSERT INTO pets (id, user_id, name, breed, species_label, weight_label, record_label, record_status, avatar_url) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
      [id, req.user.id, name, breed, speciesLabel, weightLabel || null, recordLabel || "Profil Baru", recordStatus || "new", avatarUrl || null]
    );
    const [rows] = await pool.query("SELECT * FROM pets WHERE id = ?", [id]);
    res.status(201).json({ pet: mapPet(rows[0]) });
  } catch (e) {
    res.status(500).json({ error: { code: "SERVER_ERROR", message: e.message } });
  }
});

router.patch("/:id", authenticateToken, async (req, res) => {
  try {
    const allowedFields = { 
      name: "name", 
      breed: "breed", 
      species: "species_label", 
      speciesLabel: "species_label",
      weight: "weight_label", 
      weightLabel: "weight_label",
      recordLabel: "record_label",
      recordStatus: "record_status",
      avatarUrl: "avatar_url" 
    };
    const fields = [];
    const params = [];
    for (const [key, col] of Object.entries(allowedFields)) {
      if (req.body[key] !== undefined) {
        fields.push(`${col} = ?`);
        params.push(key === "weight" ? String(req.body[key]) : req.body[key]);
      }
    }
    if (fields.length === 0) {
      return res.status(400).json({ error: { code: "VALIDATION_ERROR", message: "Tidak ada field yang diperbarui" } });
    }
    params.push(req.params.id, req.user.id);
    const [result] = await pool.query(`UPDATE pets SET ${fields.join(", ")} WHERE id = ? AND user_id = ?`, params);
    if (!result.affectedRows) return res.status(404).json({ error: { code: "NOT_FOUND", message: "Pet tidak ditemukan" } });
    const [rows] = await pool.query("SELECT * FROM pets WHERE id = ?", [req.params.id]);
    res.json({ pet: mapPet(rows[0]) });
  } catch (e) {
    res.status(500).json({ error: { code: "SERVER_ERROR", message: e.message } });
  }
});

router.delete("/:id", authenticateToken, async (req, res) => {
  try {
    const [result] = await pool.query("DELETE FROM pets WHERE id = ? AND user_id = ?", [req.params.id, req.user.id]);
    if (!result.affectedRows) return res.status(404).json({ error: { code: "NOT_FOUND", message: "Pet tidak ditemukan" } });
    res.json({ success: true });
  } catch (e) {
    res.status(500).json({ error: { code: "SERVER_ERROR", message: e.message } });
  }
});

export default router;
