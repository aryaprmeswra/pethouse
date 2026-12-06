# 🚀 Panduan Deploy PetHouse ke Vercel (Untuk Pemula)

Panduan lengkap dari nol. **Frontend + backend keduanya di Vercel**, database MySQL di TiDB Cloud.

**Kenapa Vercel?**
- ✅ **Tidak butuh kartu kredit** — daftar pakai GitHub langsung jalan
- ✅ **Tidak pernah tidur** — tidak ada cold start 30–50 detik saat dinilai
- ✅ Otomatis deploy ulang setiap `git push`
- ✅ Express didukung resmi (zero configuration)

> **Zeabur sudah tutup** (shutdown total 31 Des 2026) dan **InfinityFree tidak mendukung Node.js** (hanya PHP), jadi keduanya tidak dipakai.

**Arsitektur akhir:**

```
Teman kamu buka browser
        │
        ▼
┌──────────────────────┐        ┌──────────────────────┐        ┌────────────────┐
│ VERCEL               │        │ VERCEL               │        │ TIDB CLOUD     │
│ Frontend (Vite)      │───────▶│ Backend (Express)    │───────▶│ MySQL          │
│ pethouse.vercel.app  │  API   │ pethouse-api.        │  SQL   │ (gratis)       │
│                      │        │ vercel.app           │        │                │
└──────────────────────┘        └──────────────────────┘        └────────────────┘
```

---

## 📋 Urutan Kerja (jangan dibalik)

| # | Langkah | Estimasi |
|---|---------|----------|
| 1 | Upload project ke GitHub | 10 menit |
| 2 | Pastikan database TiDB sudah terisi | 10 menit |
| 3 | Deploy backend ke Vercel | 15 menit |
| 4 | Deploy frontend ke Vercel | 10 menit |
| 5 | Update CORS + tes | 10 menit |

Total: **± 55 menit**.

---

# LANGKAH 1 — Upload Project ke GitHub

> Kalau repo GitHub kamu **sudah ada isinya**, cukup `git push` perubahan terbaru lalu lompat ke **Langkah 2**.

### 1.1 Pastikan Git terpasang

```powershell
git --version
```

Kalau error → install dari **https://git-scm.com/download/win**, lalu **tutup & buka ulang PowerShell**.

### 1.2 Set identitas Git (sekali saja)

```powershell
git config --global user.name "Nama Kamu"
git config --global user.email "email@kamu.com"
git config --global core.autocrlf true
```

### 1.3 Buat repository kosong di GitHub

1. Buka **https://github.com/new**
2. **Repository name**: `pethouse`
3. Pilih **Private** (boleh Public juga)
4. **JANGAN** centang "Add a README file" / ".gitignore" / "license"
5. Klik **Create repository**
6. Catat URL: `https://github.com/USERNAME-KAMU/pethouse.git`

### 1.4 Push project

```powershell
cd "C:\Users\aryap\Downloads\pethouse_updated\pethouse_updated"
git add .
git commit -m "PetHouse full stack + config Vercel"
git branch -M main
git remote add origin https://github.com/USERNAME-KAMU/pethouse.git
git push -u origin main
```

> Ganti `USERNAME-KAMU` dengan username GitHub kamu.
> Saat `git push` muncul popup login → pilih **"Sign in with your browser"**.

### ✅ Cek berhasil

Refresh halaman GitHub — folder `backend` dan `pethouse` harus muncul.

> **File `.env` TIDAK akan terlihat di GitHub.** Itu memang benar — `.gitignore` mencegah password bocor.

---

# LANGKAH 2 — Pastikan Database TiDB Sudah Terisi

Kamu sudah punya cluster TiDB Cloud dari percobaan sebelumnya. Kita pakai lagi.

### 2.1 Ambil kredensial

1. Buka **https://tidbcloud.com** → masuk → klik cluster `pethouse`
2. Klik **Connect**
3. Catat:

| Yang dicatat | Contoh |
|---|---|
| **Host** | `gateway01.ap-southeast-1.prod.aws.tidbcloud.com` |
| **Port** | `4000` |
| **User** | `3NhY3PjZ4DewwUT.root` |
| **Password** | *(reset dulu kalau lupa)* |

> ⚠️ Kalau lupa password: di halaman **Connect** klik **Reset Password**. Simpan password baru.

### 2.2 Cek apakah data sudah ada

