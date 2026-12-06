/**
 * server.js — Static file server untuk frontend PetHouse (production).
 *
 * Kenapa file ini ada?
 * Aplikasi React ini memakai React Router (client-side routing). Kalau di-host
 * sebagai static site biasa, membuka URL seperti /profil atau me-refresh halaman
 * tersebut akan menghasilkan 404 karena file /profil/index.html tidak ada.
 *
 * Solusi: server kecil ini selalu mengembalikan index.html untuk path apa pun
 * yang bukan file statis. Tidak butuh dependency tambahan (hanya modul bawaan Node).
 *
 * Cara pakai lokal:
 *   npm run build
 *   npm run start
 */

import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.join(__dirname, "dist");
const PORT = Number(process.env.PORT || 8080);

/** Tipe konten berdasarkan ekstensi file. */
const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".txt": "text/plain; charset=utf-8",
  ".map": "application/json; charset=utf-8",
};

/** Apakah request ini meminta file statis (punya ekstensi)? */
function looksLikeFile(urlPath) {
  return path.extname(urlPath) !== "";
}

/** Kirim file dari disk sebagai response. */
function sendFile(res, filePath, statusCode = 200) {
  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || "application/octet-stream";
  const isHashedAsset = filePath.includes(`${path.sep}assets${path.sep}`);

  res.writeHead(statusCode, {
    "Content-Type": contentType,
    // Aset Vite sudah punya hash di nama file → aman di-cache lama.
    "Cache-Control": isHashedAsset
      ? "public, max-age=31536000, immutable"
      : "no-cache",
  });

  fs.createReadStream(filePath)
    .on("error", () => {
      res.destroy();
    })
    .pipe(res);
}

const server = http.createServer((req, res) => {
  // Buang query string dan decode URL.
  const urlPath = decodeURIComponent((req.url || "/").split("?")[0]);

  // Cegah path traversal (mis. /../../etc/passwd).
  const safePath = path.normalize(urlPath).replace(/^(\.\.[/\\])+/, "");

  // 1) Coba sajikan file yang diminta apa adanya.
  const requestedFile = path.join(DIST_DIR, safePath);

  fs.stat(requestedFile, (err, stats) => {
    if (!err && stats.isFile()) {
      return sendFile(res, requestedFile);
    }

    // 2) Kalau yang diminta berupa direktori, coba index.html di dalamnya.
    const indexPath = path.join(requestedFile, "index.html");
    fs.stat(indexPath, (err2, stats2) => {
      if (!err2 && stats2.isFile()) {
        return sendFile(res, indexPath);
      }

      // 3) Kalau request terlihat seperti file (ada ekstensi) tapi tidak ada,
      //    kembalikan 404 sungguhan — supaya aset yang hilang tidak disamarkan
      //    sebagai HTML.
      if (looksLikeFile(safePath)) {
        res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        return res.end("Not Found");
      }

      // 4) Selain itu (route React Router seperti /profil, /klinik, /checkout),
      //    selalu kembalikan index.html agar routing client-side jalan.
      sendFile(res, path.join(DIST_DIR, "index.html"));
    });
  });
});

server.listen(PORT, () => {
  console.log(`PetHouse Frontend berjalan di port ${PORT}`);
});
