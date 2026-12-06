import { Router } from "express";
import pool from "../config/database.js";
import { authenticateToken, optionalAuth } from "../middleware/auth.js";
import { generateId } from "../utils/generateId.js";

const router = Router();

// Helper to normalize input date to 'YYYY-MM-DD'
function normalizeDate(rawDate) {
  if (!rawDate) return null;
  if (typeof rawDate === "string") {
    return rawDate.slice(0, 10);
  }
  return String(rawDate);
}

/**
 * Compute per-slot remaining availability, accounting for:
 * - slot capacity (global)
 * - total active doctors assigned to the category
 * - doctors already booked at that slot
 * - bookings already owned by the requesting user (they cannot book twice)
 * If `userId` is provided, a slot is considered unavailable when the user
 * already has an active booking on that date+time (even on a different slot).
 */
function buildSlotRemainingExpr(categoryId, userId, slotAlias = "s") {
  const activeStatuses = "('pending','confirmed','in_progress')";
  const bookedDoctorsSubquery = `(
    SELECT COUNT(DISTINCT b2.doctor_id) FROM bookings b2
    WHERE b2.clinic_slot_id = ${slotAlias}.id
      AND b2.doctor_id IS NOT NULL
      AND b2.status IN ${activeStatuses}
  )`;
  const totalDoctorsSubquery = `(
    SELECT COUNT(*) FROM doctors d
    INNER JOIN doctor_service_categories dsc ON dsc.doctor_id = d.id
    WHERE dsc.service_category_id = ${slotAlias}.service_category_id AND d.is_active = 1
  )`;
  const usedSubquery = `(
    SELECT COUNT(*) FROM bookings b3
    WHERE b3.clinic_slot_id = ${slotAlias}.id AND b3.status IN ${activeStatuses}
  )`;
  const userClashSubquery = userId ? `(
    SELECT COUNT(*) FROM bookings b4
    WHERE b4.user_id = ? AND b4.slot_date = ${slotAlias}.slot_date
      AND b4.slot_time = ${slotAlias}.slot_time
      AND b4.status IN ${activeStatuses}
  )` : "0";

  const remainingExpr = `GREATEST(0, LEAST(
    ${slotAlias}.capacity - ${usedSubquery},
    ${totalDoctorsSubquery} - ${bookedDoctorsSubquery}
  ) - ${userClashSubquery})`;

  const params = userId ? [userId] : [];
  return { expr: remainingExpr, params };
}

router.get("/categories", async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT id, tab_label as tabLabel, tab_icon as tabIcon, title, subtitle,
              category_name as categoryName, badge, specialist_role as specialistRole
       FROM service_categories ORDER BY sort_order`
    );
    res.json({ categories: rows });
  } catch (e) {
    res.status(500).json({ error: { code: "SERVER_ERROR", message: e.message } });
  }
});

router.get("/categories/:categoryId", async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT id, tab_label as tabLabel, tab_icon as tabIcon, title, subtitle,
              category_name as categoryName, badge, specialist_role as specialistRole
       FROM service_categories WHERE id = ?`,
      [req.params.categoryId]
    );
    if (!rows[0]) return res.status(404).json({ error: { code: "NOT_FOUND", message: "Kategori tidak ditemukan" } });
    res.json({ category: rows[0] });
  } catch (e) {
    res.status(500).json({ error: { code: "SERVER_ERROR", message: e.message } });
  }
});

