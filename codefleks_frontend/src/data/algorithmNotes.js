// Notasi algoritma (pseudocode + flowchart) untuk bab-bab kunci Level 5-6.
// algorithmNotes[level][nomorBab] = { title, intro, pseudo: [baris], flow?: { w, h, nodes, edges } }
//
// Simbol flowchart: start/end = terminator, io = input/output, proc = proses, dec = keputusan.
// Node: { id, t: jenis, x, y, text } (x,y = titik tengah). Edge: { from, to, fs, ts, via, label }.
//   fs/ts = sisi keluar/masuk (t atas, b bawah, l kiri, r kanan); via = titik belok [x,y].

const col = 150;

export const algorithmNotes = {
  5: {
    1: {
      title: "Algoritma, Pseudocode, dan Flowchart",
      intro:
        "Algoritma adalah langkah-langkah berurutan untuk menyelesaikan masalah. Setiap program tersusun dari tiga struktur dasar: sekuens (berurutan), seleksi (memilih), dan repetisi (mengulang). Algoritma bisa ditulis sebagai pseudocode (kerangka kode berbahasa sehari-hari) atau digambar sebagai flowchart, lalu diterjemahkan ke JavaScript.",
      pseudo: [
        "ALGORITMA Sapa",
        "  MASUKAN nama",
        "  pesan ← \"Halo, \" + nama",
        "  TAMPILKAN pesan",
      ],
      js: 'const nama = "Ayu";\nconst pesan = "Halo, " + nama;\nconsole.log(pesan);',
      flow: {
        w: 300, h: 380,
        nodes: [
          { id: "s", t: "start", x: col, y: 30, text: "Mulai" },
          { id: "i", t: "io", x: col, y: 105, text: "Masukan nama" },
          { id: "p", t: "proc", x: col, y: 185, text: 'pesan ← "Halo, " + nama', w: 200 },
          { id: "o", t: "io", x: col, y: 265, text: "Tampilkan pesan" },
          { id: "e", t: "end", x: col, y: 340, text: "Selesai" },
        ],
        edges: [
          { from: "s", to: "i" }, { from: "i", to: "p" }, { from: "p", to: "o" }, { from: "o", to: "e" },
        ],
      },
    },
    13: {
      title: "Seleksi: if-else",
      intro: "Percabangan memilih satu dari dua jalur berdasarkan kondisi bernilai benar atau salah.",
      pseudo: [
        "ALGORITMA CekKelulusan",
        "  MASUKAN nilai",
        "  JIKA nilai >= 75 MAKA",
        "    TAMPILKAN \"Lulus\"",
        "  SELAIN ITU",
        "    TAMPILKAN \"Remedial\"",
        "  AKHIR JIKA",
      ],
      js: 'const nilai = 85;\nif (nilai >= 75) {\n  console.log("Lulus");\n} else {\n  console.log("Remedial");\n}',
      flow: {
        w: 400, h: 420,
        nodes: [
          { id: "s", t: "start", x: 200, y: 30, text: "Mulai" },
          { id: "i", t: "io", x: 200, y: 100, text: "Masukan nilai" },
          { id: "d", t: "dec", x: 200, y: 190, text: "nilai >= 75?" },
          { id: "a", t: "io", x: 310, y: 290, text: "Tampilkan Lulus" },
          { id: "b", t: "io", x: 90, y: 290, text: "Tampilkan Remedial" },
          { id: "e", t: "end", x: 200, y: 385, text: "Selesai" },
        ],
        edges: [
          { from: "s", to: "i" }, { from: "i", to: "d" },
          { from: "d", to: "a", fs: "r", ts: "t", via: [[310, 190]], label: "Ya" },
          { from: "d", to: "b", fs: "l", ts: "t", via: [[90, 190]], label: "Tidak" },
          { from: "a", to: "e", fs: "b", ts: "r", via: [[310, 385]] },
          { from: "b", to: "e", fs: "b", ts: "l", via: [[90, 385]] },
        ],
      },
    },
    14: {
      title: "Seleksi bertingkat: else if",
      intro: "Kondisi diperiksa dari atas ke bawah; jalur pertama yang benar dijalankan, sisanya dilewati. Untuk satu nilai yang dicocokkan ke banyak pilihan tetap, switch lebih ringkas.",
      pseudo: [
        "ALGORITMA Predikat",
        "  MASUKAN nilai",
        "  JIKA nilai >= 85 MAKA predikat ← \"A\"",
        "  SELAIN ITU JIKA nilai >= 70 MAKA predikat ← \"B\"",
        "  SELAIN ITU predikat ← \"C\"",
        "  TAMPILKAN predikat",
      ],
      js: 'const nilai = 78;\nlet predikat;\nif (nilai >= 85) {\n  predikat = "A";\n} else if (nilai >= 70) {\n  predikat = "B";\n} else {\n  predikat = "C";\n}\nconsole.log(predikat);',
      flow: {
        w: 365, h: 500,
        nodes: [
          { id: "s", t: "start", x: 120, y: 30, text: "Mulai" },
          { id: "i", t: "io", x: 120, y: 100, text: "Masukan nilai" },
          { id: "d1", t: "dec", x: 120, y: 190, text: "nilai >= 85?" },
          { id: "d2", t: "dec", x: 120, y: 310, text: "nilai >= 70?" },
          { id: "c", t: "proc", x: 120, y: 410, text: 'predikat ← "C"' },
          { id: "a", t: "proc", x: 290, y: 190, text: 'predikat ← "A"', w: 110 },
          { id: "b", t: "proc", x: 290, y: 310, text: 'predikat ← "B"', w: 110 },
          { id: "o", t: "io", x: 120, y: 470, text: "Tampilkan predikat" },
        ],
        edges: [
          { from: "s", to: "i" }, { from: "i", to: "d1" },
          { from: "d1", to: "a", fs: "r", ts: "l", label: "Ya" },
          { from: "d1", to: "d2", label: "Tidak" },
          { from: "d2", to: "b", fs: "r", ts: "l", label: "Ya" },
          { from: "d2", to: "c", label: "Tidak" },
          { from: "c", to: "o" },
          { from: "a", to: "o", fs: "r", ts: "r", via: [[352, 190], [352, 470]] },
          { from: "b", to: "o", fs: "b", ts: "r", via: [[290, 470]] },
        ],
      },
    },
  },
  6: {
    4: {
      title: "Repetisi: for",
      intro: "Perulangan terhitung mengulang langkah selama kondisi benar. Pola: beri nilai awal, cek kondisi, kerjakan isi, ubah penghitung.",
      pseudo: [
        "ALGORITMA Hitung1Sampai5",
        "  UNTUK i ← 1 SAMPAI 5",
        "    TAMPILKAN i",
        "  AKHIR UNTUK",
      ],
      js: "for (let i = 1; i <= 5; i++) {\n  console.log(i);\n}",
      flow: loopFlow("i ← 1", "i <= 5?", "Tampilkan i", "i ← i + 1"),
    },
    5: {
      title: "Repetisi: while",
      intro: "Perulangan berbasis kondisi: isi dikerjakan selama kondisi masih benar, jadi jumlah ulangan tidak harus diketahui di awal.",
      pseudo: [
        "ALGORITMA HitungMundur",
        "  n ← 5",
        "  SELAMA n > 0 LAKUKAN",
        "    TAMPILKAN n",
        "    n ← n - 1",
        "  AKHIR SELAMA",
      ],
      js: "let n = 5;\nwhile (n > 0) {\n  console.log(n);\n  n--;\n}",
      flow: loopFlow("n ← 5", "n > 0?", "Tampilkan n", "n ← n - 1"),
    },
    7: {
      title: "Strategi algoritmik: mencari nilai terbesar",
      intro: "Strategi standar: anggap elemen pertama sebagai yang terbesar, lalu telusuri sisanya dan perbarui bila ada yang lebih besar.",
      pseudo: [
        "ALGORITMA CariMaksimum",
        "  maks ← data[0]",
        "  UNTUK setiap x DALAM data",
        "    JIKA x > maks MAKA",
        "      maks ← x",
        "    AKHIR JIKA",
        "  AKHIR UNTUK",
        "  TAMPILKAN maks",
      ],
      js: "const data = [12, 7, 30, 18];\nlet maks = data[0];\nfor (const x of data) {\n  if (x > maks) {\n    maks = x;\n  }\n}\nconsole.log(maks); // 30",
    },
    8: {
      title: "Dekomposisi dan abstraksi dengan fungsi",
      intro: "Fungsi memberi nama pada sekumpulan langkah agar bisa dipakai ulang dengan masukan berbeda.",
      pseudo: [
        "FUNGSI luasPersegiPanjang(p, l)",
        "  KEMBALIKAN p × l",
        "AKHIR FUNGSI",
        "",
        "ALGORITMA Utama",
        "  hasil ← luasPersegiPanjang(8, 5)",
        "  TAMPILKAN hasil",
      ],
      js: "function luasPersegiPanjang(p, l) {\n  return p * l;\n}\nconst hasil = luasPersegiPanjang(8, 5);\nconsole.log(hasil); // 40",
    },
  },
};

// Pola flowchart perulangan (for dan while berbentuk sama): inisialisasi → cek → isi → ubah → kembali ke cek
function loopFlow(init, cond, body, step) {
  return {
    w: 365, h: 470,
    nodes: [
      { id: "s", t: "start", x: 170, y: 30, text: "Mulai" },
      { id: "n", t: "proc", x: 170, y: 100, text: init },
      { id: "d", t: "dec", x: 170, y: 190, text: cond, w: 130 },
      { id: "o", t: "io", x: 170, y: 290, text: body },
      { id: "p", t: "proc", x: 170, y: 365, text: step },
      { id: "e", t: "end", x: 318, y: 190, text: "Selesai", w: 76 },
    ],
    edges: [
      { from: "s", to: "n" }, { from: "n", to: "d" },
      { from: "d", to: "o", label: "Ya" },
      { from: "o", to: "p" },
      { from: "p", to: "d", fs: "l", ts: "l", via: [[40, 365], [40, 190]] },
      { from: "d", to: "e", fs: "r", ts: "l", label: "Tidak" },
    ],
  };
}

export function getAlgorithmNote(level, chapterId) {
  return algorithmNotes[level]?.[chapterId] || null;
}
