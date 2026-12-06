// Tugas praktik dan petunjuk setiap bab. Dibuat otomatis bersama aturan validasi di server.
export const lessonGuides = {
  "1": {
    "1": {
      "task": "Ubah judul <h1> menjadi nama kamu sendiri dan tambahkan paragraf baru!",
      "hint": "Ganti teks di dalam <h1>, lalu tambahkan <p>Paragraf baruku</p> di bawahnya."
    },
    "2": {
      "task": "Tambahkan minimal satu heading atau paragraf baru di dalam tag <body>.",
      "hint": "Contoh: tambahkan <p>Halo, ini paragraf baru.</p> sebelum </body>."
    },
    "3": {
      "task": "Periksa struktur <head>, <title>, dan <body>, lalu ubah teks pada tag <title>.",
      "hint": "Ubah tulisan di antara <title> dan </title>."
    },
    "4": {
      "task": "Buat tingkatan heading dari <h1> sampai <h6> serta gunakan tag <b> dan <i>.",
      "hint": "Tulis <h1>..</h1> sampai <h6>..</h6>, lalu <b>tebal</b> dan <i>miring</i>."
    },
    "5": {
      "task": "Buat teks bergaris bawah (<u>), angka pangkat (<sup>), dan rumus kimia (<sub>).",
      "hint": "Contoh: <u>garis</u>, x<sup>2</sup>, H<sub>2</sub>O."
    },
    "6": {
      "task": "Tambahkan tag <br> untuk baris baru dan <hr> untuk garis pemisah horizontal.",
      "hint": "Tulis <br> di tengah kalimat dan <hr> di antara dua paragraf."
    },
    "7": {
      "task": "Gunakan tag <strong>, <em>, <blockquote>, dan <q> untuk teks dan kutipan.",
      "hint": "Contoh: <blockquote>Kutipan panjang</blockquote> dan <q>kutipan pendek</q>."
    },
    "8": {
      "task": "Praktikkan tag singkatan <abbr>, coret <del>, dan sisip <ins>.",
      "hint": "Contoh: <abbr title=\"HyperText\">HT</abbr>, <del>lama</del>, <ins>baru</ins>."
    }
  },
  "2": {
    "1": {
      "task": "Buat tag <a> dengan atribut href untuk menguji tautan halaman web.",
      "hint": "Contoh: <a href=\"https://example.com\">Klik di sini</a>."
    },
    "2": {
      "task": "Tambahkan atribut target pada tautan, misalnya target=\"_blank\" agar terbuka di tab baru.",
      "hint": "Contoh: <a href=\"...\" target=\"_blank\">Buka</a>."
    },
    "3": {
      "task": "Tambahkan atribut title atau id pada elemen paragraf.",
      "hint": "Contoh: <p id=\"intro\" title=\"Pengantar\">Teks</p>."
    },
    "4": {
      "task": "Tambahkan satu baris <tr> baru dengan sel <td> di dalam tabel.",
      "hint": "Contoh: <tr><td>Data A</td><td>Data B</td></tr>."
    },
    "5": {
      "task": "Tambahkan satu elemen <input> baru pada form.",
      "hint": "Contoh: <input type=\"text\" placeholder=\"Nama\">."
    },
    "6": {
      "task": "Ubah atribut src gambar dan atur ukurannya dengan width atau height.",
      "hint": "Contoh: <img src=\"gambar.jpg\" width=\"200\" alt=\"Deskripsi\">."
    },
    "7": {
      "task": "Pastikan atribut controls terpasang pada <video>.",
      "hint": "Tulis <video controls> ... </video>."
    },
    "8": {
      "task": "Pasang <audio controls> untuk memutar berkas suara.",
      "hint": "Tulis <audio controls><source src=\"...\"></audio>."
    }
  },
  "3": {
    "1": {
      "task": "Ubah warna teks pada tag <h1> menjadi warna favoritmu!",
      "hint": "Tambahkan style=\"color: blue;\" pada <h1>."
    },
    "2": {
      "task": "Tambahkan atribut style langsung pada tag untuk mengubah ukuran font dan warna.",
      "hint": "Contoh: <h1 style=\"color: red; font-size: 40px;\">."
    },
    "3": {
      "task": "Tambahkan aturan di dalam <style> untuk mengubah warna latar belakang.",
      "hint": "Contoh: body { background-color: lightyellow; }."
    },
    "4": {
      "task": "Periksa tautan <link> ke file CSS eksternal, lalu ubah elemen yang diberi style.",
      "hint": "Pastikan <link rel=\"stylesheet\" href=\"...\"> tetap ada di <head>."
    },
    "5": {
      "task": "Buat selector baru untuk elemen <p> dan beri warna berbeda.",
      "hint": "Contoh: p { color: green; } di dalam <style>."
    },
    "6": {
      "task": "Buat dua aturan color pada elemen yang sama, lalu amati mana yang dipakai.",
      "hint": "Contoh: p { color: red; color: blue; } atau dua selector untuk p."
    },
    "7": {
      "task": "Ubah warna teks pada elemen induk (div) dan amati pewarisannya ke elemen anak.",
      "hint": "Contoh: div { color: purple; } lalu lihat teks <p> di dalamnya."
    },
    "8": {
      "task": "Ubah kode warna HEX atau RGB pada elemen heading.",
      "hint": "Contoh: h1 { color: #e83d08; } atau rgb(232, 61, 8)."
    },
    "9": {
      "task": "Ubah tingkat transparansi (alpha) memakai format RGBA.",
      "hint": "Contoh: background-color: rgba(255, 0, 0, 0.5);"
    },
    "10": {
      "task": "Ubah font-family, font-weight, dan tambahkan text-decoration underline.",
      "hint": "Contoh: p { font-family: Georgia; font-weight: bold; text-decoration: underline; }"
    },
    "11": {
      "task": "Atur text-align center, text-transform uppercase, dan efek a:hover.",
      "hint": "Contoh: h1 { text-align: center; text-transform: uppercase; } a:hover { color: red; }"
    }
  },
  "4": {
    "1": {
      "task": "Ubah width dan height kotak, lalu atur overflow menjadi hidden atau scroll.",
      "hint": "Contoh: div { width: 200px; height: 100px; overflow: scroll; }"
    },
    "2": {
      "task": "Ubah ukuran padding dan margin pada kotak untuk melihat perubahan jaraknya.",
      "hint": "Contoh: div { padding: 20px; margin: 30px; }"
    },
    "3": {
      "task": "Ubah ketebalan border, ganti style menjadi dashed atau dotted, dan sesuaikan warnanya.",
      "hint": "Contoh: border: 3px dashed orange;"
    },
    "4": {
      "task": "Sesuaikan nilai padding untuk memperbesar ruang kosong di dalam elemen.",
      "hint": "Contoh: padding: 30px;"
    },
    "5": {
      "task": "Atur margin untuk mengubah jarak antar elemen.",
      "hint": "Contoh: margin-bottom: 40px;"
    },
    "6": {
      "task": "Ubah nilai display elemen menjadi block, inline, inline-block, atau none.",
      "hint": "Contoh: span { display: block; }"
    },
    "7": {
      "task": "Ubah list-style-type menjadi circle, square, decimal, atau none.",
      "hint": "Contoh: ul { list-style-type: square; }"
    },
    "8": {
      "task": "Atur border-collapse dan padding pada sel tabel.",
      "hint": "Contoh: table { border-collapse: collapse; } td { padding: 10px; }"
    },
    "9": {
      "task": "Atur width, padding, border, dan border-radius pada input form.",
      "hint": "Contoh: input { width: 100%; padding: 8px; border-radius: 6px; }"
    },
    "10": {
      "task": "Buat tata letak grid dengan display: grid, grid-template-columns, dan gap.",
      "hint": "Contoh: .grid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 10px; }"
    }
  },
  "5": {
    "1": {
      "task": "Tambahkan satu console.log() baru berisi pesanmu sendiri di dalam tag <script>.",
      "hint": "Contoh: console.log(\"Halo, ini pesanku!\"); tepat di bawah console.log yang sudah ada."
    },
    "2": {
      "task": "Tambahkan tag <script> kedua yang berisi console.log() baru.",
      "hint": "Tulis <script>console.log(\"Script kedua\");</script> sebelum </body>."
    },
    "3": {
      "task": "Tambahkan satu variabel baru memakai let atau const, lalu tampilkan dengan console.log().",
      "hint": "Contoh: let kota = \"Bandung\"; console.log(kota);"
    },
    "4": {
      "task": "Tambahkan satu nilai baru (misalnya null atau undefined), lalu cek tipenya dengan typeof.",
      "hint": "Contoh: const kosong = null; console.log(typeof kosong);"
    },
    "5": {
      "task": "Buat satu template literal baru memakai backtick dan ${...}, lalu tampilkan dengan console.log().",
      "hint": "Contoh: const sapa = `Halo, ${bahasa}!`; console.log(sapa);"
    },
    "6": {
      "task": "Buat string baru dari gabungan kata dengan operator +, lalu tampilkan panjangnya dengan .length.",
      "hint": "Contoh: const sapaan = \"Halo\" + \" \" + \"Dunia\"; console.log(sapaan.length);"
    },
    "7": {
      "task": "Tambahkan satu operasi baru pada bilangan (misalnya pengurangan atau perkalian) lalu tampilkan hasilnya.",
      "hint": "Contoh: console.log(bulat * desimal); atau console.log(bulat - desimal);"
    },
    "8": {
      "task": "Buat satu variabel boolean baru bernilai true atau false, lalu tampilkan dengan console.log().",
      "hint": "Contoh: const hadir = true; console.log(\"Hadir:\", hadir);"
    },
    "9": {
      "task": "Periksa nilai NaN dengan isNaN() lalu tampilkan hasilnya.",
      "hint": "Contoh: console.log(isNaN(hasilSalah));"
    },
    "10": {
      "task": "Tambahkan operasi perkalian (*), pembagian (/), atau pangkat (**) lalu tampilkan hasilnya.",
      "hint": "Contoh: console.log(\"Kali:\", a * b); atau console.log(\"Pangkat:\", a ** 2);"
    },
    "11": {
      "task": "Tambahkan kondisi baru memakai operator || (OR) atau ! (NOT) lalu tampilkan hasilnya.",
      "hint": "Contoh: console.log(\"Salah satu aktif:\", punyaAkun || aktif); atau console.log(!aktif);"
    },
    "12": {
      "task": "Tambahkan perbandingan baru memakai !==, <=, atau >= lalu tampilkan hasilnya.",
      "hint": "Contoh: console.log(5 !== 3); atau console.log(7 >= 7);"
    },
    "13": {
      "task": "Tambahkan blok else untuk menampilkan pesan lain saat nilai di bawah 75, lalu coba ubah nilainya.",
      "hint": "Contoh: } else { console.log(\"Belum lulus\"); }"
    },
    "14": {
      "task": "Tambahkan satu case baru lengkap dengan break pada switch, misalnya case \"Selasa\".",
      "hint": "Contoh: case \"Selasa\": console.log(\"Hari kedua\"); break;"
    },
    "15": {
      "task": "Tulis satu ternary operator baru, misalnya untuk menentukan \"Genap\" atau \"Ganjil\".",
      "hint": "Contoh: const jenis = angka % 2 === 0 ? \"Genap\" : \"Ganjil\";"
    }
  },
  "6": {
    "1": {
      "task": "Ubah salah satu elemen array lewat indeksnya, lalu tampilkan array tersebut dengan console.log() baru.",
      "hint": "Contoh: bahasa[1] = \"React\"; console.log(bahasa);"
    },
    "2": {
      "task": "Tambahkan satu pemanggilan join(), slice(), atau splice() baru dengan argumen berbeda.",
      "hint": "Contoh: console.log(\"Slice 2:\", hari.slice(0, 2));"
    },
    "3": {
      "task": "Tambahkan method array baru: push(), pop(), shift(), unshift(), atau find().",
      "hint": "Contoh: angka.push(6); console.log(angka);"
    },
    "4": {
      "task": "Ubah perulangan for agar menghitung mundur dari 5 sampai 1.",
      "hint": "Contoh: for (let i = 5; i >= 1; i--) { ... }"
    },
    "5": {
      "task": "Tambahkan perulangan while kedua yang menghitung mundur dari 5 sampai 1.",
      "hint": "Contoh: let mundur = 5; while (mundur >= 1) { console.log(mundur); mundur--; }"
    },
    "6": {
      "task": "Tambahkan perulangan do...while kedua yang pasti berjalan minimal satu kali.",
      "hint": "Contoh: let n = 0; do { console.log(n); n++; } while (n < 3);"
    },
    "7": {
      "task": "Tambahkan satu elemen baru ke array daftar (jadi minimal 6 elemen) dan pertahankan continue atau break.",
      "hint": "Contoh: const daftar = [10, 20, 30, 40, 50, 60];"
    },
    "8": {
      "task": "Buat satu fungsi baru dan panggil fungsi tersebut di bawahnya.",
      "hint": "Contoh: function pamit() { console.log(\"Sampai jumpa!\"); } pamit();"
    },
    "9": {
      "task": "Buat satu fungsi baru dengan dua parameter, lalu panggil dengan dua argumen.",
      "hint": "Contoh: function jumlah(a, b) { console.log(a + b); } jumlah(2, 3);"
    },
    "10": {
      "task": "Buat satu fungsi baru yang mengembalikan nilai dengan return, lalu simpan hasilnya ke variabel.",
      "hint": "Contoh: function keliling(s) { return 4 * s; } const k = keliling(5);"
    },
    "11": {
      "task": "Tambahkan satu variabel lokal baru di dalam fungsi, lalu tampilkan dengan console.log().",
      "hint": "Contoh: di dalam cekScope() tulis const rahasia = \"lokal\"; console.log(rahasia);"
    },
    "12": {
      "task": "Tambahkan satu function expression baru (const nama = function ...) lalu panggil.",
      "hint": "Contoh: const bagi = function (a, b) { return a / b; }; console.log(bagi(8, 2));"
    }
  }
};
