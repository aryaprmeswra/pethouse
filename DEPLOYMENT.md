# 🚀 Panduan Deploy PetHouse (Untuk Pemula)

Panduan lengkap dari nol: upload ke GitHub → database online → backend online → frontend online.

**Arsitektur akhir:**

```
Teman kamu buka browser
        │
        ▼
┌───────────────────┐      ┌────────────────────┐      ┌──────────────────┐
│  VERCEL           │─────▶│  RENDER            │─────▶│  TiDB CLOUD      │
│  (Frontend React) │ API  │  (Backend Express) │ SQL  │  (MySQL Online)  │
└───────────────────┘      └────────────────────┘      └──────────────────┘
   pethouse.vercel.app        pethouse-api.onrender.com    gateway01...tidbcloud.com
```

Semua **gratis**, tidak perlu kartu kredit.

---

## 📋 Urutan Kerja (jangan dibalik)

| # | Langkah | Estimasi |
|---|---------|----------|
| 1 | Upload project ke GitHub | 15 menit |
| 2 | Buat database online di TiDB Cloud | 20 menit |
| 3 | Deploy backend ke Render | 15 menit |
| 4 | Deploy frontend ke Vercel | 10 menit |
| 5 | Sambungkan domain & tes | 10 menit |

---

# LANGKAH 1 — Upload Project ke GitHub

### 1.1 Install Git (kalau belum ada)

Buka PowerShell, ketik:

```powershell
git --version
```

- Kalau muncul versi (mis. `git version 2.43.0`) → sudah terpasang, lanjut ke 1.2.
- Kalau muncul error → download di **https://git-scm.com/download/win**, install (klik Next terus), lalu **tutup dan buka ulang PowerShell**.

### 1.2 Set identitas Git (sekali saja)

```powershell
git config --global user.name "Nama Kamu"
git config --global user.email "email@kamu.com"
```

### 1.3 Buat repository kosong di GitHub

1. Buka **https://github.com/new**
2. **Repository name**: `pethouse`
3. Pilih **Private** (boleh juga Public)
4. **JANGAN** centang "Add a README file", "Add .gitignore", atau "Choose a license" — biarkan kosong semua
5. Klik **Create repository**
6. Di halaman berikutnya akan muncul URL seperti:
   `https://github.com/username-kamu/pethouse.git`
   → **Catat URL ini**, nanti dipakai.

### 1.4 Push project dari laptop

Buka PowerShell, masuk ke folder project:

```powershell
cd "C:\Users\aryap\Downloads\pethouse_updated\pethouse_updated"
```

Lalu jalankan satu per satu:

```powershell
git init
git add .
git commit -m "Initial commit: PetHouse full stack"
git branch -M main
git remote add origin https://github.com/USERNAME-KAMU/pethouse.git
git push -u origin main
```

> Ganti `USERNAME-KAMU` dengan username GitHub kamu.

**Saat `git push`, akan muncul popup login GitHub.** Pilih "Sign in with your browser" dan izinkan.

### ✅ Cek berhasil

Refresh halaman GitHub kamu — semua folder (`backend`, `pethouse`, dll.) harus muncul.

> **PENTING:** file `.env` TIDAK akan terlihat di GitHub. Itu memang benar — file `.gitignore` sudah mengaturnya agar password tidak bocor. Yang ter-upload hanya `.env.example` (contoh tanpa password asli).

---

# LANGKAH 2 — Buat Database Online di TiDB Cloud

### 2.1 Daftar

1. Buka **https://tidbcloud.com**
2. Klik **Start for Free** → **Sign in with GitHub** (paling cepat)
3. Verifikasi email kalau diminta

### 2.2 Buat cluster

1. Klik **Create Cluster** / **Create Starter**
2. Pilih **TiDB Cloud Starter** (yang gratis)
3. **Region**: pilih **Singapore** (paling dekat Indonesia)
4. **Cluster Name**: `pethouse`
5. Klik **Create**

Tunggu ± 1–3 menit sampai status **Active**.

### 2.3 Ambil kredensial koneksi

1. Klik cluster `pethouse` → tab **Connect**
2. Pilih **General** / **MySQL CLI**
3. Catat 4 informasi ini:

| Yang dicatat | Contoh nilai |
|---|---|
| **Host** | `gateway01.ap-southeast-1.prod.aws.tidbcloud.com` |
| **Port** | `4000` |
| **User** | `3Xk9aBcDeFgHiJk.root` |
| **Password** | `a1b2c3d4e5f6g7h8` (klik "Generate Password" kalau belum ada) |

> ⚠️ **Simpan password ini sekarang.** Kalau hilang harus generate ulang.

### 2.4 Buat database `pethouse_db`