router.get("/categories/:categoryId/packages", async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT id, slug, name, price, price_unit as priceUnit, duration_label as durationLabel,
              description, is_general_consult as isGeneralConsult
       FROM service_packages WHERE service_category_id = ? ORDER BY sort_order`,
      [req.params.categoryId]
    );
    const [features] = await pool.query(
      `SELECT spf.service_package_id as package_id, spf.feature_text
       FROM service_package_features spf
       JOIN service_packages sp ON spf.service_package_id = sp.id
       WHERE sp.service_category_id = ?
       ORDER BY spf.sort_order`,
      [req.params.categoryId]
    );
    const featMap = {};
    for (const f of features) {
      if (!featMap[f.package_id]) featMap[f.package_id] = [];
      featMap[f.package_id].push(f.feature_text);
    }
    const packages = rows.map(r => ({
      ...r,
      price: Number(r.price),
      isGeneralConsult: Boolean(r.isGeneralConsult),
      features: featMap[r.id] || [],
    }));
    res.json({ packages });
  } catch (e) {
    res.status(500).json({ error: { code: "SERVER_ERROR", message: e.message } });
  }
});

// Fallback for /clinic/packages?categoryId=...
router.get("/packages", async (req, res) => {
  try {
    const categoryId = req.query.categoryId;
    let sql = "SELECT id, slug, name, price, price_unit as priceUnit, duration_label as durationLabel, description, is_general_consult as isGeneralConsult FROM service_packages";
    const params = [];
    if (categoryId) {
      sql += " WHERE service_category_id = ?";
      params.push(categoryId);
    }
    sql += " ORDER BY sort_order";
    const [rows] = await pool.query(sql, params);
    res.json({
      packages: rows.map(r => ({
        ...r,
        price: Number(r.price),
        isGeneralConsult: Boolean(r.isGeneralConsult),
        features: [],
      })),
    });
  } catch (e) {
    res.status(500).json({ error: { code: "SERVER_ERROR", message: e.message } });
  }
});

// Primary endpoint for doctors by category
router.get("/categories/:categoryId/doctors", async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT d.id, d.name, d.title, d.role_description as roleDescription,
              d.rating, d.rating_count_label as ratingCountLabel, d.avatar_url as avatarUrl
       FROM doctors d
       INNER JOIN doctor_service_categories dsc ON dsc.doctor_id = d.id
       WHERE dsc.service_category_id = ? AND d.is_active = 1`,
      [req.params.categoryId]
    );
    res.json({ doctors: rows.map(r => ({ ...r, rating: r.rating ? Number(r.rating) : null })) });
  } catch (e) {
    res.status(500).json({ error: { code: "SERVER_ERROR", message: e.message } });
  }
});

// Fallback for /clinic/doctors?categoryId=...
router.get("/doctors", async (req, res) => {
  try {
    const categoryId = req.query.categoryId;
    let sql = `SELECT d.id, d.name, d.title, d.role_description as roleDescription,
                      d.rating, d.rating_count_label as ratingCountLabel, d.avatar_url as avatarUrl
               FROM doctors d`;
    const params = [];
    if (categoryId) {
      sql += ` INNER JOIN doctor_service_categories dsc ON dsc.doctor_id = d.id WHERE dsc.service_category_id = ? AND d.is_active = 1`;
      params.push(categoryId);
    } else {
      sql += ` WHERE d.is_active = 1`;
    }
    const [rows] = await pool.query(sql, params);
    res.json({ doctors: rows.map(r => ({ ...r, rating: r.rating ? Number(r.rating) : null })) });
  } catch (e) {
    res.status(500).json({ error: { code: "SERVER_ERROR", message: e.message } });
  }
});

