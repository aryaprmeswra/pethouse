# 🚀 Panduan Deploy PetHouse ke Zeabur (Untuk Pemula)

Panduan lengkap dari nol. Semua di **satu dashboard**: backend, database MySQL, dan frontend.

**Kenapa Zeabur?**
- ✅ **Tidak butuh kartu kredit** — daftar pakai akun GitHub langsung jalan
- ✅ Backend + MySQL + Frontend dalam satu tempat (tidak perlu TiDB Cloud lagi)
- ✅ Otomatis deploy ulang setiap kali kamu `git push`

**Arsitektur akhir:**

```
Teman kamu buka browser
        │
        ▼
┌────────────────────────────── ZEABUR PROJECT ──────────────────────────────┐
│                                                                            │
│  ┌────────────────────┐    ┌────────────────────┐    ┌──────────────────┐  │
│  │ FRONTEND (Vite)    │───▶│ BACKEND (Express)  │───▶│  MySQL 8         │  │
│  │ pethouse.zeabur.app│API │ pethouse-api.       │SQL │  (internal)      │  │
│  │                    │    │ zeabur.app          │    │                  │  │
│  └────────────────────┘    └────────────────────┘    └──────────────────┘  │
│                                                                            │
└────────────────────────────────────────────────────────────────────────────┘
```

> **Catatan penting soal "tidur":** Zeabur free plan mematikan service yang menganggur, lalu membangunkan saat ada request (butuh beberapa detik pertama kali). Di **Langkah 6** kita pasang UptimeRobot gratis supaya backend selalu siap saat demo.

---

## 📋 Urutan Kerja (jangan dibalik)

| # | Langkah | Estimasi |
|---|---------|----------|
| 1 | Upload project ke GitHub | 15 menit |
| 2 | Daftar Zeabur + buat project | 5 menit |
| 3 | Tambah MySQL & import data | 20 menit |
| 4 | Deploy backend | 15 menit |
| 5 | Deploy frontend | 10 menit |
| 6 | Sambungkan CORS + anti-tidur + tes | 15 menit |

Total: **± 80 menit**.

---

# LANGKAH 1 — Upload Project ke GitHub

> Sudah pernah coba? Kalau repo GitHub kamu **sudah ada isinya**, langsung lompat ke **Langkah 2**.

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

> Baris terakhir menghilangkan warning `LF will be replaced by CRLF`.

### 1.3 Buat repository kosong di GitHub

1. Buka **https://github.com/new**
2. **Repository name**: `pethouse`
3. Pilih **Private** (boleh Public juga)
4. **JANGAN** centang "Add a README file" / ".gitignore" / "license" — biarkan kosong
5. Klik **Create repository**
6. Catat URL-nya: `https://github.com/USERNAME-KAMU/pethouse.git`

### 1.4 Push project

```powershell
cd "C:\Users\aryap\Downloads\pethouse_updated\pethouse_updated"
git add .
git commit -m "Initial commit: PetHouse full stack"
git branch -M main
git remote add origin https://github.com/USERNAME-KAMU/pethouse.git
git push -u origin main
```

> Ganti `USERNAME-KAMU` dengan username GitHub kamu.
> Saat `git push` muncul popup login → pilih **"Sign in with your browser"**.

### ✅ Cek berhasil

Refresh halaman GitHub — folder `backend` dan `pethouse` harus muncul.

> **File `.env` TIDAK akan terlihat di GitHub. Itu memang benar** — `.gitignore` mencegah password bocor. Yang ter-upload hanya `.env.example` (contoh tanpa password asli).

---

# LANGKAH 2 — Daftar Zeabur & Buat Project

### 2.1 Daftar

1. Buka **https://zeabur.com**
2. Klik **Sign in / Get Started**
3. Pilih **Continue with GitHub** → klik **Authorize**
4. Kalau diminta verifikasi (kadang muncul untuk akun baru), ikuti instruksinya — biasanya cukup verifikasi email atau ikuti panduan "Community Verification"

> Zeabur free plan **tidak meminta kartu kredit**. Kalau ada halaman yang meminta, **jangan diisi** — cukup tutup / kembali, kamu tidak perlu upgrade apa pun untuk tugas ini.

### 2.2 Buat project

1. Di dashboard, klik **Create Project** (atau **+ New Project**)
2. **Region**: pilih **Singapore** atau yang terdekat dengan Indonesia
3. **Project name**: `pethouse`
4. Klik **Create**

