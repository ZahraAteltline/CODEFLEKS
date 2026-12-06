// Pemetaan CODEFLEKS ke Capaian Pembelajaran (CP) Informatika Fase E (kelas X SMA/SMK).
//
// Rujukan: Keputusan Kepala Badan Standar, Kurikulum, dan Asesmen Pendidikan (BSKAP)
// Kementerian Pendidikan Dasar dan Menengah Nomor 046/H/KR/2025 tentang Capaian Pembelajaran
// (berlaku 16 Juli 2025), mata pelajaran Informatika, Fase E, elemen "Berpikir Komputasional".
//   - Ini keputusan Kepala BSKAP, bukan Kepmendikbudristek.
//   - Keputusan ini menggantikan Nomor 032/H/KR/2024 (11 Juni 2024), yang sebelumnya menggantikan
//     Nomor 008/H/KR/2022. Pada rumusan 2022 elemen "Algoritma dan Pemrograman" (AP) masih ada untuk
//     Fase E; pada rumusan 2024 dan 2025 Fase E hanya memuat "Berpikir Komputasional" dan
//     "Literasi Digital". Kode AP-1..AP-3 yang dulu dipakai di sini berasal dari rumusan 2022 dan
//     sudah dihapus.
//   - Mata pelajaran Koding dan Kecerdasan Artifisial (KA) di Fase E pada keputusan yang sama belum
//     dipetakan oleh platform ini.
//
// Catatan sumber: kalimat CP di bawah disalin dari kutipan CP 046/H/KR/2025 di laman pendidikan,
// bukan dari berkas PDF aslinya. Pemetaan ini USULAN pengembang. Sebelum dipakai resmi, cocokkan
// kalimat CP dengan PDF resmi di laman BSKAP / belajar.id dan minta guru Informatika memvalidasi.

export const CP_ELEMENTS = {
  BK: "Berpikir Komputasional",
};

// Butir CP elemen Berpikir Komputasional (Fase E, 046/H/KR/2025) yang dijadikan acuan.
// Kalimat "cp" mengikuti rumusan resmi; "here" menjelaskan apa yang benar-benar ada di CODEFLEKS.
export const CP_INDICATORS = {
  "BK-1": {
    element: "BK",
    cp: "Memahami konsep struktur data dan algoritma standar.",
    here: "Array sebagai struktur data (indeks, method, iterasi) dan algoritma standar mencari nilai terbesar.",
  },
  "BK-2": {
    element: "BK",
    cp: "Menerapkan algoritma dan struktur data standar untuk menghasilkan berbagai solusi dalam menyelesaikan persoalan.",
    here: "Memilih dan memakai percabangan (if/else if/switch), perulangan (for/while/do-while), dan array pada latihan kode JavaScript.",
  },
  "BK-3": {
    element: "BK",
    cp: "Menuliskan solusi rancangan program sederhana dalam format pseudocode yang dekat dengan bahasa komputer.",
    here: "Membaca pseudocode dan flowchart pada catatan bab, lalu memilih atau mengurutkan pseudocode/flowchart yang tepat lewat soal kuis. Menulis pseudocode bebas belum didukung platform ini.",
  },
};

// Gambaran tiap level: tujuan, status terhadap CP, dan butir CP yang dituju
export const LEVEL_INFO = {
  1: {
    goal: "menyusun halaman web statis yang terstruktur dengan elemen HTML dasar: struktur dokumen, heading, paragraf, dan format teks.",
    status: "Pengayaan",
    note: "Di luar CP Informatika Fase E (046/H/KR/2025). Menjadi dasar keterampilan antarmuka web.",
    cp: [],
  },
  2: {
    goal: "menyajikan tautan, atribut, tabel, formulir, gambar, video, dan audio pada halaman web dengan HTML.",
    status: "Pengayaan",
    note: "Di luar CP Informatika Fase E (046/H/KR/2025).",
    cp: [],
  },
  3: {
    goal: "mengatur tampilan halaman dengan CSS: tiga cara penulisan, selector, cascade, warna, dan gaya teks.",
    status: "Pengayaan",
    note: "Di luar CP Informatika Fase E (046/H/KR/2025).",
    cp: [],
  },
  4: {
    goal: "menata tata letak dan jarak elemen memakai box model, display, gaya tabel dan form, serta Grid Layout.",
    status: "Pengayaan",
    note: "Di luar CP Informatika Fase E (046/H/KR/2025).",
    cp: [],
  },
  5: {
    goal: "menerapkan konsep dasar pemrograman dalam JavaScript (variabel, tipe data, operator, dan percabangan) serta membaca dan memilih pseudocode dan flowchart yang sesuai dengan alurnya.",
    status: "Mendukung CP",
    note: "Elemen Berpikir Komputasional. JavaScript menjadi sarana belajar; CP tidak menyebut bahasa pemrograman tertentu, dan bab dasar sintaks (variabel, tipe data, operator) berfungsi sebagai prasyarat tanpa butir CP khusus.",
    cp: ["BK-2", "BK-3"],
  },
  6: {
    goal: "menyusun program dengan array, perulangan, dan fungsi, serta memilih algoritma dan struktur data yang tepat untuk suatu masalah.",
    status: "CP inti",
    note: "Elemen Berpikir Komputasional: struktur data, algoritma standar, dan rancangan program dalam pseudocode.",
    cp: ["BK-1", "BK-2", "BK-3"],
  },
};

// Butir CP yang disasar tiap bab (hanya Level 5-6).
// BK-3 HANYA untuk bab yang punya catatan pseudocode (data/algorithmNotes.js) DAN minimal 2 soal
// kuis bertopik "notasi". Pemeriksa: node src/tools/check-algo.mjs
const BK1_CHAPTERS = { 6: [1, 2, 3, 7] };
const BK2_CHAPTERS = { 5: [13, 14, 15], 6: [2, 3, 4, 5, 6, 7] };
const BK3_CHAPTERS = { 5: [1, 13, 14], 6: [4, 5, 7, 8] };

export function chapterCP(level, chapterId) {
  const n = Number(level);
  if (n < 5) return [];
  const codes = [];
  if (BK1_CHAPTERS[n]?.includes(chapterId)) codes.push("BK-1");
  if (BK2_CHAPTERS[n]?.includes(chapterId)) codes.push("BK-2");
  if (BK3_CHAPTERS[n]?.includes(chapterId)) codes.push("BK-3");
  return codes;
}

// Bagian CP Informatika Fase E yang tidak dicakup platform ini (ditampilkan apa adanya agar jujur)
export const CP_NOT_COVERED = [
  "elemen Literasi Digital",
  "proses komputasi untuk mendapatkan data yang berkualitas",
  "model Input-Process-Output pada komputer Von Neumann dan peran sistem operasi",
];
