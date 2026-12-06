import { Router } from "express";
import pool from "../config/database.js";
import { authenticateToken } from "../middleware/auth.js";
import { generateId } from "../utils/generateId.js";

const router = Router();

function mapUser(row, address = null) {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    phone: row.phone,
    address: address !== undefined ? address : null,
    avatarUrl: row.avatar_url,
    loyaltyPoints: row.loyalty_points,
    memberTier: row.member_tier,
    role: row.role,
    createdAt: row.created_at,
  };
}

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

    res.json({ user: mapUser(rows[0], address) });
  } catch (e) {
    res.status(500).json({ error: { code: "SERVER_ERROR", message: e.message } });
  }
});

router.patch("/me", authenticateToken, async (req, res) => {
  try {
    const { name, fullName, phone, email, address } = req.body;
    const newName = name !== undefined ? name : fullName;

    // 1. Validate email duplicate if email is being updated
    if (email !== undefined && email !== null) {
      const trimmedEmail = email.trim().toLowerCase();
      const [existing] = await pool.query(
        "SELECT id FROM users WHERE email = ? AND id != ?",
        [trimmedEmail, req.user.id]
      );
      if (existing.length > 0) {
        return res.status(400).json({
          error: { code: "EMAIL_TAKEN", message: "Email sudah digunakan oleh akun lain" },
        });
      }
    }

    // 2. Prepare user fields update
    const userFields = [];
    const userParams = [];

    if (newName !== undefined) {
      userFields.push("name = ?");
      userParams.push(newName);
    }
    if (email !== undefined) {
      userFields.push("email = ?");
      userParams.push(email.trim().toLowerCase());
    }
    if (phone !== undefined) {
      userFields.push("phone = ?");
      userParams.push(phone);
    }

    if (userFields.length > 0) {
      userParams.push(req.user.id);
      await pool.query(`UPDATE users SET ${userFields.join(", ")} WHERE id = ?`, userParams);
    }

    // 3. Handle address update in `addresses` table
    if (address !== undefined && address !== null) {
      const trimmedAddr = address.trim();
      const [existingAddrs] = await pool.query(
        "SELECT id FROM addresses WHERE user_id = ? ORDER BY is_default DESC, created_at DESC LIMIT 1",
        [req.user.id]
      );

      const recipientName = newName || req.user.name || "Pemilik Anabul";
      const userPhone = phone || req.user.phone || "";

      if (existingAddrs.length > 0) {
        await pool.query(
          "UPDATE addresses SET full_address = ?, recipient_name = COALESCE(?, recipient_name), phone = COALESCE(?, phone) WHERE id = ?",
          [trimmedAddr, recipientName, userPhone, existingAddrs[0].id]
        );
      } else if (trimmedAddr) {
        const addrId = generateId("addr");
        await pool.query(
          "INSERT INTO addresses (id, user_id, label, recipient_name, phone, full_address, is_default) VALUES (?, ?, 'Rumah', ?, ?, ?, 1)",
          [addrId, req.user.id, recipientName, userPhone, trimmedAddr]
        );
      }
    }

    // 4. Fetch updated user and address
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
    const resolvedAddress = addrRows.length > 0 ? addrRows[0].full_address : null;

    res.json({ user: mapUser(rows[0], resolvedAddress) });
  } catch (e) {
    res.status(500).json({ error: { code: "SERVER_ERROR", message: e.message } });
  }
});

export default router;