Sekarang kamu punya project kosong. Kita akan isi dengan 3 service.

---

# LANGKAH 3 — Tambah MySQL & Import Data

### 3.1 Tambah service MySQL

1. Di dalam project `pethouse`, klik **Deploy New Service** (atau **Add Service**)
2. Pilih **Databases** → **MySQL**
3. Tunggu ± 1–2 menit sampai status **Running**

### 3.2 Catat kredensial MySQL

1. Klik service **MySQL** yang baru dibuat
2. Buka tab **Variables** (atau **Connection**)
3. Kamu akan lihat variabel seperti:

| Variabel | Contoh nilai |
|---|---|
| `MYSQL_HOST` | `mysql.zeabur.internal` |
| `MYSQL_PORT` | `3306` |
| `MYSQL_USERNAME` | `root` |
| `MYSQL_PASSWORD` | `aBcD1234xyz...` |
| `MYSQL_DATABASE` | `zeabur` |

> **Nama variabel mengikuti nama service.** Kalau service-nya kamu beri nama `mysql`, variabelnya `MYSQL_*`. Kalau nanti kamu rename jadi `db`, variabelnya jadi `DB_*`.

### 3.3 Aktifkan akses publik MySQL (untuk import data)

Supaya bisa import file SQL dari laptop, MySQL perlu bisa diakses dari luar:

1. Masih di service **MySQL** → buka tab **Networking** (atau **Domains**)
2. Cari bagian **Public Networking** / **Ports**
3. Klik **Generate Domain** atau **Expose Port** untuk port **3306 (TCP)**
4. Zeabur akan memberi:
   - **Host**: sesuatu seperti `mysql.zeabur.app` atau `xxx.zeabur.app`
   - **Port**: angka acak seperti `31234`

> ⚠️ Catat **host + port publik** ini. Port-nya **bukan 3306** — Zeabur memberi port acak untuk keamanan.
> Setelah import selesai, kamu **boleh** mematikan akses publik ini (lebih aman), karena backend mengakses MySQL lewat jaringan internal.

### 3.4 Buat database `pethouse_db`

Buka PowerShell di folder project, lalu jalankan (ganti nilai `<...>`):

```powershell
mysql -h <PUBLIC_HOST> -P <PUBLIC_PORT> -u root -p --execute="CREATE DATABASE IF NOT EXISTS pethouse_db;"
```

Contoh nyata:

```powershell
mysql -h mysql.zeabur.app -P 31234 -u root -p --execute="CREATE DATABASE IF NOT EXISTS pethouse_db;"
```

Ketik password MySQL (dari `MYSQL_PASSWORD`) saat diminta → Enter.
Tidak ada output apa-apa = **sukses** ✅

> **Penting:** password **tidak** ikut diketik di command — biarkan `-p` yang meminta. Ini supaya password tidak tersimpan di riwayat PowerShell.

### 3.5 Import struktur + data

```powershell
cd "C:\Users\aryap\Downloads\pethouse_updated\pethouse_updated"
mysql -h <PUBLIC_HOST> -P <PUBLIC_PORT> -u root -p pethouse_db --execute="source pethouse_local_dump.sql"
```

Contoh nyata:

```powershell
mysql -h mysql.zeabur.app -P 31234 -u root -p pethouse_db --execute="source pethouse_local_dump.sql"
```

Tunggu ± 10–60 detik. Tidak ada error = **berhasil**.

> **Kenapa pakai `--execute="source ..."` dan bukan `< file.sql`?**
> PowerShell tidak mendukung operator `<`. Perintah `source` dibaca oleh `mysql` sendiri, jadi aman dan tidak perlu `cmd /c`.

### 3.6 Verifikasi

```powershell
mysql -h <PUBLIC_HOST> -P <PUBLIC_PORT> -u root -p pethouse_db --execute="SELECT COUNT(*) AS tabel FROM information_schema.tables WHERE table_schema='pethouse_db'; SELECT COUNT(*) AS users FROM users; SELECT COUNT(*) AS produk FROM products;"
```

Target hasil:
- `tabel` = **23**
- `users` = **6** (5 akun demo + 1 akun uji)
- `produk` = sesuai data lokalmu

