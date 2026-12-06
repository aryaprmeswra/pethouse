/**
 * api/index.js — Entry point Vercel Function untuk backend PetHouse.
 *
 * Kenapa file ini ada?
 * Vercel hanya menganggap file di dalam folder `api/` sebagai Vercel Function.
 * File ini tugasnya HANYA meng-import app Express dari src/server.js lalu
 * mengekspornya kembali. Semua logika aplikasi tetap di src/server.js,
 * jadi development lokal (npm run dev) tidak berubah sama sekali.
 */

// Tandai bahwa kita berjalan sebagai serverless SEBELUM meng-import app.
// Ini penting: src/server.js mengecek flag ini untuk tidak memanggil
// app.listen() dan tidak menjalankan setInterval(). Tanpa ini, function
// bisa hang karena mencoba membuka port.
process.env.SERVERLESS = "true";

const { default: app } = await import("../src/server.js");

export default app;