Di halaman Connect, klik **Open SQL Editor** (atau tab **SQL Editor**), lalu jalankan:

```sql
CREATE DATABASE IF NOT EXISTS pethouse_db;
```

Klik **Run**. Harus muncul "Query OK".

### 2.5 Import struktur + data

1. Di SQL Editor, klik tombol **Import** (ikon upload) — atau buka tab **Data** → **Import**
2. Pilih database `pethouse_db`
3. Upload file **`pethouse_local_dump.sql`** (ada di folder project kamu)
4. Klik **Import** / **Run**

Tunggu sampai selesai. Verifikasi dengan query:

```sql
USE pethouse_db;
SHOW TABLES;
SELECT COUNT(*) FROM users;
SELECT COUNT(*) FROM products;
```

Harus muncul **23 tabel** dan jumlah baris sesuai data lokalmu.

> **Kalau import gagal karena `DEFINER` atau `FOREIGN KEY`:**
> Lihat bagian [Troubleshooting](#-troubleshooting) di bawah.

---

# LANGKAH 3 — Deploy Backend ke Render

### 3.1 Daftar

1. Buka **https://render.com**
2. Klik **Get Started** → **GitHub** → **Authorize Render**
3. Saat diminta memilih repo, beri akses ke repo `pethouse`

### 3.2 Buat Web Service

1. Klik **New +** → **Web Service**
2. Pilih repo **`pethouse`**
3. Isi form:

| Field | Isi |
|---|---|
| **Name** | `pethouse-api` |
| **Region** | `Singapore` |
| **Branch** | `main` |
| **Root Directory** | `backend` |
| **Runtime** | `Node` |
| **Build Command** | `npm install` |
| **Start Command** | `npm start` |
| **Instance Type** | `Free` |

4. Scroll ke bawah → **Advanced** → **Add Environment Variable**, isi satu per satu:

| Key | Value |
|---|---|
| `NODE_VERSION` | `22.14.0` |
| `DB_HOST` | *(host TiDB dari langkah 2.3)* |
| `DB_PORT` | `4000` |
| `DB_USER` | *(user TiDB dari langkah 2.3)* |
| `DB_PASSWORD` | *(password TiDB dari langkah 2.3)* |
| `DB_NAME` | `pethouse_db` |
| `DB_SSL` | `true` |
| `JWT_SECRET` | *(ketik teks acak panjang, mis. `pethouse-prod-8f3k2j9x7q1m5n`)* |
| `JWT_EXPIRES_IN` | `7d` |
| `FRONTEND_ORIGIN` | `http://localhost:5173` *(nanti diperbarui)* |

5. Klik **Create Web Service**
6. Tunggu build ± 3–5 menit sampai status **Live**

### 3.3 Tes backend

Buka di browser:

```
https://pethouse-api.onrender.com/api/health
```

Harus muncul:

```json
{ "status": "ok", "database": "connected", "time": "..." }
```

> **Kalau muncul `{"status":"degraded","database":"unavailable"}`** → kredensial DB salah. Cek ulang langkah 3.2 (terutama `DB_SSL=true` dan `DB_PORT=4000`).

### 3.4 Cegah backend "tidur" (opsional tapi disarankan)

Render free mematikan server setelah 15 menit idle. Supaya demo tidak lambat:

1. Buka **https://uptimerobot.com** → daftar gratis
2. Klik **Add New Monitor**
3. **Monitor Type**: `HTTP(s)`
4. **Friendly Name**: `PetHouse API`
5. **URL**: `https://pethouse-api.onrender.com/api/health`
6. **Monitoring Interval**: `5 minutes`
7. Klik **Create Monitor**

Selesai — sekarang backend selalu siap.

---

# LANGKAH 4 — Deploy Frontend ke Vercel

### 4.1 Daftar

1. Buka **https://vercel.com**
2. Klik **Sign Up** → **Continue with GitHub** → authorize

### 4.2 Import project

1. Klik **Add New...** → **Project**
2. Cari repo **`pethouse`** → klik **Import**

### 4.3 Konfigurasi

| Field | Isi |
|---|---|
| **Framework Preset** | `Vite` (biasanya terdeteksi otomatis) |
| **Root Directory** | Klik **Edit** → pilih `pethouse` |
| **Build Command** | `npm run build` |
| **Output Directory** | `dist` |

Lalu buka **Environment Variables**, tambahkan:

| Key | Value |
|---|---|
| `VITE_API_BASE_URL` | `https://pethouse-api.onrender.com/api` |

Klik **Deploy**. Tunggu ± 2 menit.

### 4.4 Catat URL frontend

Setelah selesai, kamu dapat URL seperti:

```
https://pethouse-abc123.vercel.app
```

**Atau** (lebih rapi) ubah namanya:

1. Project → **Settings** → **Domains**
2. Ketik `pethouse` → hasilnya `pethouse.vercel.app`

---

# LANGKAH 5 — Sambungkan Semuanya

### 5.1 Update CORS di Render

Frontend sekarang punya URL, tapi backend belum mengizinkannya. Perbaiki:

1. Buka dashboard **Render** → service `pethouse-api`
2. Tab **Environment**
3. Edit `FRONTEND_ORIGIN` menjadi:

```
https://pethouse.vercel.app,http://localhost:5173
```

> Ganti dengan URL Vercel kamu yang sebenarnya. Bagian `localhost:5173` tetap disimpan agar development lokal masih jalan.

4. Klik **Save Changes** → Render otomatis redeploy (± 2 menit)

### 5.2 Tes lengkap

Buka `https://pethouse.vercel.app` dan cek:

- [ ] Halaman beranda tampil
- [ ] Klik **Login** → masuk dengan `anisa.putri@email.com` / `password123`
- [ ] Buka **Profil** → data anabul muncul
- [ ] Coba **Ubah profil** → cek tersimpan
- [ ] Buka **Klinik** → pilih tanggal → slot muncul
- [ ] Lakukan **reservasi** → kode booking keluar
- [ ] Buka **Notifikasi** → hanya notifikasi akun ini
- [ ] **Daftar akun baru** → notifikasi bersih (hanya 1 sambutan)

Kalau semua ✅, **selesai!** Bagikan link Vercel ke teman-temanmu.

---

# 🔧 Troubleshooting

### Import SQL gagal di TiDB

**Gejala:** error `DEFINER`, `1273 Unknown collation`, atau `Cannot add foreign key constraint`

**Solusi:** file dump yang disiapkan sudah bersih (tanpa procedure & tanpa `DEFINER`). Kalau tetap gagal, jalankan di SQL Editor sebelum import:

```sql
SET FOREIGN_KEY_CHECKS = 0;
```

Lalu import ulang, dan setelahnya:

```sql
SET FOREIGN_KEY_CHECKS = 1;
```

### Error CORS di browser (`blocked by CORS policy`)

**Penyebab:** `FRONTEND_ORIGIN` di Render belum memuat URL Vercel.

**Solusi:** ulangi **Langkah 5.1**. Pastikan:
- Tidak ada spasi di awal/akhir
- Tidak ada garis miring `/` di akhir
- Protokol `https://` ditulis lengkap

### Frontend blank / putih

**Cek 1:** buka DevTools (F12) → tab Console → lihat error.
**Cek 2:** pastikan `VITE_API_BASE_URL` di Vercel = URL Render + `/api`.
**Cek 3:** setelah ubah env var di Vercel, **wajib redeploy** (Deployments → ... → Redeploy).

### Halaman 404 saat refresh (mis. buka `/profil` langsung)

**Penyebab:** file `vercel.json` tidak ter-upload.

**Solusi:** pastikan `vercel.json` ada di folder `pethouse/` dan sudah ter-push ke GitHub.

### Backend lambat saat pertama dibuka

Normal di Render free (cold start 30–50 detik). Pasang UptimeRobot (**Langkah 3.4**).

### Lupa password TiDB

Buka TiDB Cloud → cluster → **Connect** → **Reset Password**.

---

# 📝 Ringkasan URL yang Akan Kamu Punya

| Layanan | URL |
|---|---|
| Website (bagikan ini ke teman) | `https://pethouse.vercel.app` |
| API backend | `https://pethouse-api.onrender.com/api` |
| Health check | `https://pethouse-api.onrender.com/api/health` |
| Dashboard Render | `https://dashboard.render.com` |
| Dashboard Vercel | `https://vercel.com/dashboard` |
| Dashboard TiDB | `https://tidbcloud.com` |

---

# 🔄 Cara Update Setelah Ada Perubahan Kode

Setiap kali kamu ubah kode:

```powershell
cd "C:\Users\aryap\Downloads\pethouse_updated\pethouse_updated"
git add .
git commit -m "Update fitur XYZ"
git push
```

Vercel dan Render akan **otomatis** build & deploy ulang. Tidak perlu klik apa pun. Tunggu 2–3 menit, refresh browser.

---

# 📌 Catatan Keamanan

Ini proyek **demo/tugas**, jadi ada beberapa hal yang disederhanakan:

- Password user disimpan **plain-text** (sesuai permintaan awal). Untuk produksi nyata, wajib di-hash (mis. `bcrypt`).
- `DB_PASSWORD` dan `JWT_SECRET` ada di env var platform (aman, tidak di kode).
- File `.env` **tidak** ter-commit ke GitHub (aman).
- Database online berisi **data uji coba**, jangan pakai data pribadi asli.