> Kalau error `Unknown collation 'utf8mb4_0900_ai_ci'`: MySQL Zeabur versinya 8.0, jadi seharusnya aman. Kalau tetap muncul, kabari aku — aku buatkan versi dump dengan collation `utf8mb4_general_ci`.

---

# LANGKAH 4 — Deploy Backend

### 4.1 Tambah service backend

1. Di project `pethouse`, klik **Deploy New Service**
2. Pilih **GitHub**
3. Kalau muncul **Configure GitHub** → klik, lalu izinkan Zeabur mengakses repo `pethouse`
4. Cari dan pilih repo **`pethouse`** → klik **Import** / **Deploy**

Zeabur akan mulai menganalisis repo. **Tunggu sebentar, jangan klik apa pun dulu** — kita perlu set Root Directory karena repo ini berisi 2 aplikasi (monorepo).

### 4.2 Set Root Directory ke `backend`

1. Klik service yang baru dibuat → rename jadi **`pethouse-api`** (klik nama service, atau menu ⋯ → Rename)
2. Buka tab **Settings**
3. Scroll ke **Root Directory** → isi: `backend`
4. Klik **Save**

Deploy akan otomatis jalan ulang. Tunggu sampai status **Running**.

### 4.3 Isi Environment Variables

1. Buka tab **Variables** pada service `pethouse-api`
2. Klik **Edit as Raw** (supaya bisa paste sekaligus)
3. Paste isi berikut — **ganti bagian yang ditandai**:

```env
PORT=4000
DB_HOST=${MYSQL_HOST}
DB_PORT=${MYSQL_PORT}
DB_USER=${MYSQL_USERNAME}
DB_PASSWORD=${MYSQL_PASSWORD}
DB_NAME=pethouse_db
DB_SSL=false
JWT_SECRET=GANTI-DENGAN-TEKS-ACAK-PANJANG-DISINI
JWT_EXPIRES_IN=7d
FRONTEND_ORIGIN=http://localhost:5173
```

4. Klik **Save**

**Penjelasan tiap baris:**

| Variabel | Kenapa |
|---|---|
| `DB_HOST=${MYSQL_HOST}` | Zeabur otomatis mengisi dengan host MySQL internal. **Jangan pakai host publik** — lebih lambat dan kurang aman |
| `DB_SSL=false` | Koneksi internal Zeabur sudah aman, tidak perlu TLS |
| `JWT_SECRET` | **WAJIB diganti.** Ketik teks acak, mis. `pethouse-prod-8f3k2j9x7q1m5n3p` |
| `FRONTEND_ORIGIN` | Sementara `localhost` dulu. Nanti diperbarui di **Langkah 6** setelah frontend punya domain |

> **Kalau nama service MySQL-mu bukan `mysql`**, sesuaikan. Contoh: service-nya bernama `db` → tulis `${DB_HOST}`, `${DB_PORT}`, `${DB_USERNAME}`, `${DB_PASSWORD}`.
>
> **Cara cek:** di tab Variables service backend, kamu bisa melihat variabel yang tersedia dari service lain. Kalau `MYSQL_HOST` tidak ada di daftar, berarti nama service MySQL-mu berbeda.

### 4.4 Buat domain publik untuk backend

1. Buka tab **Networking** (atau **Domains**)
2. Klik **Generate Domain**
3. Ketik nama yang kamu mau, mis. `pethouse-api` → hasilnya `pethouse-api.zeabur.app`
4. Klik **Generate** / **Save**

**Catat URL backend ini.** Nanti dipakai di Langkah 5.

### 4.5 Tes backend

Buka di browser:

```
https://pethouse-api.zeabur.app/api/health
```

Harus muncul:

```json
{ "status": "ok", "database": "connected", "time": "..." }
```

Coba juga root-nya: `https://pethouse-api.zeabur.app/` → harus muncul `{"name":"PetHouse API","status":"running",...}`

> **Kalau muncul `{"status":"degraded","database":"unavailable"}`:**
> 1. Buka tab **Logs** di service backend, lihat pesan error-nya
> 2. Kemungkinan besar nama variabel MySQL salah (`MYSQL_HOST` vs `DB_HOST`)
> 3. Cek juga `DB_NAME=pethouse_db` sudah benar (bukan `zeabur`)
> 4. Setelah perbaiki variabel, klik **Redeploy**

---

# LANGKAH 5 — Deploy Frontend

