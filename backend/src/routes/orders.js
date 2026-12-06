import { Router } from "express";
import pool from "../config/database.js";
import { authenticateToken } from "../middleware/auth.js";
import { generateId } from "../utils/generateId.js";

const router = Router();

router.post("/", authenticateToken, async (req, res) => {
  const connection = await pool.getConnection();
  try {
    const { addressId, shippingMethod, paymentMethod } = req.body;

    await connection.beginTransaction();

    const [cartRows] = await connection.query(
      `SELECT ci.product_id, ci.quantity, p.name, p.price, p.stock_quantity
       FROM cart_items ci JOIN products p ON ci.product_id = p.id
       WHERE ci.user_id = ?`,
      [req.user.id]
    );
    if (cartRows.length === 0) {
      await connection.rollback();
      return res.status(400).json({ error: { code: "EMPTY_CART", message: "Keranjang kosong" } });
    }

    const [users] = await connection.query("SELECT name, phone FROM users WHERE id = ?", [req.user.id]);
    let shippingAddress = "Alamat default";
    let recipientName = users[0]?.name || "Customer";
    let recipientPhone = users[0]?.phone || "";

    if (addressId) {
      const [addrs] = await connection.query("SELECT * FROM addresses WHERE id = ? AND user_id = ?", [addressId, req.user.id]);
      if (addrs[0]) {
        shippingAddress = addrs[0].full_address || addrs[0].address_line;
        recipientName = addrs[0].recipient_name || recipientName;
        recipientPhone = addrs[0].recipient_phone || recipientPhone;
      }
    }

    const shippingFees = { standard: 0, express: 15000, instant: 25000 };
    const shippingFee = shippingFees[shippingMethod] || 0;

    const subtotal = cartRows.reduce((sum, r) => sum + Number(r.price) * r.quantity, 0);
    const total = subtotal + shippingFee;

    const orderId = generateId("ord");
    const orderCode = `PTH-${new Date().toISOString().slice(0, 10).replace(/-/g, "")}-${Math.floor(100 + Math.random() * 900)}`;

    const paymentMethodMap = { bank_transfer: "bank-transfer", e_wallet: "qris", credit_card: "credit-card" };
    const dbPaymentMethod = paymentMethodMap[paymentMethod] || paymentMethod || "bank-transfer";

    await connection.query(
      `INSERT INTO orders (id, order_code, user_id, recipient_name, recipient_phone, shipping_address, payment_method, subtotal, shipping_fee, total, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'menunggu_pembayaran')`,
      [orderId, orderCode, req.user.id, recipientName, recipientPhone, shippingAddress, dbPaymentMethod, subtotal, shippingFee, total]
    );

    for (const item of cartRows) {
      const lineTotal = Number(item.price) * item.quantity;
      await connection.query(
        `INSERT INTO order_items (id, order_id, product_id, product_name_snapshot, unit_price_snapshot, quantity, line_total)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [generateId("itm"), orderId, item.product_id, item.name, item.price, item.quantity, lineTotal]
      );
    }

    await connection.query("DELETE FROM cart_items WHERE user_id = ?", [req.user.id]);
    await connection.commit();

    res.status(201).json({
      order: {
        id: orderId,
        orderCode,
        subtotal,
        shippingFee,
        total,
        status: "menunggu_pembayaran",
      },
    });
  } catch (e) {
    await connection.rollback();
    res.status(500).json({ error: { code: "SERVER_ERROR", message: e.message } });
  } finally {
    connection.release();
  }
});

router.get("/", authenticateToken, async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT id, order_code as orderCode, recipient_name as recipientName, recipient_phone as recipientPhone,
              shipping_address as shippingAddress, payment_method as paymentMethod,
              subtotal, shipping_fee as shippingFee, total,
              CASE
                WHEN status IN ('selesai','delivered','completed','paid','paid_off') THEN 'delivered'
                WHEN status IN ('dikirim','shipped','shipping','in_transit') THEN 'shipped'
                ELSE 'processing'
              END as status,
              created_at as createdAt
       FROM orders WHERE user_id = ? ORDER BY created_at DESC`,
      [req.user.id]
    );

    const [allItems] = await pool.query(
      `SELECT order_id as orderId, product_id as productId, product_name_snapshot as name,
              unit_price_snapshot as unitPrice, quantity, line_total as lineTotal
       FROM order_items WHERE order_id IN (SELECT id FROM orders WHERE user_id = ?)`,
      [req.user.id]
    );

    const itemsByOrder = {};
    for (const it of allItems) {
      if (!itemsByOrder[it.orderId]) itemsByOrder[it.orderId] = [];
      itemsByOrder[it.orderId].push({
        productId: it.productId,
        name: it.name,
        unitPrice: Number(it.unitPrice),
        quantity: it.quantity,
        lineTotal: Number(it.lineTotal),
      });
    }

    const orders = rows.map(r => ({
      ...r,
      subtotal: Number(r.subtotal),
      shippingFee: Number(r.shippingFee),
      total: Number(r.total),
      items: itemsByOrder[r.id] || [],
    }));
    res.json({ orders });
  } catch (e) {
    res.status(500).json({ error: { code: "SERVER_ERROR", message: e.message } });
  }
});

router.get("/:id", authenticateToken, async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT id, order_code as orderCode, recipient_name as recipientName, recipient_phone as recipientPhone,
              shipping_address as shippingAddress, payment_method as paymentMethod,
              subtotal, shipping_fee as shippingFee, total,
              CASE
                WHEN status IN ('selesai','delivered','completed','paid','paid_off') THEN 'delivered'
                WHEN status IN ('dikirim','shipped','shipping','in_transit') THEN 'shipped'
                ELSE 'processing'
              END as status,
              created_at as createdAt
       FROM orders WHERE id = ? AND user_id = ?`,
      [req.params.id, req.user.id]
    );
    if (rows.length === 0) return res.status(404).json({ error: { code: "NOT_FOUND", message: "Order tidak ditemukan" } });

    const order = { ...rows[0], subtotal: Number(rows[0].subtotal), shippingFee: Number(rows[0].shippingFee), total: Number(rows[0].total) };

    const [items] = await pool.query(
      `SELECT product_id as productId, product_name_snapshot as name, unit_price_snapshot as unitPrice, quantity, line_total as lineTotal
       FROM order_items WHERE order_id = ?`,
      [req.params.id]
    );
    order.items = items.map(i => ({ ...i, unitPrice: Number(i.unitPrice), lineTotal: Number(i.lineTotal) }));

    res.json({ order });
  } catch (e) {
    res.status(500).json({ error: { code: "SERVER_ERROR", message: e.message } });
  }
});

export default router;
