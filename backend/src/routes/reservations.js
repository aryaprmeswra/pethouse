import { Router } from "express";
import pool from "../config/database.js";
import { authenticateToken } from "../middleware/auth.js";
import { generateId } from "../utils/generateId.js";

const router = Router();

function normalizeDate(rawDate) {
  if (!rawDate) return null;
  if (typeof rawDate === "string") return rawDate.slice(0, 10);
  return String(rawDate);
}

router.post("/quick", authenticateToken, async (req, res) => {
  try {
    const { ownerName, whatsapp, petName, species, service, branch, visitDate, notes } = req.body;

    if (!petName || !visitDate) {
      return res.status(400).json({ error: { code: "VALIDATION_ERROR", message: "Nama hewan dan tanggal kunjungan wajib diisi" } });
    }

    const reservationId = generateId("res");
    const reservationCode = `PH-${Math.floor(100000 + Math.random() * 900000)}`;
    const prices = { klinik: 150000, grooming: 95000, boarding: 180000 };
    const estimatedMin = prices[service] || 150000;
    const estimatedMax = Math.round(estimatedMin * 1.5);
    const depositAmount = estimatedMin / 2;

    const combinedNotes = [
      ownerName ? `Pemilik: ${ownerName}` : null,
      whatsapp ? `WA: ${whatsapp}` : null,
      species ? `Spesies: ${species}` : null,
      branch ? `Cabang: ${branch}` : null,
      notes || null,
    ].filter(Boolean).join(" | ");

    await pool.query(
      `INSERT INTO bookings (
         id, booking_code, user_id, pet_name_snapshot, service_category_id,
         package_name_snapshot, price_at_booking, deposit_amount, deposit_status,
         service_status, slot_date, slot_time, mode, notes, status
       ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'pending', 'waiting', ?, '10:00:00', 'fast', ?, 'pending')`,
      [
        reservationId,
        reservationCode,
        req.user.id,
        petName,
        service,
        service,
        estimatedMin,
        depositAmount,
        normalizeDate(visitDate),
        combinedNotes,
      ]
    );

    res.status(201).json({
      reservation: {
        id: reservationId,
        reservationCode,
        status: "pending",
        estimatedMin,
        estimatedMax,
        depositAmount,
      },
      payment: { paymentUrl: null, status: "pending_deposit" },
    });
  } catch (e) {
    res.status(500).json({ error: { code: "SERVER_ERROR", message: e.message } });
  }
});

router.post("/:id/deposit", authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const [existing] = await pool.query(
      "SELECT status FROM bookings WHERE (id = ? OR booking_code = ?) AND user_id = ?",
      [id, id, req.user.id]
    );
    if (!existing[0]) {
      return res.status(404).json({ error: { code: "NOT_FOUND", message: "Reservasi tidak ditemukan" } });
    }
    if (existing[0].status === "cancelled") {
      return res.status(409).json({ error: { code: "CANCELLED", message: "Reservasi ini sudah dibatalkan, DP tidak dapat dibayarkan" } });
    }
    const [result] = await pool.query(
      "UPDATE bookings SET deposit_status = 'paid', status = 'confirmed' WHERE (id = ? OR booking_code = ?) AND user_id = ?",
      [id, id, req.user.id]
    );
    if (!result.affectedRows) {
      return res.status(404).json({ error: { code: "NOT_FOUND", message: "Reservasi tidak ditemukan" } });
    }
    res.json({ status: "paid", message: "DP 50% berhasil dibayarkan" });
  } catch (e) {
    res.status(500).json({ error: { code: "SERVER_ERROR", message: e.message } });
  }
});

router.post("/:id/cancel", authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await pool.query(
      "SELECT id, status FROM bookings WHERE (id = ? OR booking_code = ?) AND user_id = ?",
      [id, id, req.user.id]
    );
    if (!rows[0]) {
      return res.status(404).json({ error: { code: "NOT_FOUND", message: "Reservasi tidak ditemukan" } });
    }
    if (rows[0].status === "cancelled") {
      return res.status(409).json({ error: { code: "ALREADY_CANCELLED", message: "Reservasi ini sudah dibatalkan sebelumnya" } });
    }
    if (rows[0].status === "completed") {
      return res.status(409).json({ error: { code: "NOT_CANCELLABLE", message: "Reservasi yang sudah selesai tidak dapat dibatalkan" } });
    }
    await pool.query(
      "UPDATE bookings SET status = 'cancelled', service_status = 'cancelled' WHERE (id = ? OR booking_code = ?) AND user_id = ?",
      [id, id, req.user.id]
    );
    res.json({ status: "cancelled", message: "Reservasi berhasil dibatalkan" });
  } catch (e) {
    res.status(500).json({ error: { code: "SERVER_ERROR", message: e.message } });
  }
});

export default router;