```powershell
mysql -h gateway01.ap-southeast-1.prod.aws.tidbcloud.com -P 4000 -u "3NhY3PjZ4DewwUT.root" --ssl-mode=REQUIRED -p --execute="SELECT COUNT(*) AS tabel FROM information_schema.tables WHERE table_schema='pethouse_db'; SELECT COUNT(*) AS users FROM pethouse_db.users;"
```

- Kalau muncul **`tabel = 23`** → data sudah lengkap, **lompat ke Langkah 3** ✅
- Kalau error `Unknown database` atau `tabel = 0` → lanjut ke 2.3

### 2.3 Import dump (kalau data belum ada)

```powershell
cd "C:\Users\aryap\Downloads\pethouse_updated\pethouse_updated"

mysql -h gateway01.ap-southeast-1.prod.aws.tidbcloud.com -P 4000 -u "3NhY3PjZ4DewwUT.root" --ssl-mode=REQUIRED -p --execute="CREATE DATABASE IF NOT EXISTS pethouse_db;"

mysql -h gateway01.ap-southeast-1.prod.aws.tidbcloud.com -P 4000 -u "3NhY3PjZ4DewwUT.root" --ssl-mode=REQUIRED -p pethouse_db --execute="source pethouse_local_dump.sql"
```

Tunggu ± 10–60 detik. Tidak ada error = **berhasil**.

> **Catatan:** file `pethouse_local_dump.sql` sudah dibersihkan dari error `mysqldump: Couldn't execute` yang dulu muncul. Sudah diverifikasi 23 tabel, 21 insert, 0 error.

---

# LANGKAH 3 — Deploy Backend ke Vercel

### 3.1 Daftar Vercel

1. Buka **https://vercel.com**
2. Klik **Sign Up**
3. Pilih **Continue with GitHub** → **Authorize**

> Vercel **tidak meminta kartu kredit** untuk plan Hobby.

### 3.2 Import project backend

1. Klik **Add New...** → **Project**
2. Cari repo **`pethouse`** → klik **Import**

### 3.3 Konfigurasi PENTING

Karena repo ini berisi 2 aplikasi (frontend + backend), kamu **wajib** set Root Directory:

| Field | Isi |
|---|---|
| **Project Name** | `pethouse-api` |
| **Framework Preset** | `Other` (biarkan apa adanya) |
| **Root Directory** | Klik **Edit** → pilih **`backend`** |
| **Build Command** | *(kosongkan)* |
| **Output Directory** | *(kosongkan)* |
| **Install Command** | *(biarkan default)* |

> **Kenapa Build Command dikosongkan?** Vercel mendeteksi Express otomatis. Kalau diisi, bisa bentrok.

### 3.4 Isi Environment Variables

Buka **Environment Variables**, tambahkan satu per satu:

| Key | Value |
|---|---|
| `DB_HOST` | *(host TiDB dari Langkah 2.1)* |
| `DB_PORT` | `4000` |
| `DB_USER` | *(user TiDB dari Langkah 2.1)* |
| `DB_PASSWORD` | *(password TiDB)* |
| `DB_NAME` | `pethouse_db` |
| `DB_SSL` | `true` |
| `DB_CONNECTION_LIMIT` | `3` |
| `JWT_SECRET` | *(teks acak panjang, mis. `pethouse-prod-8f3k2j9x7q1m5n3p`)* |
| `JWT_EXPIRES_IN` | `7d` |
| `FRONTEND_ORIGIN` | `http://localhost:5173` *(nanti diperbarui di Langkah 5)* |

> **`DB_SSL=true` wajib** untuk TiDB Cloud.
> **`DB_CONNECTION_LIMIT=3`** — serverless membuat banyak instance; limit besar akan menghabiskan kuota koneksi database.

Klik **Deploy**. Tunggu ± 2–3 menit.

### 3.5 Tes backend

Setelah selesai, kamu dapat URL seperti `https://pethouse-api.vercel.app`.

Buka:

```
https://pethouse-api.vercel.app/api/health
```

Harus muncul:

```json
{ "status": "ok", "database": "connected", "time": "..." }
```

> **Kalau `{"status":"degraded","database":"unavailable"}`:**
> 1. Buka tab **Logs** di Vercel, lihat pesan error
> 2. Kemungkinan `DB_SSL` belum `true`, atau password TiDB salah
> 3. Setelah perbaiki env var → **Redeploy** (Deployments → ⋯ → Redeploy)