// Query slots helper function
async function querySlots(categoryId, rawDate, doctorId = null, userId = null, petId = null) {
  const dateStr = normalizeDate(rawDate);
  const activeStatuses = "('pending','confirmed','in_progress')";

  let doctorClashSql = "0";
  const doctorParams = [];
  if (doctorId) {
    doctorClashSql = `(SELECT COUNT(*) FROM bookings b WHERE b.doctor_id = ? AND b.slot_date = s.slot_date AND b.slot_time = s.slot_time AND b.status IN ${activeStatuses})`;
    doctorParams.push(doctorId);
  }

  let userCategoryClashSql = "0";
  const userParams = [];
  if (userId) {
    userCategoryClashSql = `(SELECT COUNT(*) FROM bookings b WHERE b.user_id = ? AND b.service_category_id = s.service_category_id AND b.slot_date = s.slot_date AND b.slot_time = s.slot_time AND b.status IN ${activeStatuses})`;
    userParams.push(userId);
  }

  let petClashSql = "0";
  const petParams = [];
  if (petId) {
    petClashSql = `(SELECT COUNT(*) FROM bookings b WHERE b.pet_id = ? AND b.slot_date = s.slot_date AND b.slot_time = s.slot_time AND b.status IN ${activeStatuses})`;
    petParams.push(petId);
  }

  const queryParams = [
    ...doctorParams,
    ...userParams,
    ...petParams,
    categoryId,
    dateStr,
  ];

  const sql = `
    SELECT s.id, 
           DATE_FORMAT(s.slot_date, '%Y-%m-%d') as slotDate, 
           TIME_FORMAT(s.slot_time, '%H:%i') as slotTime, 
           s.capacity,
           CASE
             WHEN ${doctorClashSql} > 0 THEN 0
             WHEN ${userCategoryClashSql} > 0 THEN 0
             WHEN ${petClashSql} > 0 THEN 0
             ELSE GREATEST(0, LEAST(
               s.capacity - COUNT(b.id),
               (SELECT COUNT(*) FROM doctors d
                INNER JOIN doctor_service_categories dsc ON dsc.doctor_id = d.id
                WHERE dsc.service_category_id = s.service_category_id AND d.is_active = 1)
               - (SELECT COUNT(DISTINCT b2.doctor_id) FROM bookings b2
                  WHERE b2.clinic_slot_id = s.id AND b2.doctor_id IS NOT NULL
                    AND b2.status IN ${activeStatuses})
             ))
           END as remaining
    FROM clinic_slots s
    LEFT JOIN bookings b ON b.clinic_slot_id = s.id AND b.status IN ${activeStatuses}
    WHERE s.service_category_id = ? AND DATE_FORMAT(s.slot_date, '%Y-%m-%d') = ?
    GROUP BY s.id 
    ORDER BY s.slot_time
  `;

  const [rows] = await pool.query(sql, queryParams);
  return rows.map(r => ({
    id: r.id,
    slotDate: r.slotDate,
    slotTime: r.slotTime,
    capacity: Number(r.capacity),
    remaining: Math.max(0, Number(r.remaining)),
  }));
}

// Primary endpoint for slots by category and date
router.get("/categories/:categoryId/slots", optionalAuth, async (req, res) => {
  try {
    const doctorId = req.query.doctorId || req.query.specialistId || null;
    const petId = req.query.petId || null;
    const userId = req.user?.id || null;
    const slots = await querySlots(req.params.categoryId, req.query.date, doctorId, userId, petId);
    res.json({ slots });
  } catch (e) {
    res.status(500).json({ error: { code: "SERVER_ERROR", message: e.message } });
  }
});

// Fallback for /clinic/slots?categoryId=...&date=...
router.get("/slots", optionalAuth, async (req, res) => {
  try {
    const doctorId = req.query.doctorId || req.query.specialistId || null;
    const petId = req.query.petId || null;
    const userId = req.user?.id || null;
    const slots = await querySlots(req.query.categoryId, req.query.date, doctorId, userId, petId);
    res.json({ slots });
  } catch (e) {
    res.status(500).json({ error: { code: "SERVER_ERROR", message: e.message } });
  }
});

