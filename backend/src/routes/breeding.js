import { Router } from "express";
import pool from "../config/database.js";
import { authenticateToken } from "../middleware/auth.js";
import { generateId } from "../utils/generateId.js";

const router = Router();

router.get("/profiles", async (req, res) => {
  try {
    const { gender } = req.query;
    let sql = `SELECT bp.*, p.name as petName, p.breed, p.species_label as speciesLabel, p.avatar_url as petAvatarUrl, u.name as ownerName
               FROM breeding_profiles bp
               JOIN pets p ON bp.pet_id = p.id
               JOIN users u ON bp.owner_user_id = u.id
               WHERE bp.is_active = 1`;
    const params = [];
    if (gender) { sql += " AND bp.gender = ?"; params.push(gender); }
    sql += " ORDER BY bp.created_at DESC";
    const [rows] = await pool.query(sql, params);
    res.json({ profiles: rows });
  } catch (e) {
    res.status(500).json({ error: { code: "SERVER_ERROR", message: e.message } });
  }
});

router.get("/profiles/:id", async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT bp.*, p.name as petName, p.breed, p.species_label as speciesLabel, p.avatar_url as petAvatarUrl, u.name as ownerName
       FROM breeding_profiles bp
       JOIN pets p ON bp.pet_id = p.id
       JOIN users u ON bp.owner_user_id = u.id
       WHERE bp.id = ?`,
      [req.params.id]
    );
    if (rows.length === 0) return res.status(404).json({ error: { code: "NOT_FOUND", message: "Profil breeding tidak ditemukan" } });
    res.json({ profile: rows[0] });
  } catch (e) {
    res.status(500).json({ error: { code: "SERVER_ERROR", message: e.message } });
  }
});

router.post("/profiles", authenticateToken, async (req, res) => {
  try {
    const { petId, gender, isPedigreeCertified, certificateNumber, studFee, description, photoUrl } = req.body;
    const id = generateId("bp");
    await pool.query(
      `INSERT INTO breeding_profiles (id, owner_user_id, pet_id, gender, is_pedigree_certified, certificate_number, stud_fee, description, photo_url)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [id, req.user.id, petId, gender, isPedigreeCertified || false, certificateNumber || null, studFee || null, description || null, photoUrl || null]
    );
    res.status(201).json({ success: true, profileId: id });
  } catch (e) {
    res.status(500).json({ error: { code: "SERVER_ERROR", message: e.message } });
  }
});

router.get("/requests", authenticateToken, async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT br.id, br.message, br.status, br.requested_date as requestedDate,
              br.requested_end_date as requestedEndDate, br.created_at as createdAt,
              u.name as requesterName, u.phone as requesterPhone
       FROM breeding_requests br
       JOIN users u ON br.requester_user_id = u.id
       ORDER BY br.created_at DESC`
    );
    res.json({ requests: rows });
  } catch (e) {
    res.status(500).json({ error: { code: "SERVER_ERROR", message: e.message } });
  }
});

router.post("/requests", authenticateToken, async (req, res) => {
  try {
    const { requesterProfileId, targetProfileId, message, requestedDate, requestedEndDate } = req.body;
    if (!requestedDate || !requestedEndDate || requestedEndDate <= requestedDate) {
      return res.status(400).json({ error: { code: "INVALID_DATE_RANGE", message: "Tanggal pulang harus setelah tanggal mulai breeding." } });
    }
    const id = generateId("brq");
    await pool.query(
      `INSERT INTO breeding_requests (id, requester_user_id, requester_profile_id, target_profile_id, message, requested_date, requested_end_date, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, 'pending')`,
      [id, req.user.id, requesterProfileId || "prof-01", targetProfileId || "prof-02", message, requestedDate, requestedEndDate]
    );
    res.json({ success: true, requestId: id });
  } catch (e) {
    res.status(500).json({ error: { code: "SERVER_ERROR", message: e.message } });
  }
});

router.patch("/requests/:id", authenticateToken, async (req, res) => {
  try {
    const { status } = req.body;
    await pool.query("UPDATE breeding_requests SET status = ?, responded_at = NOW() WHERE id = ?", [status, req.params.id]);
    res.json({ success: true, status });
  } catch (e) {
    res.status(500).json({ error: { code: "SERVER_ERROR", message: e.message } });
  }
});

export default router;