> **Kalau 404:** Root Directory belum di-set ke `backend`. Ulangi Langkah 3.3.

**Catat URL backend ini.**

---

# LANGKAH 4 — Deploy Frontend ke Vercel

### 4.1 Import project frontend

1. Klik **Add New...** → **Project**
2. Pilih repo **`pethouse`** lagi → **Import**

> Ya, repo yang sama dipakai 2 kali. Ini normal untuk monorepo.

### 4.2 Konfigurasi

| Field | Isi |
|---|---|
| **Project Name** | `pethouse` |
| **Framework Preset** | `Vite` (biasanya otomatis terdeteksi) |
| **Root Directory** | Klik **Edit** → pilih **`pethouse`** |
| **Build Command** | `npm run build` |
| **Output Directory** | `dist` |

### 4.3 Environment Variables

| Key | Value |
|---|---|
| `VITE_API_BASE_URL` | `https://pethouse-api.vercel.app/api` |

> ⚠️ **Jangan lupa `/api`.** Ganti dengan URL backend kamu dari Langkah 3.5.

Klik **Deploy**. Tunggu ± 2 menit.

### 4.4 Catat URL frontend

Kamu dapat URL seperti `https://pethouse-abc123.vercel.app`.

---

# LANGKAH 5 — Sambungkan Semuanya

### 5.1 Update CORS di backend

Backend belum mengizinkan domain frontend. Perbaiki:

1. Buka dashboard Vercel → project **`pethouse-api`**
2. Tab **Settings** → **Environment Variables**
3. Edit `FRONTEND_ORIGIN` menjadi:

```
https://pethouse-abc123.vercel.app,http://localhost:5173
```

> Ganti dengan URL frontend kamu yang sebenarnya. `localhost:5173` tetap disimpan agar dev lokal jalan.

4. **Save** → lalu **Redeploy**: tab **Deployments** → klik ⋯ pada deployment terakhir → **Redeploy**

**Aturan penulisan (sering jadi penyebab error):**
- ✅ Protokol lengkap: `https://pethouse-abc123.vercel.app`
- ❌ Jangan ada `/` di akhir
- ❌ Jangan ada spasi di awal/akhir
- ✅ Lebih dari satu: pisahkan koma **tanpa spasi**

### 5.2 Tes lengkap

Buka URL frontend dan cek:

- [ ] Halaman beranda tampil
- [ ] **Login** dengan `anisa.putri@email.com` / `password123`
- [ ] **Profil** → data anabul muncul
- [ ] **Ubah profil** → tersimpan
- [ ] Tambah anabul → muncul
- [ ] Hapus anabul → hilang
- [ ] **Klinik** → pilih tanggal → slot muncul
- [ ] **Reservasi** → kode booking + QR tampil
- [ ] **Notifikasi** → hanya notifikasi akun ini
- [ ] **Daftar akun baru** → hanya 1 notifikasi sambutan
- [ ] Refresh di `/profil` → **tidak 404**
- [ ] **Pet Shop** → produk muncul

Kalau semua ✅ — **selesai!**

---

# 🔧 Troubleshooting

### `Unexpected token '<', "<!DOCTYPE "... is not valid JSON`

**Gejala:** website tampil, tapi login gagal dan produk tidak muncul. Console browser menampilkan error ini.

**Penyebab:** frontend memanggil endpoint yang mengembalikan **HTML** (halaman 404), bukan JSON. Biasanya karena backend tidak melayani `/api/*` dengan benar.

**Cara cek:** buka `https://URL-BACKEND-KAMU.vercel.app/api/health`

| Hasil | Arti | Solusi |
|---|---|---|
| `{"status":"ok",...}` | Backend benar | Masalah ada di `VITE_API_BASE_URL` frontend → ulangi Langkah 4.3, lalu **Redeploy frontend** |
| `Cannot GET /src/server.js` | `vercel.json` salah | Pastikan `backend/vercel.json` mengarah ke `/api/index.js`, dan `backend/api/index.js` ada → Redeploy |
| `404: NOT_FOUND` | Root Directory salah | Settings → Root Directory → `backend` → Redeploy |
| HTML halaman Vercel | Function gagal build | Buka tab **Logs**, cari error |

**Penyebab paling umum:** `VITE_API_BASE_URL` lupa `/api`, atau menunjuk ke URL frontend (bukan backend).