// Primary endpoint for earliest slot
router.get("/categories/:categoryId/earliest-slot", optionalAuth, async (req, res) => {
  try {
    const activeStatuses = "('pending','confirmed','in_progress')";
    const userId = req.user?.id || null;

    let userClashCondition = "";
    const userParams = [];
    if (userId) {
      userClashCondition = `AND NOT EXISTS (
        SELECT 1 FROM bookings b4
        WHERE b4.user_id = ? AND b4.service_category_id = s.service_category_id AND b4.slot_date = s.slot_date AND b4.slot_time = s.slot_time
          AND b4.status IN ${activeStatuses}
      )`;
      userParams.push(userId);
    }

    const [rows] = await pool.query(
      `SELECT s.id, 
              DATE_FORMAT(s.slot_date, '%Y-%m-%d') as slotDate, 
              TIME_FORMAT(s.slot_time, '%H:%i') as slotTime, 
              s.capacity, 
              GREATEST(0, LEAST(
                s.capacity - COUNT(b.id),
                (SELECT COUNT(*) FROM doctors d
                 INNER JOIN doctor_service_categories dsc ON dsc.doctor_id = d.id
                 WHERE dsc.service_category_id = s.service_category_id AND d.is_active = 1)
                - (SELECT COUNT(DISTINCT b2.doctor_id) FROM bookings b2
                   WHERE b2.clinic_slot_id = s.id AND b2.doctor_id IS NOT NULL
                     AND b2.status IN ${activeStatuses})
              )) as remaining,
              (
                SELECT d.id FROM doctors d
                INNER JOIN doctor_service_categories dsc ON dsc.doctor_id = d.id
                WHERE dsc.service_category_id = s.service_category_id AND d.is_active = 1
                  AND d.id NOT IN (
                    SELECT b3.doctor_id FROM bookings b3
                    WHERE b3.clinic_slot_id = s.id AND b3.doctor_id IS NOT NULL
                      AND b3.status IN ${activeStatuses}
                  )
                ORDER BY d.id
                LIMIT 1
              ) as availableDoctorId
       FROM clinic_slots s
       LEFT JOIN bookings b ON b.clinic_slot_id = s.id AND b.status IN ${activeStatuses}
       WHERE s.service_category_id = ? AND s.slot_date >= CURDATE()
         ${userClashCondition}
       GROUP BY s.id
       HAVING remaining > 0
       ORDER BY s.slot_date, s.slot_time 
       LIMIT 1`,
      [req.params.categoryId, ...userParams]
    );
    if (!rows[0]) return res.status(404).json({ error: { code: "NO_SLOT", message: "Slot tidak tersedia" } });
    res.json({
      slot: {
        id: rows[0].id,
        slotDate: rows[0].slotDate,
        slotTime: rows[0].slotTime,
        capacity: Number(rows[0].capacity),
        remaining: Number(rows[0].remaining),
        doctorId: rows[0].availableDoctorId || null,
      },
    });
  } catch (e) {
    res.status(500).json({ error: { code: "SERVER_ERROR", message: e.message } });
  }
});

