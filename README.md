# 🐾 PetHouse — Full Stack Pet Care Platform

Aplikasi web layanan hewan peliharaan: klinik & vaksinasi, grooming & spa, pet hotel, pet shop, dan breeding.

---

## 🧱 Tech Stack

| Layer | Teknologi |
|---|---|
| **Frontend** | React 18 + TypeScript + Vite + Tailwind CSS |
| **Backend** | Node.js + Express (ESM) |
| **Database** | MySQL 8 |

---

## 📁 Struktur Project

```
pethouse_updated/
├── backend/                    # Express API server
│   ├── api/
│   │   └── index.js            # Entry point Vercel Function
│   ├── src/
│   │   ├── config/             # Koneksi database
│   │   ├── middleware/         # Auth, error handler
│   │   ├── routes/             # 11 modul route (auth, pets, orders, dll)
│   │   ├── utils/              # Helper (generateId)
│   │   └── server.js           # App Express (default export)
│   ├── .env.example            # Template environment
│   ├── vercel.json             # Konfigurasi deploy Vercel (backend)
│   └── package.json
├── pethouse/                   # React frontend
│   ├── src/
│   │   ├── components/         # UI components
│   │   ├── pages/              # Halaman (Home, Clinic, Account, dll)
│   │   ├── services/           # API client per domain
│   │   ├── context/            # Auth, Cart, Notification, Toast
│   │   └── assets/             # Gambar
│   ├── server.js               # Static server produksi (SPA fallback)
│   ├── .env.example
│   ├── vercel.json             # Konfigurasi deploy Vercel (frontend)
│   └── package.json
├── PetHouse_DB_v2.sql          # Schema + seed awal
├── pethouse_local_dump.sql     # Dump lengkap (untuk import ke DB online)
├── DEPLOYMENT.md               # 📘 Panduan deploy step-by-step (Vercel)
└── .gitignore
```

---

## 💻 Menjalankan Secara Lokal

### Prasyarat
- Node.js 20+
- MySQL 8

### 1. Setup Database

```sql
CREATE DATABASE pethouse_db;
```

Import `PetHouse_DB_v2.sql` ke database `pethouse_db` (lewat phpMyAdmin / MySQL Workbench / CLI).

### 2. Setup Backend

```powershell
cd backend
npm install
copy .env.example .env
```

Edit `.env` — sesuaikan `DB_PORT`, `DB_USER`, `DB_PASSWORD` dengan MySQL lokalmu:

```env
DB_HOST=127.0.0.1
DB_PORT=3307
DB_USER=root
DB_PASSWORD=passwordmu
DB_NAME=pethouse_db
```

Jalankan:

```powershell
npm run dev
```

Backend jalan di **http://localhost:4000**

### 3. Setup Frontend

```powershell
cd pethouse
npm install
copy .env.example .env
npm run dev
```

Frontend jalan di **http://localhost:5173**

### 4. Mode Produksi (opsional, untuk tes sebelum deploy)

```powershell
cd pethouse
npm run build
npm run start
```

Frontend produksi jalan di **http://localhost:8080** (memakai `pethouse/server.js`).

---

## 🔑 Akun Demo

| Role | Email | Password |
|---|---|---|
| Customer | `anisa.putri@email.com` | `password123` |
| Customer | `amel.karamel@email.com` | `password123` |
| Kasir/Admin | `budi.prakoso@email.com` | `password123` |

> Password disimpan plain-text (proyek demo). Untuk produksi wajib di-hash.

---

## 🌐 Deploy ke Internet

Ikuti panduan lengkap: **[DEPLOYMENT.md](./DEPLOYMENT.md)**

Target arsitektur:
- **Frontend** → Vercel (`pethouse/`)
- **Backend** → Vercel, Express native (`backend/`)
- **Database** → TiDB Cloud (MySQL-compatible)

Gratis, **tanpa kartu kredit**, dan backend **tidak pernah tidur**.

---

## 📡 API Endpoints

| Method | Endpoint | Keterangan |
|---|---|---|
| `GET` | `/api/health` | Cek status server & database |
| `POST` | `/api/auth/login` | Login |
| `POST` | `/api/auth/register` | Registrasi |
| `GET` | `/api/auth/me` | Profil user aktif |
| `PATCH` | `/api/users/me` | Update profil |
| `GET/POST` | `/api/pets` | List & tambah anabul |
| `PATCH/DELETE` | `/api/pets/:id` | Ubah & hapus anabul |
| `GET` | `/api/products` | Katalog produk |
| `GET/POST` | `/api/cart` | Keranjang |
| `GET/POST` | `/api/orders` | Pesanan |
| `GET` | `/api/clinic/categories` | Katalog layanan klinik |
| `GET` | `/api/clinic/categories/:id/slots` | Slot jadwal |
| `POST` | `/api/clinic/bookings` | Buat booking |
| `POST` | `/api/clinic/bookings/:id/cancel` | Batalkan booking |
| `GET` | `/api/notifications` | Notifikasi user aktif |
| `PATCH` | `/api/notifications/read-all` | Tandai semua dibaca |
| `GET` | `/api/cashier/tickets` | Tiket kasir (staff only) |

---

## ✨ Fitur Utama

- **Reservasi real-time** — slot dokter & anabul otomatis ter-disable jika sudah terisi
- **Cross-service booking** — bisa booking Grooming & Pet Hotel di jam yang sama dengan dokter berbeda
- **Profil anabul** — tambah, ubah, hapus pasien hewan
- **Pembayaran QRIS dummy** — simulasi pembayaran DP & checkout
- **Notifikasi per akun** — terisolasi rapi antar user
- **Dashboard kasir** — kelola tiket & pelunasan