### 5.1 Tambah service frontend

1. Di project `pethouse`, klik **Deploy New Service**
2. Pilih **GitHub** → pilih repo **`pethouse`** lagi → **Import**
3. Rename service jadi **`pethouse-web`**
4. Buka tab **Settings** → **Root Directory** → isi `pethouse` → **Save**

### 5.2 Isi Environment Variables

1. Tab **Variables** → **Edit as Raw**
2. Paste (ganti dengan URL backend kamu dari Langkah 4.4):

```env
VITE_API_BASE_URL=https://pethouse-api.zeabur.app/api
```

3. Klik **Save**

> ⚠️ **Jangan lupa `/api` di belakangnya.** Salah satu error paling umum adalah lupa menambahkan `/api`.
>
> ⚠️ Variabel `VITE_*` ditanam saat **build**, bukan saat runtime. Kalau kamu ubah nilainya, **wajib redeploy** service frontend.

### 5.3 Buat domain publik untuk frontend

1. Tab **Networking** / **Domains**
2. Klik **Generate Domain**
3. Ketik `pethouse` → hasilnya `pethouse.zeabur.app`
4. Simpan

**Catat URL frontend ini.** Ini link yang nanti kamu bagikan ke teman-temanmu.

### 5.4 Tes

Buka `https://pethouse.zeabur.app` — halaman beranda PetHouse harus muncul.

> **Kalau halaman blank/putih:** buka DevTools (F12) → tab **Console**. Kalau ada error CORS, itu normal sekarang — kita perbaiki di Langkah 6.

---

# LANGKAH 6 — Sambungkan Semuanya

### 6.1 Update CORS di backend

Backend belum mengizinkan domain frontend. Perbaiki:

1. Buka service **`pethouse-api`** → tab **Variables**
2. Edit `FRONTEND_ORIGIN` menjadi:

```
https://pethouse.zeabur.app,http://localhost:5173
```

> Ganti dengan URL frontend kamu yang sebenarnya. `localhost:5173` tetap disimpan agar development lokal masih jalan.

3. Klik **Save** → Zeabur otomatis redeploy (± 2 menit)

**Aturan penulisan (sering jadi penyebab error):**
- ✅ Protokol lengkap: `https://pethouse.zeabur.app`
- ❌ Jangan ada garis miring di akhir: `https://pethouse.zeabur.app/`
- ❌ Jangan ada spasi di awal/akhir
- ✅ Boleh lebih dari satu, pisahkan dengan koma **tanpa spasi**

### 6.2 Pasang anti-tidur (UptimeRobot)

Zeabur free plan mematikan service yang menganggur. Supaya demo tidak lambat:

1. Buka **https://uptimerobot.com** → daftar gratis (tidak butuh kartu)
2. Klik **Add New Monitor**
3. **Monitor Type**: `HTTP(s)`
4. **Friendly Name**: `PetHouse API`
5. **URL**: `https://pethouse-api.zeabur.app/api/health`
6. **Monitoring Interval**: `5 minutes`
7. Klik **Create Monitor**

> Lakukan hal yang sama untuk frontend (`https://pethouse.zeabur.app`) supaya keduanya tidak tidur.

### 6.3 Tes lengkap

Buka `https://pethouse.zeabur.app` dan cek satu per satu:

- [ ] Halaman beranda tampil (gambar & teks muncul)
- [ ] Klik **Login** → masuk dengan `anisa.putri@email.com` / `password123`
- [ ] Buka **Profil** → data anabul muncul
- [ ] Coba **Ubah profil** → simpan → data berubah
- [ ] Tambah anabul baru → muncul di daftar
- [ ] Hapus anabul tersebut → hilang dari daftar
- [ ] Buka **Klinik** → pilih tanggal → slot jam muncul
- [ ] Lakukan **reservasi** → kode booking keluar + QR pembayaran tampil
- [ ] Buka **Notifikasi** → hanya notifikasi akun ini
- [ ] **Daftar akun baru** → notifikasi bersih (hanya 1 pesan sambutan)
- [ ] Refresh halaman saat di `/profil` → **tidak 404** (routing tetap jalan)
- [ ] Buka **Pet Shop** → produk muncul dari database

Kalau semua ✅ — **selesai!** Bagikan `https://pethouse.zeabur.app` ke teman-temanmu.

---

