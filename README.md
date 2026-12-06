# CODEFLEKS

Platform belajar web interaktif berbahasa Indonesia untuk pemula, terutama siswa SMA/SMK kelas X. Materinya mencakup HTML, CSS, dan JavaScript dalam 6 level dan 64 bab.

> **Demo:** _isi tautan setelah dipublikasikan_

## Fitur

- **6 level, 64 bab:** dari dasar HTML sampai JavaScript lanjutan.
- **Setiap bab berisi** video pembelajaran, ringkasan materi, editor kode untuk berlatih langsung, dan kuis pilihan ganda dengan penjelasan jawaban.
- **Kuis bernilai 100% untuk menyelesaikan bab.** Urutan opsi diacak di setiap percobaan, dan ada lebih dari 330 soal.
- **Tujuan pembelajaran dan bukti ketercapaian** ditampilkan di setiap bab.
- **Catatan algoritma** (pseudocode dan flowchart) pada bab-bab kunci Level 5 dan 6.
- **Akun dengan tiga peran:** siswa, guru, dan admin. Guru dapat memantau progres siswa, dan admin dapat mengelola pengguna.
- **Lencana dan papan peringkat** untuk memotivasi belajar.
- **Mode terang dan gelap.**

## Daftar Level

| Level | Topik | Jumlah bab | Status terhadap CP |
|---|---|---|---|
| 1 | Dasar HTML | 8 | Pengayaan |
| 2 | HTML Lanjutan | 8 | Pengayaan |
| 3 | Dasar CSS | 11 | Pengayaan |
| 4 | Tata Letak CSS | 10 | Pengayaan |
| 5 | Dasar JavaScript | 15 | Mendukung CP |
| 6 | JavaScript Lanjutan | 12 | CP inti |

## Keterkaitan dengan Capaian Pembelajaran

Level 5 dan 6 dipetakan ke Capaian Pembelajaran (CP) Informatika Fase E, elemen **Berpikir Komputasional**, berdasarkan Keputusan Kepala BSKAP Nomor 046/H/KR/2025 (berlaku 16 Juli 2025). Level 1 sampai 4 berada di luar CP inti dan berstatus pengayaan.

| Kode | Butir CP | Di CODEFLEKS |
|---|---|---|
| BK-1 | Memahami konsep struktur data dan algoritma standar | Array dan algoritma mencari nilai terbesar |
| BK-2 | Menerapkan algoritma dan struktur data standar untuk menyelesaikan persoalan | Percabangan, perulangan, dan array pada latihan kode |
| BK-3 | Menuliskan solusi rancangan program sederhana dalam format pseudocode | Membaca, memilih, dan mengurutkan pseudocode/flowchart lewat catatan dan soal kuis |

Batasan yang perlu diketahui:

- Menulis pseudocode secara bebas belum didukung platform. Bukti ketercapaian BK-3 saat ini berupa soal pilihan ganda.
- Belum dicakup: elemen Literasi Digital, proses komputasi untuk data berkualitas, model Input-Process-Output komputer Von Neumann, dan mata pelajaran Koding dan Kecerdasan Artifisial.
- Pemetaan ini adalah usulan pengembang dan perlu divalidasi oleh guru Informatika. Kalimat CP disalin dari kutipan keputusan di laman pendidikan, jadi cocokkan dengan PDF resmi di laman BSKAP atau belajar.id sebelum dipakai secara resmi.

Rinciannya ada di `codefleks_frontend/src/data/cpMapping.js`.

## Teknologi

| Bagian | Teknologi |
|---|---|
| Frontend | React 19, Vite, React Router, Tailwind CSS, Axios |
| Backend | Go, Gin, GORM, JWT |
| Database | MySQL |
| Lint | Oxlint |

## Struktur Proyek

```
CODEFLEKS/
├── codefleks_frontend/        # aplikasi React (Vite)
│   ├── public/                # logo, maskot, avatar
│   └── src/
│       ├── data/              # materi, kuis, tujuan pembelajaran, CP, catatan algoritma
│       ├── tools/             # skrip pemeriksa konten
│       ├── App.jsx            # halaman utama, daftar, dan masuk
│       ├── PlaygroundPage.jsx # materi, editor kode, dan kuis per bab
│       ├── AlgorithmNote.jsx  # pseudocode dan flowchart
│       ├── Objectives.jsx     # tujuan pembelajaran dan label CP
│       ├── levels.js          # daftar bab per level
│       └── api.js             # penghubung ke backend
└── codefleks_backend/         # REST API (Go)
    ├── controllers/  models/  routes/  middlewares/
    ├── database/              # koneksi, migrasi, dan seed
    └── main.go
```

## Menjalankan di Komputer Lokal

### Prasyarat

- Node.js 18 atau lebih baru
- Go (sesuai versi di `go.mod` backend)
- MySQL

### 0. Unduh proyek

```bash
git clone https://github.com/<username>/CODEFLEKS.git
cd CODEFLEKS
```

