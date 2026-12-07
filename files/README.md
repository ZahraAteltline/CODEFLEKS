# Dokumentasi API CODEFLEKS (Postman)

REST API backend CODEFLEKS (Go, Gin, GORM, MySQL). Semua endpoint berada di bawah `/api`, kecuali health check `GET /`.

## Isi folder

| Berkas | Fungsi |
|---|---|
| `CODEFLEKS.postman_collection.json` | Koleksi Postman v2.1: 21 request, contoh respons, dan skrip test |
| `CODEFLEKS.local.postman_environment.json` | Environment lokal (`base_url`, akun admin, kode guru) |
| `README.md` | Panduan ini |

## Cara memakai

1. Jalankan backend (`go run .` di `codefleks_backend/codefleks-api`). Server berjalan di `http://localhost:3000`.
2. Di Postman: **Import** kedua berkas JSON, lalu pilih environment **CODEFLEKS - Local**.
3. Isi `admin_password` di environment (nilai `ADMIN_PASSWORD` di `.env`, atau kata sandi acak yang dicetak sekali di log server saat pertama jalan). Isi `guru_code` bila `GURU_CODE` diatur.
4. Jalankan urut: **Register siswa**, **Register guru**, lalu **Login siswa / guru / admin**. Skrip test menyimpan token ke `token`, `token_siswa`, `token_guru`, `token_admin`.
5. Semua request lain memakai `Authorization: Bearer {{token}}`. Untuk menguji peran lain, salin nilai `token_guru` atau `token_admin` ke `token`, atau login ulang dengan peran tersebut.

## Autentikasi dan peran

- Token JWT HS256, masa berlaku 24 jam, dikirim lewat header `Authorization: Bearer <token>`.
- Tanpa token atau token salah: `401` (`Token tidak ditemukan` / `Token tidak valid atau kedaluwarsa`).
- Peran tidak cukup: `403` (`Akses ditolak`).
- Registrasi hanya menerima peran `siswa` atau `guru`. Akun `admin` dibuat seeder dari `ADMIN_EMAIL` dan `ADMIN_PASSWORD`.

## Daftar endpoint

| Metode dan path | Akses | Fungsi |
|---|---|---|
| `GET /` | Publik | Health check |
| `POST /api/auth/register` | Publik | Daftar akun siswa atau guru |
| `POST /api/auth/login` | Publik | Login, menerima token |
| `GET /api/users/me` | Login | Profil sendiri |
| `PUT /api/users/me` | Login | Ubah username, password, avatar, gender |
| `GET /api/users/me/badges` | Login | Badge yang diraih |
| `GET /api/levels` | Login | Daftar level 1 sampai 6 dengan status |
| `GET /api/learn/lessons` | Login | Bab selesai, level terbuka, status `LOCK_LEVELS` |
| `POST /api/learn/lessons/check` | Login | Periksa kode bab (tanpa menyimpan) |
| `POST /api/learn/lessons/complete` | Login | Selesaikan bab, 20 XP sekali per bab |
| `GET /api/learn/path` | Login | Jalur belajar lengkap (level, materi, tantangan) |
| `GET /api/challenges/:id` | Login | Detail tantangan |
| `POST /api/learn/challenges/:id/submit` | Login | Kirim jawaban tantangan |
| `GET /api/leaderboard` | Login | Top 20 siswa menurut XP |
| `GET /api/users` | Guru, Admin | Daftar pengguna |
| `GET /api/learn/students` | Guru, Admin | Progres siswa (masih stub) |
| `PUT /api/users/:id/role` | Admin | Ubah peran pengguna |
| `DELETE /api/users/:id` | Admin | Hapus pengguna |

## Format respons

Sukses membungkus hasil di `data` (atau `message` untuk aksi tanpa data):

```json
{ "data": { "already_done": false, "xp_earned": 20, "new_badge": "", "level_completed": false } }
```

Galat selalu berbentuk:

```json
{ "error": "Level ini masih terkunci. Selesaikan level sebelumnya dulu." }
```

## Kode status

| Kode | Contoh kondisi |
|---|---|
| 200, 201 | Berhasil (201 untuk registrasi) |
| 400 | Validasi gagal (email tidak valid, password < 6, kode kosong atau > 30.000 karakter) |
| 401 | Token hilang atau tidak valid, email atau password salah |
| 403 | Kode guru salah, level terkunci (siswa), rute guru/admin diakses siswa |
| 404 | Bab, tantangan, atau pengguna tidak ditemukan |
| 409 | Username atau email sudah dipakai |
| 422 | `lessons/complete` dipanggil saat kode belum lulus validasi |
| 500 | Kegagalan server (hash, token, database) |

## Aturan validasi kode

`check`, `complete`, dan `submit` memakai validator berbasis aturan JSON di server. Jenis aturan: `must_change`, `must_have`, `min_count`, `min_total`, `css_has`, `css_contains`, `contains`, `contains_any`, `regex`. Hasilnya berupa daftar `results` berisi `{ "label": "...", "ok": true|false }`. Aturan dan `starter_hash` tidak dikirim ke klien.

## Catatan perilaku yang perlu diketahui

- **Penguncian level**: hanya berlaku untuk peran `siswa` pada endpoint bab dan `GET /challenges/:id`. Dikendalikan `LOCK_LEVELS` (bawaan `true`). `POST /learn/challenges/:id/submit` tidak mengecualikan guru.
- **Syarat selesai bab**: frontend mewajibkan video selesai, kode lulus, dan kuis 100%. Server hanya memeriksa kode, jadi memanggil `complete` langsung dari Postman dengan kode valid sudah memberi XP.
- **Idempotensi XP**: memanggil `complete` ulang pada bab yang sama mengembalikan `already_done: true` dan `xp_earned: 0`.
- **Endpoint belum dipakai UI**: `GET /levels`, `GET /learn/path`, `GET /challenges/:id`, dan `POST /learn/challenges/:id/submit` ada di backend tetapi tidak dipanggil frontend saat ini.
- **`GET /learn/students`** masih stub (hanya `message`), sehingga kolom Progres Bab di halaman pengguna tampil `-`.
- **Batas ukuran**: `code` maksimal 30.000 karakter.
- **Variabel `.env` backend**: `JWT_SECRET` wajib (min 32 karakter, server menolak start bila kosong), opsional `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `GURU_CODE`, `LOCK_LEVELS`, `CORS_ORIGINS`, `APP_PORT`/`PORT`.
- **CORS**: hanya origin di `CORS_ORIGINS` (bawaan `http://localhost:5173`). Postman tidak terkena batasan ini.