---

### Backend 404 saat dibuka

Root Directory belum `backend`. Settings → Root Directory → `backend` → Redeploy.

### `{"status":"degraded","database":"unavailable"}`

- `DB_SSL` harus `true`
- `DB_PORT` harus `4000` (bukan 3306)
- Password TiDB benar
- Cek tab **Logs** untuk pesan detail

### Error CORS di browser

`FRONTEND_ORIGIN` belum memuat URL frontend. Ulangi **Langkah 5.1**, lalu **Redeploy**.

### Frontend blank / putih

1. F12 → Console → baca error
2. Pastikan `VITE_API_BASE_URL` = URL backend + `/api`
3. Setelah ubah env var → **wajib Redeploy**

### Halaman 404 saat refresh

Pastikan `pethouse/vercel.json` ter-push ke GitHub.

### `Too many connections` di database

Turunkan `DB_CONNECTION_LIMIT` menjadi `2`, lalu Redeploy.

### Login lambat / timeout pertama kali

TiDB Cloud free plan bisa "bangun" saat pertama diakses. Tunggu beberapa detik, refresh.

---

# 📝 Ringkasan URL

| Layanan | URL |
|---|---|
| **Website (bagikan ini)** | `https://pethouse-abc123.vercel.app` |
| **API backend** | `https://pethouse-api.vercel.app/api` |
| **Health check** | `https://pethouse-api.vercel.app/api/health` |
| **Dashboard Vercel** | `https://vercel.com/dashboard` |
| **Dashboard TiDB** | `https://tidbcloud.com` |

---

# 🔄 Cara Update Setelah Ada Perubahan Kode

```powershell
cd "C:\Users\aryap\Downloads\pethouse_updated\pethouse_updated"
git add .
git commit -m "Update fitur XYZ"
git push
```

Vercel otomatis build & deploy ulang. Tunggu 2–3 menit, refresh browser.

---

# 📌 Catatan Teknis: Kenapa Backend Bisa Jalan di Vercel

Bagian ini untuk laporan/penjelasan kalau ditanya dosen.

### 1. Express didukung native

Vercel mendeteksi `backend/src/server.js` yang mengekspor:

```js
export default app;
```

Tidak perlu mengubah route, middleware, atau handler apa pun. Seluruh app Express dibungkus menjadi satu Vercel Function.

### 2. `app.listen` dilewati

```js
const IS_SERVERLESS = Boolean(process.env.VERCEL) || ...;

if (!IS_SERVERLESS) {
  app.listen(PORT, ...);
}
```

Di serverless tidak ada port yang dibuka — Vercel yang memanggil function. Saat lokal, `app.listen` tetap jalan seperti biasa, jadi `npm run dev` tidak berubah.

### 3. `setInterval` dinonaktifkan

Job `sweepOverdueDeposits` (membersihkan deposit kedaluwarsa) memakai `setInterval`, yang **tidak bekerja di serverless** karena tidak ada proses yang hidup terus. Job ini dilewati saat `VERCEL=1`.

**Dampak:** booking dengan deposit belum dibayar tidak otomatis dibatalkan. Untuk demo ini **tidak masalah** — fitur inti tetap jalan. Kalau butuh, ganti dengan Vercel Cron Jobs.

### 4. Connection pool diperkecil

```js
const connectionLimit = Number(process.env.DB_CONNECTION_LIMIT || (isServerless ? 3 : 10));
```

Serverless membuat banyak instance function. Limit 10 per instance akan cepat menghabiskan kuota koneksi MySQL. Di Vercel dipakai 3.

### 5. CORS tetap env-driven

`FRONTEND_ORIGIN` menerima daftar origin dipisah koma, jadi satu backend bisa melayani domain Vercel dan `localhost` sekaligus.

---

# 📌 Catatan Keamanan

Ini proyek **demo/tugas**:

- Password user disimpan **plain-text** (sesuai permintaan awal). Untuk produksi wajib di-hash (`bcrypt`).
- `DB_PASSWORD` dan `JWT_SECRET` ada di Environment Variables Vercel (tidak di kode, tidak di GitHub).
- File `.env` **tidak** ter-commit.
- Database online berisi data uji coba — jangan pakai data pribadi asli.
- Password TiDB yang pernah terekspos di chat **sebaiknya direset**.
