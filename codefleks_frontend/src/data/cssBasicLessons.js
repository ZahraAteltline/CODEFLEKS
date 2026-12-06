export const cssBasicLessons = [
  {
    id: 1,
    videoId: "AQOBN9XByf0",
    title: "01. Apa Itu CSS",
    desc: "Mengenal konsep dasar Cascading Style Sheets (CSS) dan fungsinya untuk mempercantik tampilan elemen HTML.",
    summaryBlocks: [
      {
        heading: "Pengertian CSS",
        points: [
          "CSS singkatan dari Cascading Style Sheets, yaitu aturan untuk memberikan style dan mengubah tampilan teks atau elemen HTML."
        ]
      }
    ],
    starterCode: `<!DOCTYPE html>\n<html>\n<head>\n  <title>Belajar CSS Dasar</title>\n</head>\n<body>\n  <h1>Halo Dunia</h1>\n  <p>Hari ini belajar CSS pertama kali.</p>\n</body>\n</html>`,
    quiz: [
      {
        question: "Apa kepanjangan dari CSS?",
        options: ["Cascading Style Sheets", "Creative Style System", "Computer Style Syntax", "Colorful Style Source"],
        correctAnswer: 0,
        explanation: "CSS adalah singkatan dari Cascading Style Sheets, yaitu bahasa aturan untuk mengatur tampilan elemen HTML. Opsi lain hanyalah singkatan karangan yang tidak dikenal."
      },
      {
        question: "Apa fungsi utama CSS pada sebuah halaman web?",
        options: ["Menentukan struktur dan isi dokumen seperti judul dan paragraf", "Mengatur tampilan elemen HTML seperti warna dan ukuran teks", "Menyimpan data pengguna ke dalam basis data di server", "Membuat halaman bereaksi terhadap klik lewat logika program"],
        correctAnswer: 1,
        explanation: "CSS bertugas mempercantik tampilan. Struktur dan isi dokumen diatur oleh HTML, sedangkan penyimpanan data dan logika program bukan tugas CSS."
      },
      {
        question: "Jika HTML diibaratkan kerangka dan isi sebuah rumah, CSS paling tepat diibaratkan sebagai apa?",
        options: ["Fondasi dan tiang yang menopang bangunan", "Daftar nama penghuni yang tinggal di rumah", "Cat, dekorasi, dan penataan interior rumah", "Saklar listrik yang menyalakan semua fitur"],
        correctAnswer: 2,
        explanation: "CSS tidak mengubah isi atau kerangka, tetapi mempercantik tampilannya, mirip cat dan dekorasi pada rumah."
      },
      {
        question: "Pada starter code ada elemen <h1> berisi tulisan Halo Dunia. Apa yang bisa dilakukan CSS terhadap elemen itu tanpa mengubah isi HTML-nya?",
        options: ["Mengganti tulisannya menjadi Selamat Pagi", "Mengubahnya menjadi tag <p> secara otomatis", "Menambahkan judul pada tab browser", "Mengubah warna dan ukuran tampilannya"],
        correctAnswer: 3,
        explanation: "CSS hanya mengatur tampilan, seperti warna dan ukuran. Mengganti teks, mengubah jenis tag, atau mengisi judul tab adalah urusan HTML."
      },
      {
        question: "Manakah yang BUKAN merupakan tugas CSS?",
        options: ["Menambahkan paragraf baru ke dalam isi halaman", "Mengubah warna teks judul", "Mengatur ukuran huruf paragraf", "Memberi warna latar pada sebuah kotak"],
        correctAnswer: 0,
        explanation: "Menambah paragraf berarti menambah isi dokumen, dan itu dikerjakan dengan HTML. Warna, ukuran, dan latar adalah pengaturan tampilan milik CSS."
      }
    ]
  },
  {
    id: 2,
    videoId: "NuJxNI0GltM",
    title: "02. Inline CSS",
    desc: "Cara menuliskan style CSS secara langsung di dalam tag HTML menggunakan atribut style.",
    summaryBlocks: [
      {
        heading: "Inline CSS",
        points: [
          "Menuliskan properti style langsung pada elemen HTML target.",
          "Tidak direkomendasikan untuk dokumen yang besar karena membuat kode bercampur aduk."
        ]
      }
    ],
    starterCode: `<!DOCTYPE html>\n<html>\n<head>\n  <title>Inline CSS</title>\n</head>\n<body>\n  <h1 style="color: green; font-size: 30px;">Teks Hijau dengan Inline CSS</h1>\n</body>\n</html>`,
    quiz: [
      {
        question: "Atribut apa yang digunakan untuk menulis Inline CSS di dalam tag HTML?",
        options: ["class", "style", "id", "css"],
        correctAnswer: 1,
        explanation: "Inline CSS ditulis pada atribut style, misalnya style=\"color: red;\". Atribut class dan id dipakai untuk penanda elemen, sedangkan atribut css tidak ada."
      },
      {
        question: "Apa efek dari kode <p style=\"color: red;\">Halo</p>?",
        options: ["Semua paragraf pada halaman menjadi merah", "Latar belakang paragraf itu menjadi merah", "Teks pada paragraf itu saja berwarna merah", "Tidak ada efek karena style harus ditulis di dalam <head>"],
        correctAnswer: 2,
        explanation: "Inline CSS hanya berlaku pada elemen tempat atribut style ditulis. Properti color mengubah warna teks, bukan latar belakang."
      },
      {
        question: "Mengapa Inline CSS tidak direkomendasikan untuk dokumen yang besar?",
        options: ["Browser menolak membaca atribut style pada dokumen besar", "Inline CSS hanya mampu mengubah warna teks saja", "Atribut style hilang otomatis jika halaman terlalu panjang", "Kode HTML bercampur dengan style sehingga sulit dirawat"],
        correctAnswer: 3,
        explanation: "Pada dokumen besar, style yang menempel di setiap tag membuat kode berantakan dan sulit diubah. Inline CSS tetap bisa dibaca browser dan bisa mengatur banyak properti."
      },
      {
        question: "Tanda apa yang memisahkan dua properti di dalam atribut style, seperti pada color: green; font-size: 30px;?",
        options: ["Titik koma (;)", "Koma (,)", "Titik dua (:)", "Garis miring (/)"],
        correctAnswer: 0,
        explanation: "Setiap pasangan properti dan nilai diakhiri titik koma. Titik dua dipakai untuk memisahkan nama properti dari nilainya."
      },
      {
        question: "Pada <h1 style=\"color: green; font-size: 30px;\">, apa fungsi bagian font-size: 30px?",
        options: ["Mengatur warna huruf judul menjadi 30 persen hijau", "Mengatur ukuran huruf judul menjadi 30 piksel", "Mengatur lebar kotak judul menjadi 30 piksel", "Mengatur ketebalan huruf judul menjadi 30"],
        correctAnswer: 1,
        explanation: "font-size adalah properti ukuran huruf, dan px adalah satuan piksel. Warna diatur oleh properti color, bukan oleh font-size."
      }
    ]
  },
  {
    id: 3,
    videoId: "K_B2g1t0jVA",
    title: "03. Internal CSS",
    desc: "Menuliskan aturan CSS di dalam satu file HTML yang sama menggunakan tag <style> di bagian kepala (<head>).",
    summaryBlocks: [
      {
        heading: "Internal CSS",
        points: [
          "Menggunakan tag <style> di dalam bagian <head> dokumen HTML.",
          "Membuat kode lebih rapi dibandingkan Inline CSS dalam satu halaman."
        ]
      }
    ],
    starterCode: `<!DOCTYPE html>\n<html>\n<head>\n  <title>Internal CSS</title>\n  <style>\n    h1 { color: blue; }\n  </style>\n</head>\n<body>\n  <h1>Teks Biru dengan Internal CSS</h1>\n</body>\n</html>`,
    quiz: [
      {
        question: "Di dalam tag bagian manakah Internal CSS biasanya diletakkan?",
        options: ["<body>", "<title>", "<head>", "<footer>"],
        correctAnswer: 2,
        explanation: "Internal CSS ditulis di dalam tag <style> yang diletakkan di bagian <head> dokumen HTML."
      },
      {
        question: "Tag apa yang membungkus aturan CSS pada Internal CSS?",
        options: ["<link>", "<css>", "<script>", "<style>"],
        correctAnswer: 3,
        explanation: "Aturan Internal CSS dibungkus tag <style>. Tag <link> dipakai untuk Eksternal CSS, dan <script> untuk JavaScript."
      },
      {
        question: "Apa kelebihan Internal CSS dibandingkan Inline CSS dalam satu halaman?",
        options: ["Satu aturan bisa dipakai untuk banyak elemen sekaligus", "Style otomatis berlaku di seluruh halaman situs", "Tidak perlu lagi menulis selector dan properti", "Tidak membutuhkan tag HTML apa pun"],
        correctAnswer: 0,
        explanation: "Dengan selector, satu aturan di dalam <style> dapat mengatur banyak elemen, sehingga kode lebih rapi daripada mengulang style di tiap tag."
      },
      {
        question: "Pada starter code, apa efek dari h1 { color: blue; } di dalam tag <style>?",
        options: ["Hanya elemen <h1> pertama yang berwarna biru", "Semua elemen <h1> pada halaman itu berwarna biru", "Seluruh teks di halaman berubah menjadi biru", "Latar belakang elemen <h1> menjadi biru"],
        correctAnswer: 1,
        explanation: "Selector h1 menargetkan semua elemen <h1>. Properti color mengubah warna teks, bukan latar belakang."
      },
      {
        question: "Jika Internal CSS ditulis pada halaman A, apakah style itu berlaku di halaman B?",
        options: ["Ya, berlaku untuk semua file HTML dalam satu folder", "Ya, asalkan kedua halaman dibuka di browser yang sama", "Tidak, hanya berlaku pada file HTML tempat ia ditulis", "Tidak, kecuali halaman B memiliki judul yang sama"],
        correctAnswer: 2,
        explanation: "Internal CSS terikat pada satu file HTML. Agar style dipakai banyak halaman, gunakan Eksternal CSS."
      }
    ]
  },
  {
    id: 4,
    videoId: "zYTdfOERybo",
    title: "04. Eksternal CSS",
    desc: "Memisahkan file CSS ke dalam dokumen terpisah (.css) dan menghubungkannya menggunakan tag <link>.",
    summaryBlocks: [
      {
        heading: "Eksternal CSS",
        points: [
          "Cara terbaik dan paling profesional untuk merapikan kode.",
          "Menghubungkan file style.css ke dokumen HTML menggunakan tag <link rel='stylesheet' href='style.css'>"
        ]
      }
    ],
    starterCode: `<!DOCTYPE html>\n<html>\n<head>\n  <title>Eksternal CSS</title>\n  <link rel="stylesheet" href="style.css">\n</head>\n<body>\n  <h1>Teks dengan Eksternal CSS</h1>\n</body>\n</html>`,
    quiz: [
      {
        question: "Tag HTML apa yang digunakan untuk menghubungkan file Eksternal CSS?",
        options: ["<style>", "<css>", "<script>", "<link>"],
        correctAnswer: 3,
        explanation: "Tag <link> dengan rel=\"stylesheet\" menghubungkan HTML ke file CSS. Tag <style> dipakai untuk Internal CSS."
      },
      {
        question: "Apa ekstensi file yang digunakan untuk menyimpan Eksternal CSS?",
        options: [".css", ".html", ".js", ".style"],
        correctAnswer: 0,
        explanation: "File Eksternal CSS disimpan dengan ekstensi .css, misalnya style.css. Ekstensi .html untuk dokumen web dan .js untuk JavaScript."
      },
      {
        question: "Pada <link rel=\"stylesheet\" href=\"style.css\">, apa fungsi atribut href?",
        options: ["Menentukan warna dasar halaman web", "Menunjukkan lokasi dan nama file CSS yang dihubungkan", "Memberi nama pada elemen yang akan di-style", "Menentukan jenis huruf yang dipakai halaman"],
        correctAnswer: 1,
        explanation: "Atribut href berisi alamat file yang dituju, dalam hal ini style.css. Warna dan huruf diatur di dalam file CSS itu sendiri."
      },
      {
        question: "Di bagian mana tag <link> untuk Eksternal CSS biasanya diletakkan?",
        options: ["Di dalam tag <h1> judul", "Di antara teks paragraf", "Di dalam <head> dokumen HTML", "Setelah tag penutup </html>"],
        correctAnswer: 2,
        explanation: "Seperti pada starter code, tag <link> diletakkan di <head> agar browser memuat style sebelum menampilkan isi halaman."
      },
      {
        question: "Apa keuntungan utama Eksternal CSS pada situs dengan banyak halaman?",
        options: ["Setiap halaman otomatis mendapat tampilan yang berbeda", "Halaman tidak lagi membutuhkan tag <link> sama sekali", "Halaman bisa dimuat tanpa file apa pun", "Satu file style dapat dipakai bersama oleh banyak halaman"],
        correctAnswer: 3,
        explanation: "Banyak halaman cukup menghubungkan file CSS yang sama, sehingga tampilan seragam dan perubahan cukup dilakukan di satu tempat."
      }
    ]
  },
  {
    id: 5,
    videoId: "MiIo71YFvPg",
    title: "05. CSS Selector",
    desc: "Mempelajari struktur pemilih (selector), properti, dan nilai (value) untuk menargetkan elemen HTML.",
    summaryBlocks: [
      {
        heading: "Struktur CSS Selector",
        points: [
          "Selector menentukan elemen yang akan di-style (contoh: h1, p, .class, #id).",
          "Terdiri dari Properti dan Value di dalam kurung kurawal."
        ]
      }
    ],
    starterCode: `<!DOCTYPE html>\n<html>\n<head>\n  <style>\n    /* Selector H1 */\n    h1 { color: purple; }\n  </style>\n</head>\n<body>\n  <h1>Contoh Selector H1</h1>\n</body>\n</html>`,
    quiz: [
      {
        question: "Bagian manakah yang disebut sebagai 'properti' dalam kode color: red;?",
        options: ["color", "red", "titik dua", "titik koma"],
        correctAnswer: 0,
        explanation: "Properti adalah sifat yang diatur, yaitu color. Kata red adalah nilai (value) dari properti tersebut."
      },
      {
        question: "Pada aturan p { color: red; }, bagian p disebut apa?",
        options: ["Properti", "Selector", "Value", "Komentar"],
        correctAnswer: 1,
        explanation: "Selector menentukan elemen mana yang di-style. Di sini p menargetkan semua paragraf."
      },
      {
        question: "Tanda awalan apa yang dipakai untuk selector class, misalnya .judul?",
        options: ["Pagar (#)", "Bintang (*)", "Titik (.)", "Garis miring (/)"],
        correctAnswer: 2,
        explanation: "Selector class diawali titik, sedangkan selector id diawali tanda pagar (#)."
      },
      {
        question: "Selector #menu menargetkan elemen yang bagaimana?",
        options: ["Elemen dengan atribut class bernilai menu", "Hanya tag <menu> di dalam <body>", "Semua elemen di dalam paragraf", "Elemen dengan atribut id bernilai menu"],
        correctAnswer: 3,
        explanation: "Tanda pagar (#) menandakan selector id, jadi yang dipilih adalah elemen yang memiliki id=\"menu\"."
      },
      {
        question: "Apa fungsi kurung kurawal { } pada aturan CSS?",
        options: ["Membungkus pasangan properti dan value", "Menandai bagian komentar kode", "Menuliskan nama file CSS yang dipakai", "Menutup tag HTML yang sedang dibuka"],
        correctAnswer: 0,
        explanation: "Properti dan value ditulis di dalam kurung kurawal setelah selector, misalnya h1 { color: purple; }."
      }
    ]
  },
  {
    id: 6,
    videoId: "kwMwjH26pSk",
    title: "06. Aturan Cascade",
    desc: "Memahami bagaimana urutan prioritas dan spesifisitas aturan CSS diterapkan pada elemen.",
    summaryBlocks: [
      {
        heading: "Cascade & Spesifisitas",
        points: [
          "Cascade menentukan aturan mana yang akan dieksekusi jika terjadi konflik penulisan style.",
          "Aturan yang ditulis belakangan atau memiliki spesifisitas lebih tinggi akan diprioritaskan."
        ]
      }
    ],
    starterCode: `<!DOCTYPE html>\n<html>\n<head>\n  <style>\n    p { color: black; }\n    p { color: red; /* Ini yang akan menang karena ditulis belakangan */ }\n  </style>\n</head>\n<body>\n  <p>Teks ini berwarna merah.</p>\n</body>\n</html>`,
    quiz: [
      {
        question: "Jika ada dua aturan CSS dengan spesifisitas sama pada elemen yang sama, aturan manakah yang umumnya diprioritaskan dalam cascade?",
        options: ["Yang ditulis paling atas", "Yang ditulis paling bawah atau belakangan", "Yang tidak memiliki warna", "Yang berada di dalam tag body"],
        correctAnswer: 1,
        explanation: "Bila tingkat spesifisitasnya sama, aturan yang muncul belakangan menimpa aturan sebelumnya."
      },
      {
        question: "Pada starter code, ada p { color: black; } lalu p { color: red; }. Paragraf akan berwarna apa?",
        options: ["Hitam, karena aturan pertama dibaca lebih dulu", "Campuran hitam dan merah", "Merah, karena aturan yang belakangan menimpa", "Tidak berwarna karena aturannya bertentangan"],
        correctAnswer: 2,
        explanation: "Kedua aturan memiliki spesifisitas sama, sehingga aturan terakhir (merah) yang menang."
      },
      {
        question: "Apa yang dimaksud dengan spesifisitas dalam CSS?",
        options: ["Jumlah properti dalam satu aturan CSS", "Kecepatan browser memuat file CSS", "Urutan tag di dalam <body>", "Tingkat kekhususan selector yang menentukan prioritas saat konflik"],
        correctAnswer: 3,
        explanation: "Semakin khusus sebuah selector, semakin tinggi prioritasnya ketika terjadi konflik style."
      },
      {
        question: "Di antara selector tag, class, dan id, manakah yang spesifisitasnya paling tinggi?",
        options: ["Selector id, seperti #judul", "Selector tag, seperti p", "Selector class, seperti .teks", "Ketiganya sama kuat"],
        correctAnswer: 0,
        explanation: "Urutan kekuatannya adalah id lebih tinggi dari class, dan class lebih tinggi dari tag."
      },
      {
        question: "Kapan aturan cascade berperan?",
        options: ["Saat halaman memuat terlalu banyak gambar", "Saat ada beberapa aturan yang bertentangan pada elemen yang sama", "Saat file CSS belum dihubungkan ke HTML", "Saat pengguna menggulir halaman ke bawah"],
        correctAnswer: 1,
        explanation: "Cascade adalah mekanisme browser untuk memilih aturan mana yang dipakai ketika style saling berkonflik."
      }
    ]
  },
  {
    id: 7,
    videoId: "NqeO9fiRPVE",
    title: "07. Inheritance (Pewarisan)",
    desc: "Mempelajari sifat pewarisan properti CSS dari elemen induk (parent) ke elemen anak (child).",
    summaryBlocks: [
      {
        heading: "Inheritance",
        points: [
          "Beberapa properti CSS (seperti font dan color) secara otomatis diwarisi oleh elemen di dalamnya.",
          "Mempermudah pengaturan style global tanpa harus menulis ulang di setiap elemen anak."
        ]
      }
    ],
    starterCode: `<!DOCTYPE html>\n<html>\n<head>\n  <style>\n    body { color: darkblue; font-family: sans-serif; }\n  </style>\n</head>\n<body>\n  <div>\n    <p>Paragraf ini mewarisi warna dan font dari body.</p>\n  </div>\n</body>\n</html>`,
    quiz: [
      {
        question: "Apa arti Inheritance dalam konteks CSS?",
        options: ["Penghapusan elemen HTML", "Penggabungan dua file CSS", "Pewarisan properti dari elemen induk ke anak", "Pembuatan animasi web"],
        correctAnswer: 2,
        explanation: "Inheritance berarti elemen anak otomatis memakai beberapa properti dari elemen induknya."
      },
      {
        question: "Pada starter code, paragraf di dalam <div> akan berwarna apa?",
        options: ["Hitam, karena <div> menghalangi pewarisan", "Merah, karena itu warna bawaan paragraf", "Tanpa warna, sampai diberi style sendiri", "Biru tua (darkblue), diwarisi dari body"],
        correctAnswer: 3,
        explanation: "Properti color pada body diwariskan ke semua keturunannya, termasuk paragraf di dalam <div>."
      },
      {
        question: "Pasangan properti manakah yang umumnya diwarisi oleh elemen anak?",
        options: ["color dan font-family", "margin dan padding", "border dan width", "position dan display"],
        correctAnswer: 0,
        explanation: "Properti teks seperti color dan font-family biasanya diwarisi. Properti kotak seperti margin, padding, dan border tidak ikut diwariskan."
      },
      {
        question: "Apa keuntungan adanya inheritance?",
        options: ["Setiap elemen anak wajib ditulis ulang satu per satu", "Style global cukup ditulis sekali pada elemen induk", "Elemen induk otomatis mengikuti style milik anak", "Ukuran file CSS selalu menjadi lebih besar"],
        correctAnswer: 1,
        explanation: "Dengan inheritance, kita bisa mengatur font atau warna di body dan semua isi halaman ikut menyesuaikan."
      },
      {
        question: "Pada <div><p>Teks</p></div>, bagaimana hubungan <div> dan <p>?",
        options: ["<p> adalah induk dan <div> adalah anak", "Keduanya saudara yang sejajar", "<div> adalah induk dan <p> adalah anak", "Keduanya tidak memiliki hubungan"],
        correctAnswer: 2,
        explanation: "Elemen yang membungkus disebut induk (parent), dan elemen yang berada di dalamnya disebut anak (child)."
      }
    ]
  },
  {
    id: 8,
    videoId: "agM8Ayn8WZY",
    title: "08. Warna (Color)",
    desc: "Mengatur warna teks dan latar belakang menggunakan nama warna, HEX, RGB, atau HSL.",
    summaryBlocks: [
      {
        heading: "Format Warna CSS",
        points: [
          "Menggunakan keyword (red, blue), HEX (#ff0000), atau RGB (rgb(255,0,0)).",
          "Digunakan pada properti color atau background-color."
        ]
      }
    ],
    starterCode: `<!DOCTYPE html>\n<html>\n<head>\n  <style>\n    h1 { color: #ff5733; background-color: #f2f2f2; }\n  </style>\n</head>\n<body>\n  <h1>Contoh Pengaturan Warna</h1>\n</body>\n</html>`,
    quiz: [
      {
        question: "Properti mana yang digunakan untuk mengubah warna latar belakang elemen?",
        options: ["color", "text-color", "bg-color", "background-color"],
        correctAnswer: 3,
        explanation: "background-color mengatur warna latar. Properti color mengatur warna teks, sedangkan text-color dan bg-color tidak ada di CSS."
      },
      {
        question: "Format warna HEX selalu diawali dengan tanda apa?",
        options: ["Tanda pagar (#)", "Tanda titik (.)", "Tanda dolar ($)", "Tanda at (@)"],
        correctAnswer: 0,
        explanation: "Warna HEX ditulis dengan awalan #, contohnya #ff5733."
      },
      {
        question: "Warna apakah yang dihasilkan oleh rgb(255, 0, 0)?",
        options: ["Hijau murni", "Merah murni", "Biru murni", "Putih"],
        correctAnswer: 1,
        explanation: "Urutan nilai RGB adalah merah, hijau, biru. Nilai merah 255 dengan hijau dan biru 0 menghasilkan merah murni."
      },
      {
        question: "Properti apa yang dipakai untuk mengubah warna huruf teks?",
        options: ["font-color", "text-color", "color", "foreground"],
        correctAnswer: 2,
        explanation: "Warna huruf diatur oleh properti color. Nama font-color, text-color, dan foreground tidak dikenal di CSS."
      },
      {
        question: "Manakah penulisan aturan warna yang benar secara sintaks?",
        options: ["h1 { color = #ff5733; }", "h1 { color: ff5733 }", "h1 { #ff5733: color; }", "h1 { color: #ff5733; }"],
        correctAnswer: 3,
        explanation: "Aturan CSS memakai format properti titik dua nilai, dan warna HEX harus diawali #. Tanda sama dengan atau urutan terbalik akan membuat aturan tidak berfungsi."
      }
    ]
  },
  {
    id: 9,
    videoId: "yxGa1oHGsak",
    title: "09. Warna Alpha (RGBA / HSLA)",
    desc: "Mengatur tingkat transparansi warna menggunakan format RGBA atau HSLA.",
    summaryBlocks: [
      {
        heading: "Transparansi Warna Alpha",
        points: [
          "Huruf 'A' pada RGBA/HSLA singkatan dari Alpha (nilai 0.0 sampai 1.0).",
          "Digunakan untuk memberikan efek tembus pandang (transparan) pada warna elemen."
        ]
      }
    ],
    starterCode: `<!DOCTYPE html>\n<html>\n<head>\n  <style>\n    div { background-color: rgba(255, 0, 0, 0.5); padding: 20px; }\n  </style>\n</head>\n<body>\n  <div>Kotak merah transparan 50%</div>\n</body>\n</html>`,
    quiz: [
      {
        question: "Berapa rentang nilai untuk parameter alpha (transparansi) dalam RGBA?",
        options: ["0.0 sampai 1.0", "0 sampai 100", "1 sampai 10", "-1 sampai 1"],
        correctAnswer: 0,
        explanation: "Alpha bernilai 0.0 (transparan penuh) sampai 1.0 (solid penuh)."
      },
      {
        question: "Manakah warna yang paling transparan?",
        options: ["rgba(255, 0, 0, 0.9)", "rgba(255, 0, 0, 0.1)", "rgba(255, 0, 0, 1)", "rgba(255, 0, 0, 0.5)"],
        correctAnswer: 1,
        explanation: "Semakin kecil nilai alpha, semakin transparan warnanya. Nilai 0.1 hampir tembus pandang."
      },
      {
        question: "Apa arti nilai alpha 1 pada rgba(0, 0, 255, 1)?",
        options: ["Warna sepenuhnya transparan", "Warna transparan setengah", "Warna sepenuhnya solid, tidak transparan", "Warna diganti menjadi putih"],
        correctAnswer: 2,
        explanation: "Alpha 1 berarti opasitas penuh, jadi warna biru tampil pekat."
      },
      {
        question: "Pada starter code, background-color: rgba(255, 0, 0, 0.5) menghasilkan apa?",
        options: ["Latar merah pekat tanpa transparansi", "Latar hijau setengah transparan", "Latar merah dengan transparansi 5%", "Latar merah dengan transparansi 50%"],
        correctAnswer: 3,
        explanation: "Nilai 255, 0, 0 adalah merah, dan alpha 0.5 berarti setengah transparan, sehingga latar halaman terlihat samar."
      },
      {
        question: "HSLA adalah format warna yang bagaimana?",
        options: ["Format HSL yang ditambah parameter alpha untuk transparansi", "Format RGB tanpa pengaturan transparansi", "Format HEX khusus untuk warna teks", "Format warna khusus untuk huruf tebal"],
        correctAnswer: 0,
        explanation: "HSLA merupakan HSL ditambah alpha, sama seperti RGBA adalah RGB ditambah alpha."
      }
    ]
  },
  {
    id: 10,
    videoId: "-ppX6hEz0iE",
    title: "10. Text - Font Family, Size, Weight, Style & Decoration",
    desc: "Mengatur jenis huruf, ukuran, ketebalan, gaya miring, dan dekorasi garis pada teks.",
    summaryBlocks: [
      {
        heading: "Properti Teks",
        points: [
          "font-family: Mengubah jenis huruf.",
          "font-size & font-weight: Mengatur ukuran dan ketebalan teks.",
          "text-decoration: Menambah garis bawah atau coret pada teks."
        ]
      }
    ],
    starterCode: `<!DOCTYPE html>\n<html>\n<head>\n  <style>\n    p { font-family: Arial; font-size: 18px; font-weight: bold; text-decoration: underline; }\n  </style>\n</head>\n<body>\n  <p>Teks dengan berbagai pengondisian font.</p>\n</body>\n</html>`,
    quiz: [
      {
        question: "Properti apa yang digunakan untuk mengatur ketebalan teks?",
        options: ["font-size", "font-weight", "text-style", "font-thick"],
        correctAnswer: 1,
        explanation: "font-weight mengatur ketebalan huruf, misalnya bold. font-size mengatur ukuran, dan font-thick tidak ada."
      },
      {
        question: "Properti apa yang digunakan untuk mengubah jenis huruf?",
        options: ["font-type", "font-style", "font-family", "text-font"],
        correctAnswer: 2,
        explanation: "font-family memilih jenis huruf seperti Arial. font-style dipakai untuk gaya miring."
      },
      {
        question: "Apa efek dari font-style: italic;?",
        options: ["Teks menjadi tebal", "Teks diberi garis bawah", "Teks menjadi huruf kapital semua", "Teks menjadi miring"],
        correctAnswer: 3,
        explanation: "Nilai italic membuat teks tampil miring. Tebal diatur oleh font-weight dan garis oleh text-decoration."
      },
      {
        question: "Nilai text-decoration manakah yang memberi garis coret di tengah teks?",
        options: ["line-through", "underline", "overline", "strike-out"],
        correctAnswer: 0,
        explanation: "line-through membuat teks tercoret. Nilai underline memberi garis bawah, sedangkan overline memberi garis di atas teks."
      },
      {
        question: "Pada p { font-family: Arial; font-size: 18px; font-weight: bold; text-decoration: underline; }, teks paragraf tampil bagaimana?",
        options: ["Berhuruf Arial 18 piksel, miring, dan tercoret", "Berhuruf Arial 18 piksel, tebal, dan bergaris bawah", "Berhuruf 18 piksel, tipis, dan bergaris bawah", "Berhuruf Arial 18 persen, tebal, tanpa garis"],
        correctAnswer: 1,
        explanation: "Keempat properti dibaca satu per satu: jenis huruf Arial, ukuran 18px, ketebalan bold, dan garis bawah underline."
      }
    ]
  },
  {
    id: 11,
    videoId: "CpxP8iqEadU",
    title: "11. Text - Transform, Align, Color, Shadow & Hover",
    desc: "Mengatur kapitalisasi huruf, perataan teks, bayangan teks, dan interaksi state hover.",
    summaryBlocks: [
      {
        heading: "Transformasi & Efek Teks",
        points: [
          "text-transform: Mengatur huruf besar/kecil (uppercase, lowercase).",
          "text-align: Mengatur perataan teks (left, center, right, justify).",
          "text-shadow: Memberikan efek bayangan pada teks.",
          "Pseudo-class :hover: Mengubah gaya saat kursor diarahkan ke elemen."
        ]
      }
    ],
    starterCode: `<!DOCTYPE html>\n<html>\n<head>\n  <style>\n    h1 { text-align: center; text-transform: uppercase; }\n    a:hover { color: red; }\n  </style>\n</head>\n<body>\n  <h1>Judul Ditengah</h1>\n  <a href="#">Arahkan kursor ke sini</a>\n</body>\n</html>`,
    quiz: [
      {
        question: "Pseudo-class apa yang digunakan untuk merespons saat kursor mouse diarahkan ke atas elemen?",
        options: [":active", ":focus", ":hover", ":visited"],
        correctAnswer: 2,
        explanation: ":hover aktif ketika kursor berada di atas elemen. :active berlaku saat ditekan, dan :visited untuk tautan yang pernah dikunjungi."
      },
      {
        question: "Apa efek dari text-transform: uppercase;?",
        options: ["Semua huruf pada teks menjadi huruf kecil", "Teks menjadi rata tengah", "Hanya huruf pertama tiap kata yang besar", "Semua huruf pada teks menjadi huruf besar"],
        correctAnswer: 3,
        explanation: "uppercase mengubah semua huruf menjadi kapital. Huruf kecil memakai lowercase, dan perataan diatur oleh text-align."
      },
      {
        question: "Nilai text-align manakah yang meratakan teks di kiri dan kanan sekaligus sehingga tepinya rapi?",
        options: ["justify", "center", "stretch", "both"],
        correctAnswer: 0,
        explanation: "justify membuat tepi kiri dan kanan paragraf sejajar. center hanya menengahkan teks, sedangkan stretch dan both bukan nilai text-align."
      },
      {
        question: "Properti apa yang memberi efek bayangan pada teks?",
        options: ["font-shadow", "text-shadow", "text-glow", "box-shadow"],
        correctAnswer: 1,
        explanation: "text-shadow dipakai untuk bayangan teks. box-shadow memang ada, tetapi untuk bayangan pada kotak elemen."
      },
      {
        question: "Pada selector a:hover, bagian :hover disebut apa?",
        options: ["Properti", "Selector id", "Pseudo-class", "Atribut HTML"],
        correctAnswer: 2,
        explanation: "Tanda titik dua di depan kata kunci seperti :hover menandakan pseudo-class, yaitu state khusus dari sebuah elemen."
      }
    ]
  }
];