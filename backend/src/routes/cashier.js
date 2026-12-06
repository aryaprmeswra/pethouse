import { Router } from "express";
import pool from "../config/database.js";
import { authenticateToken } from "../middleware/auth.js";
import { requireStaff } from "../middleware/requireStaff.js";

const router = Router();

const TICKET_SELECT = `
  SELECT b.id, b.booking_code as bookingCode, b.pet_name_snapshot as petName,
         u.name as ownerName, b.service_category_id as serviceName,
         CONCAT(DATE_FORMAT(b.slot_date, '%Y-%m-%d'), ' ', TIME_FORMAT(b.slot_time, '%H:%i')) as scheduledAt,
         b.price_at_booking as estimatedTotal,
         b.deposit_amount as depositPaid, b.deposit_status as depositStatus,
         CASE WHEN b.cashier_paid_at IS NULL THEN 'unpaid' ELSE 'paid' END as settlementStatus,
         b.final_amount as finalAmount,
         CASE
           WHEN b.service_status IN ('waiting', 'pending') THEN 'confirmed'
           ELSE b.service_status
         END as status
  FROM bookings b LEFT JOIN users u ON b.user_id = u.id`;

router.get("/tickets", authenticateToken, requireStaff, async (req, res) => {
  try {
    const [rows] = await pool.query(`${TICKET_SELECT} ORDER BY b.created_at DESC LIMIT 50`);
    res.json({
      tickets: rows.map(r => ({
        ...r,
        estimatedTotal: Number(r.estimatedTotal),
        depositPaid: Number(r.depositPaid),
        finalAmount: r.finalAmount !== null ? Number(r.finalAmount) : null,
      })),
    });
  } catch (e) {
    res.status(500).json({ error: { code: "SERVER_ERROR", message: e.message } });
  }
});

router.patch("/tickets/:id", authenticateToken, requireStaff, async (req, res) => {
  try {
    const { id } = req.params;
    const { status, finalAmount } = req.body;

    let bookingStatus = "confirmed";
    let serviceStatus = "waiting";

    if (status === "in_progress") {
      serviceStatus = "in_progress";
      bookingStatus = "confirmed";
    } else if (status === "completed") {
      serviceStatus = "completed";
      bookingStatus = "confirmed";
    } else if (status === "paid") {
      serviceStatus = "completed";
      bookingStatus = "completed";
    } else if (status === "cancelled") {
      serviceStatus = "cancelled";
      bookingStatus = "cancelled";
    }

    let updateSql = "UPDATE bookings SET service_status = ?, status = ?";
    const params = [serviceStatus, bookingStatus];
    if (status === "paid") {
      updateSql += ", cashier_paid_at = NOW()";
      if (finalAmount) { updateSql += ", final_amount = ?"; params.push(finalAmount); }
    }
    updateSql += " WHERE id = ?";
    params.push(id);

    await pool.query(updateSql, params);
    const [rows] = await pool.query(`${TICKET_SELECT} WHERE b.id = ?`, [id]);
    if (!rows[0]) return res.status(404).json({ error: { code: "NOT_FOUND", message: "Tiket tidak ditemukan" } });
    const r = rows[0];
    res.json({
      ticket: {
        ...r,
        estimatedTotal: Number(r.estimatedTotal),
        depositPaid: Number(r.depositPaid),
        finalAmount: r.finalAmount !== null ? Number(r.finalAmount) : null,
      },
    });
  } catch (e) {
    res.status(500).json({ error: { code: "SERVER_ERROR", message: e.message } });
  }
});

export default router;
