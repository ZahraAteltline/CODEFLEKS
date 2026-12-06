export const subLessonsData = [
  {
    id: 1,
    videoId: "wriGST3vp5M",
    title: "01. Apa itu HTML?",
    desc: "Pengenalan dasar konsep HTML dan fungsinya dalam pembuatan web.",
    summaryBlocks: [
      {
        heading: "Pengertian HTML",
        points: [
          "HTML adalah singkatan dari HyperText Markup Language.",
          "HTML merupakan bahasa standar penulisan dokumen untuk membuat kerangka utama halaman web.",
          "HTML bukan bahasa pemrograman, melainkan bahasa penandaan (markup language) yang menggunakan tag."
        ]
      },
      {
        heading: "Fungsi Utama HTML",
        points: [
          "Menyusun Kerangka Web: Menjadi pondasi dasar untuk judul, paragraf, tombol, dan gambar.",
          "Penghubung Dokumen (Hyperlink): Menghubungkan antar halaman web menggunakan tag <a>.",
          "Format Konten: Mengatur struktur konten agar dapat dibaca oleh Browser."
        ]
      }
    ],
    starterCode: `<!DOCTYPE html>
<html>
<head>
  <title>Latihan HTML Pertama</title>
</head>
<body>
  <h1>Selamat Datang di CODEFLEKS!</h1>
  <p>HTML adalah bahasa markup untuk membuat struktur web.</p>
  <button>Klik Saya</button>
</body>
</html>`,
    quiz: [
      {
        question: "Apa kepanjangan dari singkatan HTML?",
        options: [
          "HyperText Markup Language",
          "High Text Machine Language",
          "Hyperlink Text Management Language",
          "Home Tool Markup Language"
        ],
        correctAnswer: 0,
        explanation: "HTML adalah singkatan dari HyperText Markup Language, yaitu bahasa penandaan untuk menyusun dokumen web. Pilihan lain hanyalah istilah karangan yang mirip."
      },
      {
        question: "Manakah pernyataan yang paling tepat mengenai fungsi HTML?",
        options: [
          "Untuk mengatur logika pemrograman dan database",
          "Sebagai bahasa penandaan untuk menyusun kerangka halaman web",
          "Untuk memberikan gaya warna dan animasi secara otomatis",
          "Untuk membuat server backend aplikasi web"
        ],
        correctAnswer: 1,
        explanation: "HTML bertugas menyusun kerangka dan struktur halaman web memakai tag. Logika dan database ditangani bahasa pemrograman, sedangkan warna dan animasi umumnya diatur CSS."
      },
      {
        question: "Di dalam tag manakah seluruh konten utama web diposisikan?",
        options: ["<head>", "<body>", "<html>", "<meta>"],
        correctAnswer: 1,
        explanation: "Konten yang tampil di halaman, seperti judul, paragraf, tombol, dan gambar, diletakkan di dalam <body>. Tag <head> hanya berisi informasi tentang dokumen."
      },
      {
        question: "HTML tergolong jenis bahasa apa?",
        options: [
          "Bahasa pemrograman yang memakai perulangan dan percabangan",
          "Bahasa basis data yang menyimpan data pengguna",
          "Bahasa penandaan (markup language) yang memakai tag",
          "Bahasa mesin yang langsung dijalankan prosesor"
        ],
        correctAnswer: 2,
        explanation: "HTML adalah bahasa penandaan, bukan bahasa pemrograman, karena ia menandai struktur konten dengan tag. Ia tidak punya logika seperti perulangan atau percabangan."
      },
      {
        question: "Tag <a> pada HTML paling tepat digunakan untuk keperluan apa?",
        options: [
          "Menampilkan judul halaman pada tab browser",
          "Membuat tombol yang dapat diklik pengguna",
          "Menampilkan gambar pada halaman web",
          "Membuat hyperlink yang menghubungkan satu halaman ke halaman lain"
        ],
        correctAnswer: 3,
        explanation: "Tag <a> membentuk hyperlink yang menghubungkan antar halaman web, itulah asal kata HyperText. Judul tab memakai <title>, tombol memakai <button>, dan gambar memakai <img>."
      }
    ]
  },
  {
    id: 2,
    videoId: "GAd6FTsGSY8",
    title: "02. Instalasi dan Persiapan",
    desc: "Menyiapkan tools seperti Browser (Chrome) dan Text Editor (VS Code) serta extension pendukung.",
    summaryBlocks: [
      {
        heading: "Perangkat Lunak yang Dibutuhkan",
        points: [
          "Web Browser: Menggunakan Google Chrome sebagai lingkungan pengujian web.",
          "Code Editor: Menggunakan Visual Studio Code (VS Code) untuk mengedit kode HTML."
        ]
      },
      {
        heading: "Extension VS Code Penting",
        points: [
          "Live Server: Menjalankan server lokal agar perubahan kode otomatis tampil di browser saat di-save.",
          "Prettier: Merapikan susunan dan format penulisan kode HTML secara otomatis."
        ]
      }
    ],
    starterCode: `<!DOCTYPE html>
<html>
<head>
  <title>Persiapan VS Code</title>
</head>
<body>
  <h2>Langkah Pertama</h2>
  <p>Siapkan VS Code dan Google Chrome kamu!</p>
</body>
</html>`,
    quiz: [
      {
        question: "Manakah software yang digunakan sebagai Code Editor utama dalam materi?",
        options: [
          "Google Chrome",
          "Visual Studio Code",
          "Adobe Photoshop",
          "Microsoft Word"
        ],
        correctAnswer: 1,
        explanation: "Visual Studio Code (VS Code) dipakai untuk menulis dan mengedit kode HTML. Google Chrome berfungsi sebagai browser untuk melihat hasilnya."
      },
      {
        question: "Extension VS Code apa yang digunakan untuk reload otomatis di browser saat file di-save?",
        options: ["Live Server", "Prettier", "Python Extension", "Auto Rename Tag"],
        correctAnswer: 0,
        explanation: "Live Server menjalankan server lokal sehingga browser memuat ulang tampilan setiap kali file disimpan. Prettier hanya merapikan format kode."
      },
      {
        question: "Extension Prettier pada VS Code berguna untuk apa?",
        options: [
          "Menjalankan server lokal dan memuat ulang browser",
          "Mengubah kode HTML menjadi gambar",
          "Merapikan susunan dan format penulisan kode secara otomatis",
          "Menerjemahkan kode ke bahasa Indonesia"
        ],
        correctAnswer: 2,
        explanation: "Prettier merapikan indentasi dan format kode agar mudah dibaca. Tugas memuat ulang browser dilakukan oleh Live Server, bukan Prettier."
      },
      {
        question: "Google Chrome berperan sebagai apa dalam persiapan belajar web ini?",
        options: [
          "Code editor untuk menulis kode HTML",
          "Extension untuk merapikan kode",
          "Server database untuk menyimpan data web",
          "Browser untuk menguji dan melihat hasil halaman web"
        ],
        correctAnswer: 3,
        explanation: "Chrome adalah web browser yang dipakai sebagai lingkungan pengujian, yaitu tempat melihat hasil kode HTML. Penulisan kode dilakukan di VS Code."
      },
      {
        question: "Setelah menyimpan file HTML, kamu ingin tampilan di browser ikut berubah tanpa menekan refresh. Apa yang sebaiknya dipakai?",
        options: [
          "Prettier yang diaktifkan di VS Code",
          "Aplikasi Microsoft Word sebagai editor",
          "Live Server yang berjalan di VS Code",
          "Fitur zoom pada Google Chrome"
        ],
        correctAnswer: 2,
        explanation: "Live Server memuat ulang halaman otomatis saat file disimpan, jadi kamu tidak perlu menekan refresh. Prettier hanya mengatur format kode, bukan memuat ulang browser."
      }
    ]
  },
  {
    id: 3,
    videoId: "TM12RA6cmOQ",
    title: "03. Struktur HTML",
    desc: "Mempelajari komponen tag html, head, title, body, dan urutan kerangka dokumen.",
    summaryBlocks: [
      {
        heading: "Anatomi Struktur Utama HTML",
        points: [
          "<html>: Tag induk yang membungkus seluruh dokumen HTML.",
          "<head>: Berisi informasi meta-data dokumen seperti judul halaman (<title>).",
          "<body>: Berisi seluruh komponen visual (teks, gambar, link) yang akan tampil di halaman web."
        ]
      }
    ],
    starterCode: `<!DOCTYPE html>
<html>
<head>
  <title>Struktur Dasar HTML</title>
</head>
<body>
  <h1>Selamat Datang</h1>
  <p>Ini adalah bagian isi di dalam tag body.</p>
</body>
</html>`,
    quiz: [
      {
        question: "Tag manakah yang berfungsi menentukan judul pada tab browser?",
        options: ["<head>", "<body>", "<title>", "<h1>"],
        correctAnswer: 2,
        explanation: "Isi <title> muncul sebagai judul pada tab browser. Tag <h1> adalah judul di dalam halaman, bukan di tab."
      },
      {
        question: "Dimanakah seluruh elemen visual yang tampil di layar browser diletakkan?",
        options: [
          "Di dalam tag <head>",
          "Di dalam tag <body>",
          "Di luar tag <html>",
          "Di dalam tag <title>"
        ],
        correctAnswer: 1,
        explanation: "Teks, gambar, dan link yang terlihat di halaman ditempatkan di dalam <body>. Bagian <head> berisi meta-data yang tidak tampil sebagai isi halaman."
      },
      {
        question: "Tag manakah yang membungkus seluruh dokumen HTML sebagai tag induk?",
        options: ["<html>", "<head>", "<body>", "<title>"],
        correctAnswer: 0,
        explanation: "Tag <html> adalah tag induk yang membungkus <head> dan <body>. Keduanya berada di dalam <html>, bukan sebaliknya."
      },
      {
        question: "Pada kerangka dokumen HTML, tag <title> seharusnya ditulis di dalam tag apa?",
        options: ["<body>", "<p>", "<footer>", "<head>"],
        correctAnswer: 3,
        explanation: "Judul halaman adalah meta-data dokumen sehingga <title> diletakkan di dalam <head>. Tag <body> dipakai untuk isi yang tampil di halaman."
      },
      {
        question: "Perhatikan kode <head><title>Profil</title></head>. Kata Profil akan terlihat di bagian mana?",
        options: [
          "Pada judul tab browser",
          "Sebagai judul besar di tengah halaman",
          "Sebagai paragraf pertama di halaman",
          "Tidak ditampilkan di mana pun di browser"
        ],
        correctAnswer: 0,
        explanation: "Teks di dalam <title> tampil pada tab browser, bukan di area isi halaman. Untuk judul besar di halaman, gunakan <h1> di dalam <body>."
      }
    ]
  },
  {
    id: 4,
    videoId: "bd03BfqfOSk",
    title: "04. Heading dan Paragraph",
    desc: "Membuat hirarki judul dengan tag h1-h6, paragraf dengan tag p, serta pemformatan b dan i.",
    summaryBlocks: [
      {
        heading: "Heading & Paragraf",
        points: [
          "Heading (<h1> - <h6>): Mengatur tingkatan judul dari yang terbesar (<h1>) hingga terkecil (<h6>).",
          "Paragraf (<p>): Membungkus kelompok teks agar menjadi paragraf terpisah.",
          "Pemformatan Teks Sederhana: Tag <b> untuk teks cetak tebal (Bold) dan <i> untuk miring (Italic)."
        ]
      }
    ],
    starterCode: `<h1>Judul Utama (H1)</h1>
<h2>Sub Judul (H2)</h2>
<p>Ini adalah <b>paragraf pertama</b> dengan teks tebal.</p>
<p>Ini adalah <i>paragraf kedua</i> dengan teks miring.</p>`,
    quiz: [
      {
        question: "Tag Heading manakah yang memiliki ukuran paling besar?",
        options: ["<h6>", "<h3>", "<h1>", "<h2>"],
        correctAnswer: 2,
        explanation: "<h1> adalah heading tingkat tertinggi dengan ukuran terbesar, lalu mengecil hingga <h6>."
      },
      {
        question: "Tag apa yang digunakan untuk membuat teks menjadi cetak miring (italic)?",
        options: ["<b>", "<i>", "<p>", "<u>"],
        correctAnswer: 1,
        explanation: "Tag <i> menampilkan teks miring (italic). Tag <b> untuk tebal, <u> untuk garis bawah, dan <p> untuk paragraf."
      },
      {
        question: "Tag manakah yang dipakai untuk membungkus sekelompok teks menjadi satu paragraf?",
        options: ["<h1>", "<br>", "<b>", "<p>"],
        correctAnswer: 3,
        explanation: "Tag <p> membungkus teks menjadi paragraf yang terpisah dari paragraf lain. Tag <h1> khusus untuk judul, <br> untuk baris baru, dan <b> untuk teks tebal."
      },
      {
        question: "Perhatikan kode <p>Aku <b>suka</b> belajar</p>. Bagian mana yang tampil tebal?",
        options: [
          "Hanya kata suka",
          "Hanya kata Aku",
          "Seluruh kalimat pada paragraf itu",
          "Hanya kata belajar"
        ],
        correctAnswer: 0,
        explanation: "Tag <b> hanya menebalkan teks yang berada di antara tag pembuka dan penutupnya, yaitu kata suka. Teks di luar tag tetap tampil normal."
      },
      {
        question: "Seorang siswa menulis judul bab, lalu sub judul di bawahnya. Pasangan tag yang paling tepat adalah...",
        options: [
          "<h6> untuk judul bab dan <h1> untuk sub judul",
          "<p> untuk judul bab dan <h1> untuk sub judul",
          "<i> untuk judul bab dan <b> untuk sub judul",
          "<h1> untuk judul bab dan <h2> untuk sub judul"
        ],
        correctAnswer: 3,
        explanation: "Heading disusun berjenjang: judul utama memakai <h1>, sub judul memakai <h2>, dan seterusnya. Urutan terbalik atau pemakaian <p>, <i>, <b> tidak membentuk hirarki judul."
      }
    ]
  },
  {
    id: 5,
    videoId: "F9Joj-lm4T0",
    title: "05. Underline, Superscript dan Subscript",
    desc: "Format teks khusus garis bawah (u), angka pangkat (sup), dan rumus kimia (sub).",
    summaryBlocks: [
      {
        heading: "Pemformatan Teks Khusus",
        points: [
          "Underline (<u>): Memberikan garis bawah pada teks.",
          "Superscript (<sup>): Menampilkan teks/angka di atas (contoh: E=mc²).",
          "Subscript (<sub>): Menampilkan teks/angka di bawah (contoh: H₂O dan CO₂)."
        ]
      },
      {
        heading: "Sifat Spasi di HTML",
        points: [
          "Banyak spasi atau baris kosong berturut-turut di dalam kode HTML tetap akan dianggap sebagai 1 spasi oleh browser."
        ]
      }
    ],
    starterCode: `<p><u>Garis Bawah (Underline)</u></p>
<p>Rumus Energi: E = mc<sup>2</sup></p>
<p>Rumus Karbondioksida: CO<sub>2</sub></p>`,
    quiz: [
      {
        question: "Tag apa yang digunakan untuk membuat angka pangkat atas (superscript)?",
        options: ["<sub>", "<sup>", "<u>", "<b>"],
        correctAnswer: 1,
        explanation: "Tag <sup> menaikkan teks ke atas, cocok untuk pangkat seperti m². Tag <sub> justru menurunkan teks ke bawah."
      },
      {
        question: "Bagaimana browser memperlakukan spasi kosong berlebih yang ditulis berturut-turut di dalam HTML?",
        options: [
          "Tetap menampilkan semua spasi sesuai ketikan",
          "Menganggapnya error",
          "Hanya menganggapnya sebagai satu spasi",
          "Menghapus seluruh kata di sekitarnya"
        ],
        correctAnswer: 2,
        explanation: "Browser menggabungkan banyak spasi atau baris kosong berturut-turut menjadi satu spasi saja. Itu bukan error dan tidak menghapus kata di sekitarnya."
      },
      {
        question: "Tag yang tepat untuk menulis angka 2 pada rumus kimia H2O agar tampil di bawah adalah...",
        options: ["<sub>", "<sup>", "<u>", "<br>"],
        correctAnswer: 0,
        explanation: "Tag <sub> menampilkan teks sedikit di bawah garis, cocok untuk rumus kimia seperti H₂O. Tag <sup> akan menaikkannya ke atas."
      },
      {
        question: "Perhatikan kode <p>E = mc<sup>2</sup></p>. Apa yang tampil di browser?",
        options: [
          "Angka 2 tampil kecil di bawah huruf c",
          "Angka 2 tampil dengan garis bawah",
          "Angka 2 tidak tampil karena tag tidak dikenal",
          "Angka 2 tampil kecil di atas huruf c sebagai pangkat"
        ],
        correctAnswer: 3,
        explanation: "Tag <sup> membuat angka 2 tampil di atas sebagai pangkat, seperti rumus energi E = mc². Tag <sub> baru akan menempatkannya di bawah."
      },
      {
        question: "Tag <u> dipakai untuk memberi efek apa pada teks?",
        options: [
          "Garis bawah (underline)",
          "Teks miring",
          "Teks tebal",
          "Teks di atas baris"
        ],
        correctAnswer: 0,
        explanation: "Tag <u> memberi garis bawah pada teks yang dibungkusnya. Teks miring memakai <i>, teks tebal memakai <b>, dan teks di atas baris memakai <sup>."
      }
    ]
  },
  {
    id: 6,
    videoId: "C3g0-M5Raws",
    title: "06. Line Break dan Horizontal Rule",
    desc: "Mengatur baris baru tanpa paragraf baru dengan tag <br> serta membuat garis pemisah dengan tag <hr>.",
    summaryBlocks: [
      {
        heading: "Line Break (<br>)",
        points: [
          "Digunakan untuk memaksa teks turun ke baris baru di dalam elemen yang sama tanpa menambah jarak spasi paragraf.",
          "Bersifat self-closing tag (tidak memerlukan tag penutup terpisah)."
        ]
      },
      {
        heading: "Horizontal Rule (<hr>)",
        points: [
          "Digunakan untuk membuat garis pembatas horizontal di halaman web.",
          "Sangat berguna untuk memisahkan antar bagian atau section dokumen."
        ]
      }
    ],
    starterCode: `<p>Baris pertama teks.<br>Baris kedua turun ke bawah menggunakan line break.</p>
<hr>
<p>Ini adalah konten di bawah garis horizontal rule.</p>`,
    quiz: [
      {
        question: "Tag apa yang digunakan untuk membuat baris baru (line break) tanpa membuat paragraf baru?",
        options: ["<p>", "<hr>", "<br>", "<b>"],
        correctAnswer: 2,
        explanation: "Tag <br> memaksa teks turun ke baris berikutnya di dalam elemen yang sama. Tag <p> justru memulai paragraf baru dengan jarak sendiri."
      },
      {
        question: "Apa fungsi utama dari tag <hr> dalam dokumen HTML?",
        options: [
          "Membuat garis pemisah horizontal antar section",
          "Membuat teks tebal",
          "Membuat garis bawah (underline)",
          "Membuat tabel"
        ],
        correctAnswer: 0,
        explanation: "Tag <hr> menampilkan garis pembatas horizontal untuk memisahkan bagian-bagian dokumen. Garis bawah pada teks dibuat dengan <u>, bukan <hr>."
      },
      {
        question: "Mengapa <br> disebut self-closing tag?",
        options: [
          "Karena menutup otomatis seluruh tag di atasnya",
          "Karena tidak memerlukan tag penutup terpisah",
          "Karena hanya dapat dipakai satu kali per halaman",
          "Karena harus ditulis di dalam tag <head>"
        ],
        correctAnswer: 1,
        explanation: "Self-closing tag berdiri sendiri tanpa pasangan penutup seperti </br>. Ia boleh dipakai berkali-kali dan ditulis di dalam isi halaman, bukan di <head>."
      },
      {
        question: "Perhatikan kode <p>Pagi<br>Siang</p>. Bagaimana hasilnya di browser?",
        options: [
          "Kata Pagi dan Siang tampil dua paragraf dengan jarak lebar",
          "Kata Pagi dan Siang tampil sejajar dengan garis di antaranya",
          "Kata Siang tidak tampil karena terpotong tag <br>",
          "Kata Pagi dan Siang tampil pada dua baris di dalam satu paragraf"
        ],
        correctAnswer: 3,
        explanation: "Tag <br> hanya memindahkan teks ke baris baru di paragraf yang sama tanpa menambah jarak paragraf. Garis pemisah baru muncul bila memakai <hr>."
      },
      {
        question: "Kamu ingin memisahkan bagian Profil dan bagian Hobi pada halaman dengan sebuah garis. Tag yang sesuai adalah...",
        options: ["<br>", "<hr>", "<sub>", "<title>"],
        correctAnswer: 1,
        explanation: "Tag <hr> membuat garis pembatas horizontal antar bagian halaman. Tag <br> hanya membuat baris baru dan tidak menampilkan garis."
      }
    ]
  },
  {
    id: 7,
    videoId: "LkyYbxjFkeQ",
    title: "07. Strong, Emphasis, Blockquote dan Quote",
    desc: "Mempelajari semantik markup untuk teks penting (strong), penekanan (em), kutipan panjang (blockquote), dan kutipan pendek (q).",
    summaryBlocks: [
      {
        heading: "Semantik Teks",
        points: [
          "<strong>: Menandai teks yang sangat penting secara semantik (secara default ditampilkan tebal).",
          "<em>: Memberikan penekanan pada teks (secara default ditampilkan miring).",
          "<blockquote>: Membuat blok kutipan teks panjang yang terpisah dari alur paragraf biasa.",
          "<q>: Menyisipkan kutipan pendek di dalam kalimat (biasanya otomatis diapit tanda kutip)."
        ]
      }
    ],
    starterCode: `<p><strong>Perhatian:</strong> Dilarang keras merusak fasilitas lab!</p>
<p>Ia berkata, <q>Selalu jaga kesehatan dimanapun kamu berada.</q></p>
<blockquote>"Mens sana in corpore sano" - Jiwa yang sehat di dalam tubuh yang kuat.</blockquote>`,
    quiz: [
      {
        question: "Tag semantik apakah yang digunakan untuk menunjukkan teks yang memiliki tingkat kepentingan tinggi (strong importance)?",
        options: ["<b>", "<strong>", "<i>", "<q>"],
        correctAnswer: 1,
        explanation: "Tag <strong> menandai teks yang sangat penting secara makna, dan biasanya tampil tebal. Tag <b> hanya menebalkan tampilan tanpa menyatakan arti penting."
      },
      {
        question: "Tag apa yang digunakan untuk membuat blok kutipan teks panjang yang menjorok (indent)?",
        options: ["<blockquote>", "<q>", "<cite>", "<address>"],
        correctAnswer: 0,
        explanation: "Tag <blockquote> membuat blok kutipan panjang yang terpisah dari alur paragraf biasa. Tag <q> khusus untuk kutipan pendek di dalam kalimat."
      },
      {
        question: "Tag <em> digunakan untuk tujuan apa?",
        options: [
          "Menandai kutipan panjang yang terpisah dari paragraf",
          "Menandai teks yang sangat penting dan tampil tebal",
          "Memberi penekanan pada teks yang biasanya tampil miring",
          "Menyisipkan kutipan pendek yang diberi tanda kutip"
        ],
        correctAnswer: 2,
        explanation: "Tag <em> memberi penekanan pada teks dan secara default ditampilkan miring. Teks yang sangat penting memakai <strong>, sedangkan kutipan memakai <blockquote> atau <q>."
      },
      {
        question: "Perhatikan kode <p>Ia berkata, <q>Tetap semangat</q>.</p>. Apa yang dilakukan browser terhadap tag <q>?",
        options: [
          "Menampilkan teks itu menjorok sebagai blok terpisah",
          "Menampilkan teks itu dengan garis bawah",
          "Menyembunyikan teks itu dari halaman",
          "Menampilkan teks itu dengan diapit tanda kutip otomatis"
        ],
        correctAnswer: 3,
        explanation: "Tag <q> untuk kutipan pendek di dalam kalimat dan biasanya otomatis diberi tanda kutip oleh browser. Tampilan menjorok sebagai blok adalah ciri <blockquote>."
      },
      {
        question: "Kamu menyalin satu paragraf panjang pendapat seorang tokoh ke dalam halaman. Tag yang paling sesuai adalah...",
        options: ["<q>", "<em>", "<blockquote>", "<strong>"],
        correctAnswer: 2,
        explanation: "Kutipan panjang yang berdiri sebagai blok sendiri cocok memakai <blockquote>. Tag <q> hanya pantas untuk kutipan pendek yang menyatu dengan kalimat."
      }
    ]
  },
  {
    id: 8,
    videoId: "kVNJKVBAN-s",
    title: "08. Extra Tag (Abbr, DFN, Site, Ins, Del)",
    desc: "Mempelajari tag tambahan seperti singkatan (<abbr>), definisi (<dfn>), sitasi (<cite>), serta coret (<del>) dan sisip (<ins>).",
    summaryBlocks: [
      {
        heading: "Tag Tambahan (Extra Tags)",
        points: [
          "<abbr title='...'>: Menandai singkatan yang menampilkan tooltip kepanjangannya saat kursor diarahkan.",
          "<dfn>: Menandai istilah definisi.",
          "<cite>: Menandai sitasi atau judul karya/buku.",
          "<del>: Menandai teks yang telah dihapus (dicoret).",
          "<ins>: Menandai teks baru yang disisipkan (digarisbawahi)."
        ]
      }
    ],
    starterCode: `<p>Ucup sekolah di <abbr title="Sekolah Dasar">SD</abbr> Merdeka.</p>
<p>Harga lama <del>Rp 100.000</del> menjadi harga baru <ins>Rp 75.000</ins>!</p>
<p>Saya sudah membaca buku <cite>Harry Potter</cite>.</p>`,
    quiz: [
      {
        question: "Atribut apa yang dipasangkan pada tag <abbr> agar penjelasan kepanjangannya muncul saat kursor diarahkan?",
        options: ["href", "src", "title", "alt"],
        correctAnswer: 2,
        explanation: "Isi atribut title pada <abbr> tampil sebagai tooltip kepanjangan singkatan saat kursor diarahkan. Atribut href untuk link, src untuk sumber gambar, dan alt untuk teks pengganti gambar."
      },
      {
        question: "Tag HTML manakah yang digunakan untuk menandai teks yang dihapus atau dicoret (deleted text)?",
        options: ["<del>", "<ins>", "<strike>", "<remove>"],
        correctAnswer: 0,
        explanation: "Tag <del> menandai teks yang telah dihapus dan biasanya tampil dicoret. Tag <ins> berlawanan, yaitu untuk teks baru yang disisipkan."
      },
      {
        question: "Tag <ins> biasanya dipakai untuk menandai apa?",
        options: [
          "Teks lama yang dihapus dan tampil dicoret",
          "Judul buku atau karya yang dikutip",
          "Singkatan yang memiliki tooltip kepanjangan",
          "Teks baru yang disisipkan dan umumnya tampil bergaris bawah"
        ],
        correctAnswer: 3,
        explanation: "Tag <ins> menandai teks yang baru disisipkan, biasanya dengan garis bawah. Teks yang dihapus memakai <del>, judul karya memakai <cite>, dan singkatan memakai <abbr>."
      },
      {
        question: "Kamu menulis nama buku Laskar Pelangi dalam sebuah kalimat. Tag yang sesuai untuk menandai judul karya itu adalah...",
        options: ["<abbr>", "<cite>", "<ins>", "<del>"],
        correctAnswer: 1,
        explanation: "Tag <cite> menandai sitasi atau judul karya seperti buku. Tag <abbr> untuk singkatan, <ins> untuk teks sisipan, dan <del> untuk teks yang dihapus."
      },
      {
        question: "Perhatikan kode <p>Harga <del>Rp 50.000</del> <ins>Rp 40.000</ins></p>. Bagaimana tampilannya di browser?",
        options: [
          "Rp 50.000 tampil bergaris bawah dan Rp 40.000 tampil dicoret",
          "Kedua harga tampil dicoret",
          "Hanya Rp 40.000 yang tampil karena <del> menghapus semua teks",
          "Rp 50.000 tampil dicoret dan Rp 40.000 tampil bergaris bawah"
        ],
        correctAnswer: 3,
        explanation: "Tag <del> menampilkan teks dicoret dan <ins> menampilkan teks bergaris bawah, sehingga harga lama tercoret dan harga baru bergaris bawah. Kedua teks tetap tampil di halaman."
      }
    ]
  }
];

