import { Router } from "express";
import pool from "../config/database.js";
import { authenticateToken } from "../middleware/auth.js";
import { generateId } from "../utils/generateId.js";

const router = Router();

async function getCartItems(userId) {
  const [rows] = await pool.query(
    `SELECT ci.id, ci.product_id as productId, ci.quantity, 
            p.name, p.slug, p.brand_label as brandLabel, p.netto, p.price, p.original_price as originalPrice, p.image_url as imageUrl, p.stock_quantity as stockQuantity
     FROM cart_items ci
     JOIN products p ON ci.product_id = p.id
     WHERE ci.user_id = ?
     ORDER BY ci.created_at DESC`,
    [userId]
  );
  return rows.map(r => ({
    ...r,
    price: Number(r.price),
    unitPrice: Number(r.price),
    originalPrice: r.originalPrice ? Number(r.originalPrice) : null,
  }));
}

router.get("/", authenticateToken, async (req, res) => {
  try {
    const items = await getCartItems(req.user.id);
    res.json({ items });
  } catch (e) {
    res.status(500).json({ error: { code: "SERVER_ERROR", message: e.message } });
  }
});

router.post("/items", authenticateToken, async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    if (!productId) return res.status(400).json({ error: { code: "VALIDATION_ERROR", message: "productId wajib" } });
    const qty = Math.max(1, Number(quantity) || 1);

    const [existing] = await pool.query(
      "SELECT id, quantity FROM cart_items WHERE user_id = ? AND product_id = ?",
      [req.user.id, productId]
    );
    if (existing.length > 0) {
      await pool.query("UPDATE cart_items SET quantity = quantity + ? WHERE id = ?", [qty, existing[0].id]);
    } else {
      const id = generateId("crt");
      await pool.query(
        "INSERT INTO cart_items (id, user_id, product_id, quantity) VALUES (?, ?, ?, ?)",
        [id, req.user.id, productId, qty]
      );
    }
    const items = await getCartItems(req.user.id);
    res.json({ items });
  } catch (e) {
    res.status(500).json({ error: { code: "SERVER_ERROR", message: e.message } });
  }
});

router.patch("/items/:productId", authenticateToken, async (req, res) => {
  try {
    const { quantity } = req.body;
    if (quantity === undefined || quantity < 1) {
      return res.status(400).json({ error: { code: "VALIDATION_ERROR", message: "Quantity minimal 1" } });
    }
    const [result] = await pool.query(
      "UPDATE cart_items SET quantity = ? WHERE user_id = ? AND product_id = ?",
      [quantity, req.user.id, req.params.productId]
    );
    if (!result.affectedRows) return res.status(404).json({ error: { code: "NOT_FOUND", message: "Item tidak ditemukan" } });
    const items = await getCartItems(req.user.id);
    res.json({ items });
  } catch (e) {
    res.status(500).json({ error: { code: "SERVER_ERROR", message: e.message } });
  }
});

router.delete("/items/:productId", authenticateToken, async (req, res) => {
  try {
    await pool.query("DELETE FROM cart_items WHERE user_id = ? AND product_id = ?", [req.user.id, req.params.productId]);
    const items = await getCartItems(req.user.id);
    res.json({ items });
  } catch (e) {
    res.status(500).json({ error: { code: "SERVER_ERROR", message: e.message } });
  }
});

router.delete("/", authenticateToken, async (req, res) => {
  try {
    await pool.query("DELETE FROM cart_items WHERE user_id = ?", [req.user.id]);
    res.json({ items: [] });
  } catch (e) {
    res.status(500).json({ error: { code: "SERVER_ERROR", message: e.message } });
  }
});

export default router;