router.post("/bookings", authenticateToken, async (req, res) => {
  const connection = await pool.getConnection();
  try {
    const { petId, serviceCategoryId, servicePackageId, doctorId, slotId, mode, isPackageAuto, isScheduleAuto, notes, checkInDate, checkOutDate } = req.body;
    await connection.beginTransaction();

    const [packages] = await connection.query(
      "SELECT name, price FROM service_packages WHERE id = ? AND service_category_id = ?",
      [servicePackageId, serviceCategoryId]
    );
    const [pets] = await connection.query(
      "SELECT name FROM pets WHERE id = ? AND user_id = ?",
      [petId, req.user.id]
    );
    const [slots] = await connection.query(
      "SELECT id, slot_date, slot_time, capacity FROM clinic_slots WHERE id = ? AND service_category_id = ? FOR UPDATE",
      [slotId, serviceCategoryId]
    );

    if (!packages[0] || !pets[0] || !slots[0]) {
      throw new Error("Paket, hewan, atau slot waktu tidak valid");
    }

    const slot = slots[0];

    // Validate selected doctor belongs to the service category
    let doctorIdValue = null;
    let doctorName = "PetHouse Team";
    if (doctorId) {
      const [docs] = await connection.query(
        `SELECT d.id, d.name FROM doctors d
         INNER JOIN doctor_service_categories dsc ON dsc.doctor_id = d.id
         WHERE d.id = ? AND dsc.service_category_id = ? AND d.is_active = 1`,
        [doctorId, serviceCategoryId]
      );
      if (!docs[0]) throw new Error("Dokter yang dipilih tidak tersedia untuk layanan ini");
      doctorIdValue = docs[0].id;
      doctorName = docs[0].name;
    }

    // Reject overlapping schedules (same date + time)
    if (doctorIdValue) {
      const [doctorClash] = await connection.query(
        `SELECT id FROM bookings
         WHERE doctor_id = ? AND slot_date = ? AND slot_time = ?
           AND status IN ('pending','confirmed','in_progress') LIMIT 1`,
        [doctorIdValue, slot.slot_date, slot.slot_time]
      );
      if (doctorClash.length > 0) {
        throw new Error("Dokter yang dipilih sudah memiliki jadwal pada waktu tersebut. Silakan pilih dokter atau jam lain.");
      }
    }

    const [userCategoryClash] = await connection.query(
      `SELECT id FROM bookings
       WHERE user_id = ? AND service_category_id = ? AND slot_date = ? AND slot_time = ?
         AND status IN ('pending','confirmed','in_progress') LIMIT 1`,
      [req.user.id, serviceCategoryId, slot.slot_date, slot.slot_time]
    );
    if (userCategoryClash.length > 0) {
      throw new Error("Anda sudah memiliki reservasi pada layanan ini di jam tersebut. Silakan pilih jadwal lain.");
    }

    const [petClash] = await connection.query(
      `SELECT id FROM bookings
       WHERE pet_id = ? AND slot_date = ? AND slot_time = ?
         AND status IN ('pending','confirmed','in_progress') LIMIT 1`,
      [petId, slot.slot_date, slot.slot_time]
    );
    if (petClash.length > 0) {
      throw new Error(`${pets[0].name} sudah memiliki reservasi pada tanggal dan jam tersebut.`);
    }

    // Capacity check: slot capacity and free doctors on that slot
    const [used] = await connection.query(
      "SELECT COUNT(*) as count FROM bookings WHERE clinic_slot_id = ? AND status IN ('pending','confirmed','in_progress')",
      [slotId]
    );
    const [doctorStats] = await connection.query(
      `SELECT
         (SELECT COUNT(*) FROM doctors d
          INNER JOIN doctor_service_categories dsc ON dsc.doctor_id = d.id
          WHERE dsc.service_category_id = ? AND d.is_active = 1) as totalDoctors,
         (SELECT COUNT(DISTINCT b.doctor_id) FROM bookings b
          WHERE b.clinic_slot_id = ? AND b.doctor_id IS NOT NULL
            AND b.status IN ('pending','confirmed','in_progress')) as bookedDoctors`,
      [serviceCategoryId, slotId]
    );
    const freeDoctors = Number(doctorStats[0].totalDoctors) - Number(doctorStats[0].bookedDoctors);
    if (Number(used[0].count) >= Number(slot.capacity) || freeDoctors <= 0) {
      throw new Error("Slot waktu yang dipilih sudah penuh");
    }

    const id = generateId("book");
    const code = `PH-${Math.floor(100000 + Math.random() * 900000)}`;
    const nights = checkInDate && checkOutDate ? Math.max(1, Math.ceil((new Date(checkOutDate) - new Date(checkInDate)) / 86400000)) : null;
    const total = serviceCategoryId === "boarding" && nights ? Number(packages[0].price) * nights : Number(packages[0].price);
    const depositAmount = total * 0.5;

    await connection.query(
      `INSERT INTO bookings (
         id, booking_code, user_id, pet_id, pet_name_snapshot,
         service_category_id, service_package_id, package_name_snapshot,
         price_at_booking, deposit_amount, deposit_status, service_status,
         doctor_id, doctor_name_snapshot, clinic_slot_id, slot_date, slot_time,
         mode, is_package_auto, is_schedule_auto, notes, status,
         check_in_date, check_out_date, nights
       ) VALUES (
         ?, ?, ?, ?, ?,
         ?, ?, ?,
         ?, ?, 'unpaid', 'waiting',
         ?, ?, ?, ?, ?,
         ?, ?, ?, ?, 'confirmed',
         ?, ?, ?
       )`,
      [
        id, code, req.user.id, petId, pets[0].name,
        serviceCategoryId, servicePackageId, packages[0].name,
        total, depositAmount,
        doctorIdValue, doctorName, slotId, slot.slot_date, slot.slot_time,
        mode, Boolean(isPackageAuto), Boolean(isScheduleAuto), notes || null,
        checkInDate || null, checkOutDate || null, nights,
      ]
    );

    await connection.commit();
    res.status(201).json({
      booking: {
        id,
        bookingCode: code,
        petName: pets[0].name,
        packageName: packages[0].name,
        priceAtBooking: total,
        status: "confirmed",
      },
    });
  } catch (e) {
    await connection.rollback();
    res.status(400).json({ error: { code: "BOOKING_FAILED", message: e.message } });
  } finally {
    connection.release();
  }
});