### 1. Backend

```bash
cd codefleks_backend
```

Buat file `.env` di folder `codefleks_backend`:

```env
APP_PORT=3000
DB_USER=root
DB_PASS=
DB_HOST=127.0.0.1
DB_PORT=3306
DB_NAME=codefleks

# Wajib. Acak, minimal 32 karakter. Contoh: openssl rand -hex 32
JWT_SECRET=

# Opsional
ADMIN_EMAIL=admin@codefleks.id
ADMIN_PASSWORD=
GURU_CODE=
LOCK_LEVELS=true
CORS_ORIGINS=http://localhost:5173,http://127.0.0.1:5173
```

Buat database kosong bernama `codefleks`, lalu jalankan:

```bash
go run .
```

Server berjalan di `http://localhost:3000`. Tabel dibuat otomatis saat server pertama kali jalan.

| Variabel | Fungsi |
|---|---|
| `JWT_SECRET` | Kunci penandatangan token. Server menolak berjalan jika kosong atau kurang dari 32 karakter. |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | Akun admin awal. Jika `ADMIN_PASSWORD` kosong, kata sandi acak dibuat dan dicetak sekali di log server. |
| `GURU_CODE` | Jika diisi, pendaftar guru wajib memasukkan kode ini. |
| `LOCK_LEVELS` | Jika `true` (bawaan), level dibuka berurutan setelah level sebelumnya selesai. |
| `CORS_ORIGINS` | Alamat frontend yang diizinkan, dipisah koma. |

### 2. Frontend

Buka terminal baru dari folder utama `CODEFLEKS`:

```bash
cd codefleks_frontend
npm install
npm run dev
```

Buka `http://localhost:5173`. Jika backend tidak berjalan di `http://localhost:3000/api`, buat file `.env` di folder `codefleks_frontend`:

```env
VITE_API_URL=http://localhost:3000/api
```

## Perintah Frontend

Jalankan di folder `codefleks_frontend`.

| Perintah | Fungsi |
|---|---|
| `npm run dev` | Menjalankan server pengembangan |
| `npm run build` | Membuat build produksi di folder `dist/` |
| `npm run preview` | Melihat hasil build secara lokal |
| `npm run lint` | Memeriksa kode dengan Oxlint |
| `node src/tools/check-content.mjs` | Memeriksa format judul bab dan ID video. Opsi `--online` mengecek tiap video ke YouTube (butuh internet) |
| `node src/tools/check-algo.mjs` | Memeriksa flowchart agar tidak keluar kanvas dan memastikan label BK-3 didukung catatan serta soal kuis |

## Menambah atau Mengubah Materi

Materi per level ada di `codefleks_frontend/src/data/`:

| Berkas | Isi |
|---|---|
| `htmlLessons.js`, `htmlAdvancedLessons.js` | Level 1 dan 2 |
| `cssBasicLessons.js`, `cssAdvancedLessons.js` | Level 3 dan 4 |
| `javaBasicLessons.js`, `javaAdvancedLessons.js` | Level 5 dan 6 |
| `learningObjectives.js` | Tujuan pembelajaran dan bukti ketercapaian per bab |
| `algorithmNotes.js` | Pseudocode dan flowchart |
| `cpMapping.js` | Pemetaan ke Capaian Pembelajaran |

Setiap soal kuis memakai format berikut:

```js
{
  question: "Pertanyaan",
  options: ["A", "B", "C", "D"],
  correctAnswer: 0,        // indeks opsi yang benar
  explanation: "Penjelasan jawaban",
}
```

Setelah mengubah materi, jalankan `node src/tools/check-content.mjs` dan `node src/tools/check-algo.mjs`.

## Endpoint API

Semua endpoint berawalan `/api`.

| Akses | Endpoint |
|---|---|
| Publik | `POST /auth/register`, `POST /auth/login` |
| Login | `GET/PUT /users/me`, `GET /users/me/badges`, `GET /levels`, `GET /learn/lessons`, `POST /learn/lessons/check`, `POST /learn/lessons/complete`, `GET /leaderboard` |
| Guru dan admin | `GET /users`, `GET /learn/students` |
| Admin | `PUT /users/:id/role`, `DELETE /users/:id` |

## Keamanan

- Jangan mengunggah file `.env` ke GitHub. Pastikan `.env` ada di `.gitignore` pada kedua folder (`codefleks_frontend` dan `codefleks_backend`).
- Gunakan `JWT_SECRET` dan `ADMIN_PASSWORD` yang kuat di lingkungan produksi.

## Kontribusi

Saran dan perbaikan dipersilakan lewat _issue_ atau _pull request_. Sebelum mengirim perubahan, jalankan `npm run lint`, `npm run build`, dan kedua pemeriksa konten di folder `codefleks_frontend`.

## Lisensi

_Tentukan lisensi proyek ini (misalnya MIT) dan tambahkan berkas `LICENSE`._
