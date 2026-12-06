export const advancedLessonsData = [
  {
    id: 1,
    videoId: "ahukMeW11gg",
    title: "01. Link dan Multi Page",
    desc: "Membuat tautan hyperlink menggunakan tag a untuk menghubungkan antar halaman.",
    summaryBlocks: [
      {
        heading: "Hyperlink",
        points: ["Menggunakan tag <a> dengan atribut href."]
      }
    ],
    starterCode: `<a href="about.html">Ke Halaman About</a>`,
    quiz: [
      {
        question: "Tag HTML apa yang dipakai untuk membuat tautan (hyperlink)?",
        options: ["<link>", "<a>", "<href>", "<url>"],
        correctAnswer: 1,
        explanation: "Tag <a> (anchor) adalah tag untuk membuat tautan yang bisa diklik. <link> dipakai di head untuk menghubungkan berkas seperti CSS, sedangkan <href> dan <url> bukan tag HTML."
      },
      {
        question: "Atribut apa yang menyimpan alamat tujuan pada tag <a>?",
        options: ["src", "target", "alt", "href"],
        correctAnswer: 3,
        explanation: "href (hypertext reference) berisi alamat tujuan tautan. src dipakai pada gambar atau video, target mengatur tempat membuka, dan alt khusus gambar."
      },
      {
        question: "Pada kode <a href=\"about.html\">Ke Halaman About</a>, bagian manakah yang tampil sebagai teks tautan di browser?",
        options: ["Ke Halaman About", "about.html", "href", "<a>"],
        correctAnswer: 0,
        explanation: "Teks yang berada di antara tag pembuka dan penutup <a> adalah yang tampil dan bisa diklik. about.html hanyalah alamat tujuan yang tersimpan di atribut href."
      },
      {
        question: "Sebuah website punya halaman index.html dan kontak.html. Kode mana yang benar untuk membuat tautan dari index.html ke kontak.html?",
        options: ["<a src=\"kontak.html\">Hubungi Kami</a>", "<a link=\"kontak.html\">Hubungi Kami</a>", "<a href=\"kontak.html\">Hubungi Kami</a>", "<link href=\"kontak.html\">Hubungi Kami</link>"],
        correctAnswer: 2,
        explanation: "Tautan antarhalaman ditulis dengan <a> dan atribut href yang berisi nama berkas tujuan. Atribut src dan link tidak dikenal oleh tag <a>, dan <link> bukan untuk tautan yang diklik."
      },
      {
        question: "Website yang terdiri dari beberapa berkas HTML yang saling terhubung lewat tautan disebut website...",
        options: ["single page", "tanpa tautan", "satu berkas", "multi page"],
        correctAnswer: 3,
        explanation: "Website multi page terdiri dari beberapa halaman HTML yang dihubungkan dengan tag <a>. Pada single page, semua konten berada dalam satu halaman saja."
      }
    ]
  },
  {
    id: 2,
    videoId: "ahukMeW11gg",
    title: "02. Navigasi Lanjutan & Target",
    desc: "Mengatur target _blank untuk membuka tab baru browser.",
    summaryBlocks: [
      {
        heading: "Target Atribut",
        points: ["Membuka halaman di tab baru browser."]
      }
    ],
    starterCode: `<a href="index.html" target="_blank">Buka Tab Baru</a>`,
    quiz: [
      {
        question: "Nilai atribut target apa yang membuat tautan terbuka di tab baru?",
        options: ["_self", "_blank", "_parent", "_top"],
        correctAnswer: 1,
        explanation: "target=\"_blank\" membuka tujuan tautan di tab atau jendela baru. _self adalah bawaan, yaitu membuka di tab yang sama."
      },
      {
        question: "Jika atribut target tidak ditulis pada tag <a>, tautan akan terbuka di mana?",
        options: ["Di tab yang sama", "Di tab baru", "Di jendela pop-up kecil", "Tidak terbuka sama sekali"],
        correctAnswer: 0,
        explanation: "Tanpa target, browser memakai perilaku bawaan yaitu _self, jadi halaman tujuan menggantikan halaman yang sedang dibuka."
      },
      {
        question: "Bagaimana cara yang benar menulis tautan ke index.html yang terbuka di tab baru?",
        options: ["<a href=\"index.html\" tab=\"new\">Beranda</a>", "<a href=\"index.html\" open=\"_blank\">Beranda</a>", "<a href=\"index.html\" target=\"_blank\">Beranda</a>", "<a target=\"index.html\" href=\"_blank\">Beranda</a>"],
        correctAnswer: 2,
        explanation: "Atribut target ditulis di tag pembuka <a> bersama href, dengan nilai _blank. Pilihan lain memakai nama atribut yang salah atau menukar isi href dan target."
      },
      {
        question: "Untuk apa membuka tautan di tab baru dengan target=\"_blank\" biasanya dipakai?",
        options: ["Agar halaman asal otomatis tertutup", "Agar tautan berubah warna menjadi biru", "Agar tautan tidak bisa diklik dua kali", "Agar pengunjung tidak meninggalkan halaman asal saat membuka tautan"],
        correctAnswer: 3,
        explanation: "Tab baru membuat halaman asal tetap terbuka, sehingga nyaman untuk tautan ke situs luar. Atribut ini tidak mengubah warna atau membatasi klik."
      },
      {
        question: "Pada kode <a href=\"index.html\" target=\"_blank\">Buka Tab Baru</a>, apa fungsi href?",
        options: ["Menentukan alamat tujuan tautan", "Menentukan cara tab dibuka", "Menentukan teks yang tampil", "Menentukan warna tautan"],
        correctAnswer: 0,
        explanation: "href berisi alamat atau berkas tujuan. Cara membuka tab diatur oleh target, dan teks tampil berasal dari isi di antara tag <a>."
      }
    ]
  },
  {
    id: 3,
    videoId: "AxP8NPhCctA",
    title: "03. HTML Attributes",
    desc: "Mengenal informasi tambahan id, class, dan title pada elemen.",
    summaryBlocks: [
      {
        heading: "Atribut",
        points: ["Atribut diletakkan di tag pembuka."]
      }
    ],
    starterCode: `<p title="Keterangan">Arahkan kursor ke sini</p>`,
    quiz: [
      {
        question: "Di mana atribut HTML umumnya diletakkan?",
        options: ["Di tag penutup", "Di tag pembuka", "Di luar elemen", "Di dalam head"],
        correctAnswer: 1,
        explanation: "Atribut ditulis di dalam tag pembuka, setelah nama tag, misalnya <p title=\"...\">. Tag penutup hanya berisi nama tag."
      },
      {
        question: "Atribut apa yang memunculkan teks keterangan kecil saat kursor diarahkan ke elemen?",
        options: ["class", "id", "title", "alt"],
        correctAnswer: 2,
        explanation: "Atribut title menampilkan tooltip saat kursor diarahkan ke elemen. class dan id dipakai untuk penamaan, sedangkan alt khusus gambar."
      },
      {
        question: "Bagaimana format penulisan atribut yang benar pada elemen paragraf?",
        options: ["<p id=\"intro\">Halo</p>", "<p id=intro>Halo</p id>", "<p>id=\"intro\" Halo</p>", "<p \"id\"=\"intro\">Halo</p>"],
        correctAnswer: 0,
        explanation: "Atribut berbentuk nama=\"nilai\" dan diletakkan di dalam tag pembuka. Pilihan lain menaruhnya di luar tag, di tag penutup, atau menaruh nama dalam tanda kutip."
      },
      {
        question: "Atribut manakah yang cocok untuk memberi nama yang sama pada beberapa elemen sekaligus?",
        options: ["id", "title", "href", "class"],
        correctAnswer: 3,
        explanation: "class boleh dipakai pada banyak elemen sehingga cocok untuk mengelompokkan. id seharusnya unik, hanya untuk satu elemen di halaman."
      },
      {
        question: "Mengapa nilai atribut id sebaiknya tidak sama pada dua elemen dalam satu halaman?",
        options: ["Karena browser akan menghapus elemen kedua", "Karena id hanya boleh dipakai pada tag <p>", "Karena id berfungsi sebagai pengenal unik satu elemen", "Karena id akan mengubah warna elemen"],
        correctAnswer: 2,
        explanation: "id adalah identitas unik sehingga satu id hanya boleh dimiliki satu elemen. Ini tidak terbatas pada tag tertentu dan tidak mengubah tampilan."
      }
    ]
  },
  {
    id: 4,
    videoId: "UK5CPO7Q9uI",
    title: "04. Tabel HTML",
    desc: "Membuat baris dan kolom dengan table, tr, th, dan td.",
    summaryBlocks: [
      {
        heading: "Tabel",
        points: ["Struktur baris dan data sel tabel."]
      }
    ],
    starterCode: `<table border="1">\n  <tr><th>Header</th></tr>\n  <tr><td>Data</td></tr>\n</table>`,
    quiz: [
      {
        question: "Tag apa yang dipakai untuk membuat baris tabel?",
        options: ["<td>", "<th>", "<tr>", "<table>"],
        correctAnswer: 2,
        explanation: "<tr> (table row) membuat satu baris. <td> adalah sel data, <th> sel judul, dan <table> pembungkus seluruh tabel."
      },
      {
        question: "Tag manakah yang digunakan untuk sel judul (header) kolom yang biasanya tampil tebal dan rata tengah?",
        options: ["<th>", "<td>", "<tr>", "<tb>"],
        correctAnswer: 0,
        explanation: "<th> (table header) membuat sel judul dan biasanya otomatis tebal serta rata tengah. <td> untuk data biasa, dan <tb> bukan tag HTML."
      },
      {
        question: "Pada kode <tr><td>A</td><td>B</td><td>C</td></tr>, berapa kolom yang dihasilkan pada baris tersebut?",
        options: ["1 kolom", "2 kolom", "4 kolom", "3 kolom"],
        correctAnswer: 3,
        explanation: "Setiap <td> membentuk satu sel, dan ada tiga <td> dalam satu <tr>, jadi baris itu memiliki 3 kolom."
      },
      {
        question: "Urutan susunan tag yang benar untuk membuat tabel adalah...",
        options: ["<td> berisi <table>, lalu <table> berisi <tr>", "<table> berisi <tr>, lalu <tr> berisi <th> atau <td>", "<tr> berisi <table>, lalu <table> berisi <td>", "<th> berisi <tr>, lalu <tr> berisi <table>"],
        correctAnswer: 1,
        explanation: "Tabel dibangun dari luar ke dalam: table, lalu baris tr, lalu sel th atau td. Urutan terbalik tidak valid."
      },
      {
        question: "Atribut border=\"1\" pada <table border=\"1\"> berfungsi untuk...",
        options: ["Membuat tabel hanya punya satu baris", "Menampilkan garis tepi pada tabel dan selnya", "Memberi judul pada tabel", "Membuat tabel hanya punya satu kolom"],
        correctAnswer: 1,
        explanation: "Atribut border=\"1\" memunculkan garis tepi sehingga batas baris dan kolom terlihat. Atribut ini tidak mengatur jumlah baris atau kolom."
      }
    ]
  },
  {
    id: 5,
    videoId: "CBuFc2nGEDo",
    title: "05. Form HTML",
    desc: "Membuat form input teks, password, dan tombol submit.",
    summaryBlocks: [
      {
        heading: "Formulir",
        points: ["Wadah input data pengguna."]
      }
    ],
    starterCode: `<form>\n  <input type="text" placeholder="Nama">\n  <button type="submit">Kirim</button>\n</form>`,
    quiz: [
      {
        question: "Nilai atribut type apa yang membuat isian menyamarkan karakter yang diketik, seperti sandi?",
        options: ["text", "hidden", "password", "secure"],
        correctAnswer: 2,
        explanation: "type=\"password\" menampilkan karakter sebagai titik atau bintang. hidden menyembunyikan seluruh kolom dari pandangan, dan secure bukan nilai yang valid."
      },
      {
        question: "Tag apa yang membungkus semua kolom isian dan tombol kirim agar datanya bisa dikirim?",
        options: ["<input>", "<form>", "<fieldset>", "<submit>"],
        correctAnswer: 1,
        explanation: "<form> adalah wadah input data pengguna. <input> hanya satu kolom isian, dan <submit> bukan tag HTML."
      },
      {
        question: "Pada kode <input type=\"text\" placeholder=\"Nama\">, apa fungsi placeholder?",
        options: ["Menampilkan teks petunjuk samar di dalam kolom sebelum diisi", "Menjadikan isian wajib diisi", "Menyembunyikan teks yang diketik", "Menentukan nama tombol kirim"],
        correctAnswer: 0,
        explanation: "placeholder menampilkan petunjuk yang hilang saat pengguna mengetik. Ia tidak membuat isian wajib dan tidak menyamarkan teks."
      },
      {
        question: "Kode mana yang benar untuk membuat tombol yang mengirim form?",
        options: ["<button type=\"send\">Kirim</button>", "<input type=\"kirim\">Kirim</input>", "<submit>Kirim</submit>", "<button type=\"submit\">Kirim</button>"],
        correctAnswer: 3,
        explanation: "Tombol pengirim dibuat dengan <button type=\"submit\">. Nilai send dan kirim tidak dikenal, dan <submit> bukan tag HTML."
      },
      {
        question: "Kode berikut menghasilkan apa: <input type=\"password\" placeholder=\"Sandi\">?",
        options: ["Kolom isian yang menampilkan petunjuk Sandi dan menyamarkan ketikan", "Kolom isian yang menampilkan sandi apa adanya", "Tombol berlabel Sandi", "Kolom isian yang tidak terlihat"],
        correctAnswer: 0,
        explanation: "Gabungan type=\"password\" dan placeholder membuat kolom dengan petunjuk, dan karakter yang diketik disamarkan."
      }
    ]
  },
  {
    id: 6,
    videoId: "M_ZlrjV0chU",
    title: "06. Menampilkan Gambar",
    desc: "Menyisipkan file gambar menggunakan tag img.",
    summaryBlocks: [
      {
        heading: "Gambar",
        points: ["Atribut src dan alt pada gambar."]
      }
    ],
    starterCode: `<img src="gambar.jpg" alt="Contoh Gambar">`,
    quiz: [
      {
        question: "Atribut apa yang wajib diisi untuk menunjukkan lokasi file gambar pada tag <img>?",
        options: ["href", "src", "link", "source"],
        correctAnswer: 1,
        explanation: "src (source) berisi alamat berkas gambar. href dipakai pada tautan, sedangkan link dan source bukan atribut tag img."
      },
      {
        question: "Apa fungsi atribut alt pada gambar?",
        options: ["Mengatur lebar gambar", "Menentukan lokasi berkas gambar", "Membuat gambar bisa diklik", "Teks pengganti yang tampil atau dibacakan jika gambar tidak dapat dimuat"],
        correctAnswer: 3,
        explanation: "alt adalah teks alternatif, penting untuk pembaca layar dan saat gambar gagal tampil. Lokasi berkas ditentukan oleh src."
      },
      {
        question: "Manakah penulisan tag gambar yang benar?",
        options: ["<img>gambar.jpg</img>", "<image href=\"gambar.jpg\">", "<img src=\"gambar.jpg\" alt=\"Contoh Gambar\">", "<img link=\"gambar.jpg\" />Contoh"],
        correctAnswer: 2,
        explanation: "<img> adalah tag tunggal tanpa tag penutup, dan sumbernya ditulis lewat atribut src. Pilihan lain memakai tag atau atribut yang salah."
      },
      {
        question: "Mengapa tag <img> tidak memerlukan tag penutup </img>?",
        options: ["Karena <img> adalah elemen kosong yang tidak membungkus isi apa pun", "Karena tag penutupnya otomatis ditambah oleh CSS", "Karena gambar hanya boleh dipakai sekali", "Karena <img> hanya berlaku di dalam <head>"],
        correctAnswer: 0,
        explanation: "Gambar tidak memiliki teks di antara tag, sehingga <img> termasuk elemen kosong. Informasinya semua ada di atribut."
      },
      {
        question: "Jika berkas gambar tidak ditemukan di lokasi pada src, apa yang kemungkinan tampil di browser?",
        options: ["Halaman menjadi kosong seluruhnya", "Gambar lain yang paling mirip", "Pesan error yang menghentikan halaman", "Ikon gambar rusak dan teks dari atribut alt"],
        correctAnswer: 3,
        explanation: "Browser menampilkan ikon gambar rusak dan, bila ada, teks alt. Halaman lainnya tetap tampil normal."
      }
    ]
  },
  {
    id: 7,
    videoId: "UbXUnaQ9hpc",
    title: "07. Video HTML",
    desc: "Menyematkan pemutar video multimedia dengan tag video.",
    summaryBlocks: [
      {
        heading: "Video",
        points: ["Atribut controls untuk tombol putar."]
      }
    ],
    starterCode: `<video controls>\n  <source src="video.mp4" type="video/mp4">\n</video>`,
    quiz: [
      {
        question: "Atribut apa yang membuat tombol kontrol pemutar muncul pada tag <video>?",
        options: ["show", "controls", "buttons", "player"],
        correctAnswer: 1,
        explanation: "controls menampilkan tombol putar, jeda, dan volume. Tanpanya video tampil tanpa panel kontrol. Pilihan lain bukan atribut valid."
      },
      {
        question: "Pada kode <video controls><source src=\"video.mp4\" type=\"video/mp4\"></video>, apa fungsi tag <source>?",
        options: ["Menentukan berkas video dan jenis formatnya", "Menampilkan tombol putar", "Memberi judul pada video", "Membuat video diulang terus"],
        correctAnswer: 0,
        explanation: "<source> memuat alamat berkas (src) dan jenis format (type). Tombol putar muncul karena atribut controls pada <video>."
      },
      {
        question: "Nilai type yang tepat untuk berkas video berformat MP4 adalah...",
        options: ["mp4/video", "movie/mp4", "video/mp4", "file/mp4"],
        correctAnswer: 2,
        explanation: "Jenis media ditulis dalam format kategori/format, sehingga MP4 menjadi video/mp4. Urutan terbalik atau kategori lain tidak dikenal."
      },
      {
        question: "Kegunaan utama tag <video> dalam sebuah halaman web adalah...",
        options: ["Membuat tautan ke situs video", "Menambah gambar diam pada halaman", "Memutar suara tanpa tampilan", "Menyematkan pemutar video langsung di halaman"],
        correctAnswer: 3,
        explanation: "<video> menanamkan pemutar multimedia di halaman, sehingga video bisa diputar tanpa meninggalkan halaman."
      },
      {
        question: "Apa yang terjadi jika <video> ditulis tanpa atribut controls dan tanpa atribut lain?",
        options: ["Video langsung diputar dengan suara penuh", "Video tidak akan tampil sama sekali", "Video tampil tetapi pengguna tidak punya tombol untuk memutarnya", "Video otomatis menampilkan tombol dari <source>"],
        correctAnswer: 2,
        explanation: "Tanpa controls, tidak ada antarmuka pemutar sehingga pengguna sulit memulai video. Video juga tidak otomatis diputar."
      }
    ]
  },
  {
    id: 8,
    videoId: "AYfI3EVsrSc",
    title: "08. Suara dan Musik (Audio)",
    desc: "Memasukkan pemutar file audio dengan tag audio.",
    summaryBlocks: [
      {
        heading: "Audio",
        points: ["Atribut controls untuk musik latar."]
      }
    ],
    starterCode: `<audio controls>\n  <source src="audio.mp3" type="audio/mpeg">\n</audio>`,
    quiz: [
      {
        question: "Tag HTML apa yang dipakai untuk menyisipkan file suara?",
        options: ["<sound>", "<music>", "<audio>", "<mp3>"],
        correctAnswer: 2,
        explanation: "<audio> adalah tag standar untuk pemutar suara. <sound>, <music>, dan <mp3> bukan tag HTML."
      },
      {
        question: "Atribut apa pada <audio> yang menampilkan tombol putar dan pengatur volume?",
        options: ["play", "buttons", "volume", "controls"],
        correctAnswer: 3,
        explanation: "Atribut controls menampilkan pemutar bawaan browser berisi putar, jeda, dan volume. Pilihan lain bukan atribut valid."
      },
      {
        question: "Nilai type yang tepat untuk berkas audio berformat MP3 adalah...",
        options: ["mp3/audio", "audio/mpeg", "sound/mpeg", "music/mp3"],
        correctAnswer: 1,
        explanation: "Jenis MIME untuk MP3 adalah audio/mpeg, dengan format kategori/format. Pilihan lain tidak dikenal browser."
      },
      {
        question: "Mengapa <source src=\"audio.mp3\" type=\"audio/mpeg\"> ditulis di dalam tag <audio>?",
        options: ["Untuk menunjukkan berkas suara yang akan diputar beserta formatnya", "Untuk menampilkan judul lagu", "Untuk membuat suara menjadi lebih keras", "Untuk menyembunyikan tombol pemutar"],
        correctAnswer: 0,
        explanation: "<source> memberi tahu browser lokasi berkas dan jenis formatnya. Ia tidak mengatur volume, judul, atau tombol."
      },
      {
        question: "Kode mana yang benar untuk memasukkan pemutar musik latar lengkap dengan tombol kontrol?",
        options: ["<audio control src=\"lagu.mp3\"></sound>", "<audio controls><source src=\"lagu.mp3\" type=\"audio/mpeg\"></audio>", "<music controls><source src=\"lagu.mp3\"></music>", "<audio><controls src=\"lagu.mp3\"></audio>"],
        correctAnswer: 1,
        explanation: "Tag yang benar adalah <audio> dengan atribut controls dan <source> di dalamnya. Pilihan lain salah menulis atribut, tag, atau tag penutup."
      }
    ]
  }
];