router.get("/bookings", authenticateToken, async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT id, booking_code as bookingCode, pet_name_snapshot as petName,
              service_category_id as serviceCategoryId, package_name_snapshot as packageName,
              price_at_booking as priceAtBooking, doctor_name_snapshot as doctorName,
              DATE_FORMAT(slot_date, '%Y-%m-%d') as slotDate, 
              TIME_FORMAT(slot_time, '%H:%i') as slotTime, 
              mode,
              is_package_auto as isPackageAuto, is_schedule_auto as isScheduleAuto,
              notes,
              CASE 
                WHEN status = 'cancelled' THEN 'cancelled'
                WHEN status = 'completed' THEN 'completed'
                ELSE 'upcoming'
              END as status,
              created_at as createdAt
       FROM bookings WHERE user_id = ? ORDER BY created_at DESC`,
      [req.user.id]
    );
    res.json({ bookings: rows.map(r => ({ ...r, priceAtBooking: Number(r.priceAtBooking) })) });
  } catch (e) {
    res.status(500).json({ error: { code: "SERVER_ERROR", message: e.message } });
  }
});

router.post("/bookings/:id/cancel", authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await pool.query(
      "SELECT id, booking_code as bookingCode, status, service_status, deposit_status FROM bookings WHERE id = ? AND user_id = ?",
      [id, req.user.id]
    );
    if (!rows[0]) {
      return res.status(404).json({ error: { code: "NOT_FOUND", message: "Reservasi tidak ditemukan" } });
    }
    const booking = rows[0];
    if (booking.status === "cancelled") {
      return res.status(409).json({ error: { code: "ALREADY_CANCELLED", message: "Reservasi ini sudah dibatalkan sebelumnya" } });
    }
    if (["completed", "paid"].includes(booking.service_status) || booking.status === "completed") {
      return res.status(409).json({ error: { code: "NOT_CANCELLABLE", message: "Reservasi yang sudah selesai tidak dapat dibatalkan" } });
    }

    await pool.query(
      "UPDATE bookings SET status = 'cancelled', service_status = 'cancelled' WHERE id = ? AND user_id = ?",
      [id, req.user.id]
    );

    res.json({
      booking: {
        id: booking.id,
        bookingCode: booking.bookingCode,
        status: "cancelled",
      },
    });
  } catch (e) {
    res.status(500).json({ error: { code: "SERVER_ERROR", message: e.message } });
  }
});

router.post("/bookings/:id/deposit", authenticateToken, async (req, res) => {
  try {
    const [result] = await pool.query(
      "UPDATE bookings SET deposit_status = 'paid', status = 'confirmed' WHERE id = ? AND user_id = ?",
      [req.params.id, req.user.id]
    );
    if (!result.affectedRows) return res.status(404).json({ error: { code: "NOT_FOUND", message: "Booking tidak ditemukan" } });
    const [rows] = await pool.query("SELECT booking_code as bookingCode FROM bookings WHERE id = ?", [req.params.id]);
    res.json({ status: "paid", bookingCode: rows[0].bookingCode });
  } catch (e) {
    res.status(500).json({ error: { code: "SERVER_ERROR", message: e.message } });
  }
});

export default router;
