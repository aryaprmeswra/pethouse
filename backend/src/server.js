import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./config/database.js";
import errorHandler from "./middleware/errorHandler.js";
import authRoutes from "./routes/auth.js";
import userRoutes from "./routes/users.js";
import petRoutes from "./routes/pets.js";
import productRoutes from "./routes/products.js";
import cartRoutes from "./routes/cart.js";
import orderRoutes from "./routes/orders.js";
import clinicRoutes from "./routes/clinic.js";
import reservationRoutes from "./routes/reservations.js";
import breedingRoutes from "./routes/breeding.js";
import cashierRoutes from "./routes/cashier.js";
import notificationRoutes from "./routes/notifications.js";

dotenv.config();

const app = express();

/**
 * Daftar origin frontend yang diizinkan (dipisah koma di env FRONTEND_ORIGIN).
 * Contoh: http://localhost:5173,https://pethouse.vercel.app
 * Fallback ke localhost agar development lokal tetap jalan tanpa .env.
 */
const allowedOrigins = (process.env.FRONTEND_ORIGIN || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      // Request tanpa origin (curl, health check, mobile app) tetap diizinkan.
      if (!origin) return callback(null, true);
      if (allowedOrigins.includes(origin) || allowedOrigins.includes("*")) {
        return callback(null, true);
      }
      return callback(new Error(`Origin ${origin} tidak diizinkan oleh CORS`));
    },
    credentials: true,
  }),
);
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/pets", petRoutes);
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/clinic", clinicRoutes);
app.use("/api/reservations", reservationRoutes);
app.use("/api/breeding", breedingRoutes);
app.use("/api/cashier", cashierRoutes);
app.use("/api/notifications", notificationRoutes);

app.get("/", (req, res) => {
  res.json({
    name: "PetHouse API",
    status: "running",
    endpoints: "/api/health",
  });
});

app.get("/api/health", async (req, res) => {
  try {
    await pool.query("SELECT 1");
    res.json({ status: "ok", database: "connected", time: new Date().toISOString() });
  } catch (error) {
    res.status(503).json({ status: "degraded", database: "unavailable", message: error.message });
  }
});

// Periodic job: expire overdue unpaid deposit bookings (every 60s)
async function sweepOverdueDeposits() {
  try {
    await pool.query(
      `UPDATE bookings 
       SET deposit_status = 'forfeited', status = 'cancelled'
       WHERE deposit_status IN ('unpaid', 'pending')
         AND status = 'pending'
         AND TIMESTAMP(slot_date, slot_time) < NOW() - INTERVAL 2 HOUR`
    );
  } catch (err) {
    console.error("Sweep overdue error:", err.message);
  }
}

/**
 * Deteksi lingkungan serverless (Vercel).
 * Di serverless tidak ada proses yang hidup terus, jadi setInterval tidak berguna
 * dan justru bisa menahan function tetap berjalan. Job sweep hanya dijalankan
 * saat server berjalan sebagai proses biasa (lokal / VPS).
 */
const IS_SERVERLESS =
  Boolean(process.env.VERCEL) ||
  String(process.env.SERVERLESS || "").toLowerCase() === "true";

if (!IS_SERVERLESS) {
  setInterval(sweepOverdueDeposits, 60 * 1000);
}

app.use(errorHandler);

/**
 * Di serverless (Vercel), aplikasi tidak boleh memanggil app.listen().
 * Vercel mendeteksi file ini lewat `export default app` dan menjalankannya
 * sebagai Vercel Function.
 */
export default app;

/**
 * Hanya buka port saat dijalankan sebagai server biasa (lokal / VPS).
 * Di serverless, listener tidak dibuat sama sekali.
 */
if (!IS_SERVERLESS) {
  const PORT = process.env.PORT || 4000;
  app.listen(PORT, () => {
    console.log(`PetHouse Backend API berjalan di port ${PORT}`);
  });
}
