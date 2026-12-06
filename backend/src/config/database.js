import dotenv from "dotenv";
import mysql from "mysql2/promise";

dotenv.config();

/**
 * Konfigurasi koneksi MySQL.
 * - Lokal  : DB_HOST=127.0.0.1, DB_PORT=3307
 * - Online : isi DB_HOST/DB_PORT/DB_USER/DB_PASSWORD/DB_NAME dari provider
 *            (mis. TiDB Cloud), dan set DB_SSL=true bila provider mewajibkan TLS.
 */
const useSsl = String(process.env.DB_SSL || "").toLowerCase() === "true";

const pool = mysql.createPool({
  host: process.env.DB_HOST || "127.0.0.1",
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "pethouse_db",
  waitForConnections: true,
  connectionLimit: 10,
  timezone: "Z",
  ...(useSsl ? { ssl: { rejectUnauthorized: true } } : {}),
});

export default pool;
