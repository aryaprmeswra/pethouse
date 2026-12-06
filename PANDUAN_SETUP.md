# PetHouse v2: Panduan Setup & Menjalankan

## 1. Database

Database: **`pethouse_db`** di MySQL port **3307**.
File skrip: **`PetHouse_DB_v2.sql`** (sudah di-import).

Status import:

- 23 tabel aktif
- 576 slot klinik siap pakai (22 Nov - 15 Des 2026)
- 8 produk terdaftar
- 5 paket layanan klinik/grooming/boarding

---

## 2. Akun Demo Bawaan

Password semua akun: **`password123`**

| Email                    | Role       | Nama           | Akses Halaman                     |
| ------------------------ | ---------- | -------------- | --------------------------------- |
| `admin@pethouse.com`     | `admin`    | Admin PetHouse | Semua + `/admin`, `/kasir`        |
| `cashier@pethouse.com`   | `cashier`  | Kasir PetHouse | Semua + `/kasir`                  |
| `anisa.putri@email.com`  | `customer` | Anisa Putri    | Customer (Akun, Booking, Belanja) |
| `budi.prakoso@email.com` | `customer` | Budi Prakr                          |

---

## 3. Konfigurasi Backend (`backend/.env`)

```env
PORT=4000
FRONTEND_ORIGIN=http://localhost:5173

DB_HOST=127.0.0.1
DB_PORT=3307
DB_USER=root
DB_PASSWORD=pram4848
DB_NAME=pethouse_db

JWT_SECRET=pethouse-secret-key-2026
JWT_EXPIRES_IN=7d
```

---

## 4. Cara Menjalankan Aplikasi

Buka dua terminal terpisah:

### Terminal 1: Backend

```bash
cd backend
npm run dev
```

Berjalan di: `http://localhost:4000`
Health check: `http://localhost:4000/api/health`

### Terminal 2: Frontend

```bash
cd pethouse
npm run dev
```

Berjalan di: `http://localhost:5173`
Buka browser ke `http://localhost:5173`.