# 🔧 Troubleshooting

### Halaman blank / putih

1. Tekan **F12** → tab **Console** → baca error
2. Kalau `blocked by CORS policy` → ulangi **Langkah 6.1**
3. Kalau `Failed to fetch` → `VITE_API_BASE_URL` salah, atau backend mati. Tes `/api/health` di browser
4. Kalau error `404` pada file `/assets/index-xxxx.js` → deploy frontend belum selesai. Tunggu & refresh
5. Setelah mengubah `VITE_API_BASE_URL` → **wajib Redeploy** frontend

### Login gagal terus (padahal password benar)

- Buka `/api/health` — kalau `degraded`, database tidak terhubung
- Cek variabel `DB_HOST` dkk. merujuk ke nama service MySQL yang benar
- Cek `DB_NAME=pethouse_db` (bukan `zeabur`)

### `{"status":"degraded","database":"unavailable"}`

Buka **Logs** service backend. Penyebab umum:
- `DB_HOST` merujuk nama service yang salah
- MySQL belum status **Running**
- Password MySQL berubah (kalau kamu reset) → update `DB_PASSWORD`

### 404 saat refresh halaman (mis. buka `/profil` langsung)

Project ini sudah dilengkapi `pethouse/server.js` yang mengembalikan `index.html` untuk semua route React Router. Kalau masih 404:
- Pastikan `pethouse/server.js` ikut ter-push ke GitHub
- Pastikan `package.json` frontend punya `"start": "node server.js"`
- Pastikan Root Directory service frontend = `pethouse`

### Deploy gagal: "no start command found" / build error

- Backend: pastikan **Root Directory** = `backend`
- Frontend: pastikan **Root Directory** = `pethouse`
- Buka tab **Logs**, cari baris error paling atas

### Frontend build gagal `tsc: not found`

`tsc` ada di `devDependencies`. Kalau Zeabur menjalankan `npm install --production`, TypeScript tidak terpasang. Solusi: pastikan tidak ada env var `NODE_ENV=production` di service frontend.

### Import SQL error `Unknown collation`

Kabari aku — aku buatkan versi dump dengan `utf8mb4_general_ci`.

### Import SQL error `Access denied`

- Pastikan pakai `-u root` dan password `MYSQL_PASSWORD` (bukan password MySQL lokal!)
- Pastikan host/port yang dipakai adalah **yang publik** (dari Langkah 3.3)

### Service tiba-tiba tidur saat demo

UptimeRobot belum aktif, atau interval-nya terlalu lama. Set ke **5 minutes** dan pastikan status monitor **Up**.

### Mau lihat log real-time

Service → tab **Logs**. Ini sumber informasi paling berguna saat ada masalah.

---

# 📝 Ringkasan URL

| Layanan | URL |
|---|---|
| **Website (bagikan ini ke teman)** | `https://pethouse.zeabur.app` |
| **API backend** | `https://pethouse-api.zeabur.app/api` |
| **Health check** | `https://pethouse-api.zeabur.app/api/health` |
| **Dashboard Zeabur** | `https://zeabur.com/projects` |

---

# 🔄 Cara Update Setelah Ada Perubahan Kode

Setiap kali kamu ubah kode:

```powershell
cd "C:\Users\aryap\Downloads\pethouse_updated\pethouse_updated"
git add .
git commit -m "Update fitur XYZ"
git push
```

Zeabur akan **otomatis** build & deploy ulang service yang berubah. Tunggu 2–3 menit, refresh browser.

> Zeabur mendeteksi perubahan per-folder. Kalau kamu ubah `backend/`, hanya backend yang redeploy. Kalau ubah `pethouse/`, hanya frontend.

---

# 📌 Catatan Keamanan

Ini proyek **demo/tugas**, jadi ada beberapa hal yang disederhanakan:

- Password user disimpan **plain-text** (sesuai permintaan awal). Untuk produksi nyata wajib di-hash (`bcrypt`).
- `DB_PASSWORD` dan `JWT_SECRET` ada di Variables Zeabur (aman, tidak di kode, tidak di GitHub).
- File `.env` **tidak** ter-commit ke GitHub.
- Setelah import SQL selesai, **matikan akses publik MySQL** (Langkah 3.3) — backend tetap bisa akses lewat jaringan internal.
- Database online berisi data uji coba, jangan pakai data pribadi asli.
