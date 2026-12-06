export const cssAdvancedLessons = [
  {
    id: 1,
    videoId: "zoCI0nFzlso",
    title: "01. Box - Height, Width, Overflow",
    desc: "Mempelajari pengaturan ukuran kotak elemen (tinggi dan lebar) serta cara mengatasi konten yang meluber (overflow).",
    summaryBlocks: [
      {
        heading: "Height, Width & Overflow",
        points: [
          "Width dan Height mengatur dimensi kotak elemen.",
          "Overflow digunakan untuk mengatur konten yang melebihi ukuran kotak (hidden, scroll, auto)."
        ]
      }
    ],
    starterCode: `<!DOCTYPE html>\n<html>\n<head>\n  <style>\n    .kotak {\n      width: 200px;\n      height: 100px;\n      background-color: lightblue;\n      overflow: auto;\n    }\n  </style>\n</head>\n<body>\n  <div class=\"kotak\">\n    Teks ini sangat panjang untuk menguji fungsi overflow di dalam kotak yang ukurannya dibatasi.\n  </div>\n</body>\n</html>`,
    quiz: [
      {
        question: "Properti CSS apa yang digunakan untuk menangani teks yang meluber keluar dari kotaknya?",
        options: ["overflow", "resize", "clip", "extending"],
        correctAnswer: 0,
        explanation: "Properti overflow mengatur apa yang terjadi pada konten yang melebihi ukuran kotak, misalnya hidden, scroll, atau auto. Properti lainnya bukan cara standar untuk menangani konten yang meluber."
      },
      {
        question: "Nilai overflow manakah yang memotong bagian konten yang melebihi kotak tanpa menampilkan scrollbar?",
        options: ["scroll", "auto", "wrap", "hidden"],
        correctAnswer: 3,
        explanation: "overflow: hidden menyembunyikan bagian konten yang keluar dari kotak. Nilai scroll dan auto justru menyediakan scrollbar agar konten bisa digulir."
      },
      {
        question: "Pada kode .kotak { width: 200px; height: 100px; }, ukuran kotak yang dihasilkan adalah...",
        options: ["lebar 100 piksel dan tinggi 200 piksel", "lebar dan tinggi sama-sama 200 piksel", "lebar 200 piksel dan tinggi 100 piksel", "lebar 200 persen dan tinggi 100 persen"],
        correctAnswer: 2,
        explanation: "width mengatur lebar dan height mengatur tinggi kotak, dan satuan px berarti piksel. Jadi kotak berukuran 200 x 100 piksel."
      },
      {
        question: "Teks di dalam kotak berukuran tetap sangat panjang, tetapi pembaca harus tetap bisa membaca seluruhnya dengan menggulir. Pengaturan yang paling tepat adalah...",
        options: ["overflow: hidden;", "overflow: auto;", "width: 0;", "height: auto;"],
        correctAnswer: 1,
        explanation: "overflow: auto memunculkan scrollbar ketika konten melebihi kotak, sehingga semua teks tetap bisa dibaca. overflow: hidden akan memotong teks, sedangkan dua pilihan lain tidak mengatur konten yang meluber."
      },
      {
        question: "Pasangan properti CSS yang dipakai untuk mengatur dimensi sebuah kotak elemen adalah...",
        options: ["margin dan padding", "width dan height", "border dan outline", "top dan bottom"],
        correctAnswer: 1,
        explanation: "width menentukan lebar dan height menentukan tinggi kotak. Margin, padding, dan border mengatur jarak serta garis tepi, bukan ukuran dasar kotak."
      }
    ]
  },
  {
    id: 2,
    videoId: "863FJqp4FAw",
    title: "02. Pengenalan Box Model",
    desc: "Memahami konsep dasar Box Model di CSS yang terdiri dari content, padding, border, dan margin.",
    summaryBlocks: [
      {
        heading: "Konsep Box Model",
        points: [
          "Setiap elemen HTML dianggap sebagai sebuah kotak.",
          "Susunan dari dalam ke luar: Content -> Padding -> Border -> Margin."
        ]
      }
    ],
    starterCode: `<!DOCTYPE html>\n<html>\n<head>\n  <style>\n    div {\n      width: 200px;\n      background-color: coral;\n      padding: 20px;\n      border: 5px solid black;\n      margin: 15px;\n    }\n  </style>\n</head>\n<body>\n  <div>Kotak Box Model</div>\n</body>\n</html>`,
    quiz: [
      {
        question: "Urutan lapisan Box Model dari yang paling dalam ke paling luar adalah?",
        options: ["Content - Padding - Border - Margin", "Margin - Border - Padding - Content", "Border - Margin - Content - Padding", "Padding - Content - Margin - Border"],
        correctAnswer: 0,
        explanation: "Dari dalam ke luar, urutannya adalah Content, Padding, Border, lalu Margin. Urutan lain membalik atau mengacak lapisan tersebut."
      },
      {
        question: "Lapisan Box Model yang berada tepat di antara content dan border disebut...",
        options: ["margin", "outline", "spacing", "padding"],
        correctAnswer: 3,
        explanation: "Padding adalah ruang di dalam elemen antara konten dan garis border. Margin berada di luar border."
      },
      {
        question: "Dalam konsep Box Model, setiap elemen HTML dianggap sebagai...",
        options: ["sebuah garis lurus tunggal", "sebuah titik pada layar", "sebuah kotak persegi panjang", "sebuah lingkaran penuh"],
        correctAnswer: 2,
        explanation: "Browser memperlakukan setiap elemen sebagai kotak yang tersusun dari content, padding, border, dan margin. Karena itu konsep ini dinamai Box Model."
      },
      {
        question: "Pada kode div { padding: 20px; border: 5px solid black; margin: 15px; }, jarak 15px dari elemen lain di sekitarnya dihasilkan oleh...",
        options: ["padding", "border", "margin", "width"],
        correctAnswer: 2,
        explanation: "Margin mengatur jarak di luar elemen terhadap elemen lain. Padding mengatur ruang di dalam elemen, dan border adalah garis tepinya."
      },
      {
        question: "Dari padding dan margin, lapisan mana yang area-nya ikut terisi warna latar (background-color) elemen?",
        options: ["margin", "padding", "keduanya tidak pernah", "hanya ruang di luar border"],
        correctAnswer: 1,
        explanation: "Warna latar elemen mengisi area konten dan padding, sedangkan margin selalu transparan di luar elemen. Karena itu kotak berpadding besar tampak lebih luas berwarna."
      }
    ]
  },
  {
    id: 3,
    videoId: "vQdr67NiDBQ",
    title: "03. Border",
    desc: "Mengatur garis tepi (border) pada elemen HTML, mulai dari ketebalan, jenis garis, hingga warnanya.",
    summaryBlocks: [
      {
        heading: "Border CSS",
        points: [
          "Properti umum: border: [width] [style] [color].",
          "Contoh style: solid, dashed, dotted, double."
        ]
      }
    ],
    starterCode: `<!DOCTYPE html>\n<html>\n<head>\n  <style>\n    .box-border {\n      border: 3px dashed red;\n      padding: 10px;\n    }\n  </style>\n</head>\n<body>\n  <div class=\"box-border\">Elemen dengan Border Dashed</div>\n</body>\n</html>`,
    quiz: [
      {
        question: "Nilai style border yang menghasilkan garis putus-putus berupa strip pendek adalah?",
        options: ["dashed", "solid", "dotted", "line"],
        correctAnswer: 0,
        explanation: "dashed menampilkan garis putus-putus berbentuk strip. solid berupa garis utuh, dotted berupa titik-titik, dan line bukan nilai style yang valid."
      },
      {
        question: "Pada deklarasi border: 3px dashed red;, bagian manakah yang menentukan warna garis?",
        options: ["3px", "dashed", "border", "red"],
        correctAnswer: 3,
        explanation: "Format border adalah [width] [style] [color], jadi red adalah warnanya. 3px adalah ketebalan dan dashed adalah jenis garisnya."
      },
      {
        question: "Nilai style border yang menghasilkan garis berupa titik-titik adalah...",
        options: ["dashed", "double", "solid", "dotted"],
        correctAnswer: 3,
        explanation: "dotted menggambar border sebagai deretan titik. dashed berupa strip, double berupa dua garis, dan solid berupa garis penuh."
      },
      {
        question: "Nilai style border yang menampilkan dua garis sejajar adalah...",
        options: ["solid", "dashed", "double", "dotted"],
        correctAnswer: 2,
        explanation: "double menghasilkan border berupa dua garis sejajar. Nilai lainnya menghasilkan garis tunggal, penuh atau putus-putus."
      },
      {
        question: "Pada starter code, properti apa yang ditambahkan agar teks tidak menempel pada garis border?",
        options: ["border: 10px;", "padding: 10px;", "margin: 10px;", "width: 10px;"],
        correctAnswer: 1,
        explanation: "Padding memberi ruang antara konten dan border sehingga teks tidak mepet. Margin hanya menambah jarak di luar border."
      }
    ]
  },
  {
    id: 4,
    videoId: "h2R28wkY6sA",
    title: "04. Padding",
    desc: "Mengatur jarak ruang di dalam elemen (antara konten dan garis border).",
    summaryBlocks: [
      {
        heading: "Padding",
        points: [
          "Menambah ruang kosong di dalam batas border elemen.",
          "Bisa diatur per sisi (top, right, bottom, left) atau sekaligus."
        ]
      }
    ],
    starterCode: `<!DOCTYPE html>\n<html>\n<head>\n  <style>\n    div {\n      background-color: yellow;\n      padding: 30px;\n    }\n  </style>\n</head>\n<body>\n  <div>Kotak dengan Padding Besar</div>\n</body>\n</html>`,
    quiz: [
      {
        question: "Di mana posisi jarak yang dihasilkan oleh properti padding?",
        options: ["Di dalam border (antara konten dan border)", "Di luar border", "Di antara dua elemen berbeda", "Di atas halaman web"],
        correctAnswer: 0,
        explanation: "Padding adalah ruang kosong di dalam batas border, memisahkan konten dari garis tepi. Jarak antar elemen dihasilkan oleh margin."
      },
      {
        question: "Pada kode padding: 30px; di starter code, ruang 30px diterapkan pada...",
        options: ["keempat sisi (atas, kanan, bawah, kiri)", "hanya sisi atas", "hanya sisi kiri dan kanan", "hanya sisi bawah"],
        correctAnswer: 0,
        explanation: "Padding dengan satu nilai berlaku untuk semua sisi sekaligus. Untuk satu sisi saja digunakan padding-top, padding-right, padding-bottom, atau padding-left."
      },
      {
        question: "Properti yang hanya menambah ruang di bagian atas dalam kotak adalah...",
        options: ["margin-top", "border-top", "top-padding", "padding-top"],
        correctAnswer: 3,
        explanation: "padding-top mengatur ruang di dalam kotak pada sisi atas. margin-top mengatur jarak di luar kotak, sedangkan top-padding bukan properti CSS."
      },
      {
        question: "Kode padding-bottom: 12px; akan menghasilkan...",
        options: ["jarak 12px antara kotak dan elemen di bawahnya", "garis tepi bawah setebal 12px", "ruang 12px antara konten dan border bawah", "tinggi kotak tepat 12px"],
        correctAnswer: 2,
        explanation: "padding-bottom menambah ruang di dalam kotak pada sisi bawah, antara konten dan border. Jarak ke elemen lain adalah tugas margin."
      },
      {
        question: "Teks di dalam kotak berlatar kuning terlihat menempel pada tepi kotak. Cara termudah memperbaikinya adalah...",
        options: ["menambah nilai margin", "menambah nilai padding", "menghapus warna latar", "mengubah display menjadi none"],
        correctAnswer: 1,
        explanation: "Teks yang mepet ke tepi berarti ruang di dalam kotak kurang, sehingga padding perlu ditambah. Margin hanya menggeser kotak dari elemen lain."
      }
    ]
  },
  {
    id: 5,
    videoId: "wr3leWJ65yM",
    title: "05. Margin",
    desc: "Mengatur jarak ruang di luar elemen (jarak antar elemen satu dengan elemen lainnya).",
    summaryBlocks: [
      {
        heading: "Margin",
        points: [
          "Mengatur jarak terluar dari sebuah elemen terhadap elemen lain.",
          "Dapat menggunakan nilai 'auto' untuk membuat elemen berada di tengah secara horizontal."
        ]
      }
    ],
    starterCode: `<!DOCTYPE html>\n<html>\n<head>\n  <style>\n    .kotak1 { background-color: pink; margin-bottom: 20px; }\n    .kotak2 { background-color: lightgreen; }\n  </style>\n</head>\n<body>\n  <div class=\"kotak1\">Kotak Pertama</div>\n  <div class=\"kotak2\">Kotak Kedua (berjarak karena margin)</div>\n</body>\n</html>`,
    quiz: [
      {
        question: "Nilai apa yang sering digunakan pada margin kiri dan kanan untuk menengahkan elemen secara horizontal?",
        options: ["center", "auto", "middle", "0"],
        correctAnswer: 1,
        explanation: "Nilai auto membuat browser membagi sisa ruang secara sama di kiri dan kanan sehingga elemen berada di tengah. center dan middle bukan nilai margin yang valid, dan 0 tidak menengahkan."
      },
      {
        question: "Properti margin mengatur jarak...",
        options: ["di luar elemen terhadap elemen lain", "di dalam elemen antara konten dan border", "antara huruf dalam sebuah teks", "pada garis tepi saja"],
        correctAnswer: 0,
        explanation: "Margin adalah ruang di luar elemen yang memisahkan satu elemen dari elemen lainnya. Ruang di dalam elemen diatur oleh padding."
      },
      {
        question: "Pada starter code, .kotak1 memiliki margin-bottom: 20px;. Efek yang terlihat adalah...",
        options: ["kotak pertama menjadi setinggi 20px", "teks dalam kotak pertama bergeser 20px", "kotak kedua berada di atas kotak pertama", "kotak kedua berjarak 20px di bawah kotak pertama"],
        correctAnswer: 3,
        explanation: "margin-bottom menambah jarak di luar sisi bawah kotak pertama sehingga kotak kedua terdorong turun 20px. Ukuran kotak dan posisi teks di dalamnya tidak berubah."
      },
      {
        question: "Kode .kotak { width: 300px; margin: 0 auto; } membuat kotak...",
        options: ["menempel di sisi kiri halaman", "menempel di sisi kanan halaman", "berada di tengah secara horizontal", "berada di tengah secara vertikal"],
        correctAnswer: 2,
        explanation: "Margin kiri dan kanan bernilai auto sehingga kotak berlebar tetap terletak di tengah secara horizontal. Nilai 0 hanya berlaku untuk sisi atas dan bawah."
      },
      {
        question: "Dua paragraf terlalu rapat dan Anda ingin melonggarkan jarak antar keduanya. Properti yang tepat adalah...",
        options: ["padding", "border-style", "margin", "overflow"],
        correctAnswer: 2,
        explanation: "Jarak antar elemen adalah tugas margin. Padding hanya menambah ruang di dalam masing-masing paragraf."
      }
    ]
  },
  {
    id: 6,
    videoId: "RMmaI5HP7ok",
    title: "06. Display",
    desc: "Mengatur perilaku tampil elemen di halaman web, seperti block, inline, inline-block, dan none.",
    summaryBlocks: [
      {
        heading: "Display Property",
        points: [
          "block: Mengambil satu baris penuh.",
          "inline: Berjajar ke samping sesuai ukuran konten.",
          "none: Menyembunyikan elemen dari layar."
        ]
      }
    ],
    starterCode: `<!DOCTYPE html>\n<html>\n<head>\n  <style>\n    span {\n      display: block;\n      background-color: orange;\n      margin-bottom: 5px;\n    }\n  </style>\n</head>\n<body>\n  <span>Elemen span yang diubah jadi block</span>\n  <span>Baris baru karena display block</span>\n</body>\n</html>`,
    quiz: [
      {
        question: "Nilai properti display apa yang digunakan untuk menyembunyikan elemen?",
        options: ["hidden", "none", "invisible", "off"],
        correctAnswer: 1,
        explanation: "display: none; menghilangkan elemen dari tampilan. hidden, invisible, dan off bukan nilai display yang valid."
      },
      {
        question: "Elemen dengan display: block; akan...",
        options: ["mengambil satu baris penuh", "berjajar ke samping sesuai ukuran konten", "disembunyikan dari layar", "selalu berada di tengah halaman"],
        correctAnswer: 0,
        explanation: "Elemen block menempati seluruh lebar baris sehingga elemen berikutnya turun ke baris baru. Perilaku berjajar ke samping adalah ciri elemen inline."
      },
      {
        question: "Elemen dengan display: inline; akan...",
        options: ["menempati satu baris penuh sendirian", "hilang dari halaman", "membentuk kolom grid otomatis", "berjajar ke samping sesuai ukuran kontennya"],
        correctAnswer: 3,
        explanation: "Elemen inline hanya selebar kontennya sehingga bisa berdampingan dalam satu baris. Satu baris penuh adalah ciri elemen block."
      },
      {
        question: "Pada starter code, elemen span diberi display: block;. Akibatnya, kedua span itu tampil...",
        options: ["sebaris berdampingan", "tidak tampil sama sekali", "menumpuk di satu posisi", "pada baris yang terpisah"],
        correctAnswer: 3,
        explanation: "Secara bawaan span bersifat inline dan berjajar, tetapi display: block membuat setiap span mengambil satu baris penuh. Jadi keduanya tampil di baris berbeda."
      },
      {
        question: "Nilai display yang membuat elemen berjajar seperti inline tetapi tetap bisa diatur lebar dan tingginya adalah...",
        options: ["block-inline", "flex-none", "inline-block", "inline-hidden"],
        correctAnswer: 2,
        explanation: "inline-block menggabungkan sifat inline (berjajar) dan block (bisa diberi ukuran). Nama lainnya bukan nilai display yang valid."
      }
    ]
  },
  {
    id: 7,
    videoId: "aanpEgDI-6g",
    title: "07. List Style",
    desc: "Mengatur tampilan daftar (list) seperti mengubah bullet point, nomor urut, atau menghilangkannya.",
    summaryBlocks: [
      {
        heading: "List Styling",
        points: [
          "list-style-type: Mengubah bentuk marker (disc, circle, square, none).",
          "Sering digunakan untuk membuat navigasi menu (navbar)."
        ]
      }
    ],
    starterCode: `<!DOCTYPE html>\n<html>\n<head>\n  <style>\n    ul {\n      list-style-type: square;\n    }\n  </style>\n</head>\n<body>\n  <ul>\n    <li>Item Pertama</li>\n    <li>Item Kedua</li>\n  </ul>\n</body>\n</html>`,
    quiz: [
      {
        question: "Properti untuk menghilangkan titik/bullet pada un-ordered list adalah?",
        options: ["bullet: hidden;", "list-style: none;", "text-decoration: none;", "list-type: clear;"],
        correctAnswer: 1,
        explanation: "list-style: none; menghapus marker pada daftar. text-decoration mengatur garis pada teks, sedangkan bullet dan list-type bukan properti CSS yang valid."
      },
      {
        question: "Kode list-style-type: square; akan menampilkan marker berbentuk...",
        options: ["kotak kecil", "lingkaran penuh", "angka urut", "garis bawah"],
        correctAnswer: 0,
        explanation: "Nilai square membuat marker setiap item berupa kotak kecil. Lingkaran penuh adalah disc, dan angka urut berasal dari list bernomor."
      },
      {
        question: "Nilai list-style-type yang menghasilkan marker lingkaran penuh (bawaan pada ul) adalah...",
        options: ["disc", "circle", "square", "none"],
        correctAnswer: 0,
        explanation: "disc adalah titik bulat penuh, bawaan daftar ul. circle berupa lingkaran kosong, square berupa kotak, dan none tanpa marker."
      },
      {
        question: "Pada starter code, ul diberi list-style-type: square;. Item daftar yang tampil adalah...",
        options: ["Item Pertama dan Item Kedua tanpa marker", "Item Pertama dan Item Kedua dengan nomor urut", "hanya Item Pertama dengan marker lingkaran", "Item Pertama dan Item Kedua dengan marker kotak"],
        correctAnswer: 3,
        explanation: "Properti itu hanya mengganti bentuk marker menjadi kotak, bukan menghapus atau mengubah isi item. Kedua item tetap tampil."
      },
      {
        question: "Mengapa list-style: none; sering dipakai saat membuat menu navigasi dari daftar?",
        options: ["agar menu otomatis berwarna biru", "agar item menu hilang dari layar", "agar menu tampil rapi tanpa bullet di depan tiap item", "agar menu menjadi tabel"],
        correctAnswer: 2,
        explanation: "Menu navbar biasanya dibuat dari ul dan li, dan bullet tidak diperlukan sehingga dihilangkan dengan list-style: none. Item menu tetap terlihat."
      }
    ]
  },
  {
    id: 8,
    videoId: "Ds4Aru39rak",
    title: "08. Table Style",
    desc: "Mempercantik tabel HTML menggunakan CSS (border-collapse, padding sel, warna baris selang-seling).",
    summaryBlocks: [
      {
        heading: "Styling Tabel",
        points: [
          "border-collapse: collapse; digunakan untuk menggabungkan garis border tabel ganda.",
          "Memberikan warna latar belakang pada <th> dan padding pada <td>."
        ]
      }
    ],
    starterCode: `<!DOCTYPE html>\n<html>\n<head>\n  <style>\n    table, th, td {\n      border: 1px solid black;\n      border-collapse: collapse;\n      padding: 8px;\n    }\n  </style>\n</head>\n<body>\n  <table>\n    <tr><th>Nama</th><th>Kelas</th></tr>\n    <tr><td>Budi</td><td>X RPL</td></tr>\n  </table>\n</body>\n</html>`,
    quiz: [
      {
        question: "Properti CSS apa yang digunakan untuk menyatukan garis border tabel yang terpisah?",
        options: ["border-spacing", "border-collapse", "table-layout", "border-join"],
        correctAnswer: 1,
        explanation: "border-collapse: collapse; menggabungkan border sel yang berdekatan menjadi satu garis. border-spacing justru mengatur jarak antar sel."
      },
      {
        question: "Jika sebuah tabel diberi border pada table, th, dan td tetapi tanpa border-collapse, hasilnya adalah...",
        options: ["garis tepi hilang seluruhnya", "garis tepi tampak ganda dan terpisah", "tabel berubah menjadi daftar", "semua sel bergabung menjadi satu"],
        correctAnswer: 1,
        explanation: "Tanpa collapse, setiap sel memiliki border sendiri sehingga garis tampak ganda. Dengan border-collapse: collapse; garis menyatu menjadi satu."
      },
      {
        question: "Properti padding pada td di dalam tabel berguna untuk...",
        options: ["memberi ruang antara isi sel dan garis sel", "menggabungkan dua sel menjadi satu", "menyembunyikan baris tabel", "mengubah td menjadi th"],
        correctAnswer: 0,
        explanation: "Padding menambah ruang di dalam sel sehingga isi tidak menempel pada border. Penggabungan sel dilakukan lewat atribut HTML, bukan padding."
      },
      {
        question: "Properti untuk memberi warna latar belakang pada sel judul (th) adalah...",
        options: ["text-color", "font-fill", "border-color", "background-color"],
        correctAnswer: 3,
        explanation: "background-color mengubah warna latar elemen, termasuk th. border-color hanya mengubah garis tepi, dan dua lainnya bukan properti CSS."
      },
      {
        question: "Pada tabel di starter code, elemen yang menjadi sel judul kolom (Nama dan Kelas) adalah...",
        options: ["td", "tr", "th", "table"],
        correctAnswer: 2,
        explanation: "th adalah table header, yaitu sel judul kolom. td adalah sel data biasa, dan tr adalah satu baris tabel."
      }
    ]
  },
  {
    id: 9,
    videoId: "fVQIrrSXWIU",
    title: "09. Form Style",
    desc: "Mendesain formulir input agar tampak rapi, modern, dan menarik bagi pengguna.",
    summaryBlocks: [
      {
        heading: "Styling Form",
        points: [
          "Mengatur lebar input (width: 100%), padding, dan border-radius.",
          "Memanfaatkan pseudo-class :focus untuk memberikan efek interaktif saat input diklik."
        ]
      }
    ],
    starterCode: `<!DOCTYPE html>\n<html>\n<head>\n  <style>\n    input[type=text] {\n      width: 100%;\n      padding: 10px;\n      border: 1px solid #ccc;\n      border-radius: 4px;\n    }\n  </style>\n</head>\n<body>\n  <form>\n    <input type=\"text\" placeholder=\"Ketik sesuatu...\">\n  </form>\n</body>\n</html>`,
    quiz: [
      {
        question: "Pseudo-class apa yang aktif ketika kotak input formulir sedang diklik/di-input oleh pengguna?",
        options: [":active", ":hover", ":focus", ":select"],
        correctAnswer: 2,
        explanation: ":focus aktif saat elemen input sedang dipilih untuk diketik. :hover berlaku saat kursor berada di atas elemen, dan :select bukan pseudo-class."
      },
      {
        question: "Pada starter code, width: 100%; pada input membuat kolom...",
        options: ["setinggi layar penuh", "selebar elemen induknya", "selebar 100 piksel", "tidak terlihat"],
        correctAnswer: 1,
        explanation: "Lebar 100% berarti kolom mengikuti lebar kontainer induknya. Untuk 100 piksel harus ditulis 100px."
      },
      {
        question: "Properti yang membuat sudut kolom input tampak membulat adalah...",
        options: ["border-radius", "border-corner", "padding-round", "outline-style"],
        correctAnswer: 0,
        explanation: "border-radius mengatur kelengkungan sudut border. Dua pilihan lainnya bukan properti CSS yang valid dan outline-style hanya mengatur jenis garis."
      },
      {
        question: "Penambahan padding: 10px; pada input berfungsi untuk...",
        options: ["menambah jarak antar kolom input", "membuat kolom menjadi tidak aktif", "menghilangkan border kolom", "memberi ruang di dalam kolom agar teks tidak mepet"],
        correctAnswer: 3,
        explanation: "Padding menambah ruang antara teks dan tepi kolom sehingga tampil lebih nyaman. Jarak antar kolom adalah tugas margin."
      },
      {
        question: "Selektor input[type=text] pada starter code memilih...",
        options: ["semua elemen pada halaman", "hanya input bertipe checkbox", "hanya elemen berkelas text", "semua input yang bertipe text"],
        correctAnswer: 3,
        explanation: "Selektor atribut [type=text] memilih elemen input yang atribut type-nya bernilai text. Elemen lain dan input bertipe lain tidak terkena."
      }
    ]
  },
  {
    id: 10,
    videoId: "BNl5K0aPFu8",
    title: "10. Grid Layout",
    desc: "Mempelajari sistem tata letak dua dimensi menggunakan CSS Grid (grid-template-columns, gap, dll).",
    summaryBlocks: [
      {
        heading: "CSS Grid Layout",
        points: [
          "display: grid; mengaktifkan sistem grid pada kontainer.",
          "grid-template-columns: Mengatur jumlah dan ukuran kolom (contoh: repeat(3, 1fr))."
        ]
      }
    ],
    starterCode: `<!DOCTYPE html>\n<html>\n<head>\n  <style>\n    .grid-container {\n      display: grid;\n      grid-template-columns: repeat(2, 1fr);\n      gap: 10px;\n    }\n    .grid-item {\n      background-color: #6366f1;\n      color: white;\n      padding: 20px;\n      text-align: center;\n    }\n  </style>\n</head>\n<body>\n  <div class=\"grid-container\">\n    <div class=\"grid-item\">1</div>\n    <div class=\"grid-item\">2</div>\n  </div>\n</body>\n</html>`,
    quiz: [
      {
        question: "Nilai properti display apa yang digunakan untuk mengaktifkan fitur CSS Grid?",
        options: ["display: flex;", "display: box;", "display: grid;", "display: layout;"],
        correctAnswer: 2,
        explanation: "display: grid; mengubah kontainer menjadi grid. display: flex; mengaktifkan Flexbox, sedangkan box dan layout bukan nilai yang valid."
      },
      {
        question: "Kode grid-template-columns: repeat(3, 1fr); menghasilkan...",
        options: ["tiga baris dengan tinggi sama", "tiga kolom dengan lebar sama", "satu kolom selebar 3 piksel", "tiga kolom bertumpuk"],
        correctAnswer: 1,
        explanation: "repeat(3, 1fr) mengulang satu kolom berlebar 1fr sebanyak tiga kali, sehingga tercipta tiga kolom sama lebar."
      },
      {
        question: "Properti gap pada grid berfungsi untuk mengatur...",
        options: ["jarak antar baris dan kolom", "jumlah kolom", "warna garis grid", "ukuran font item"],
        correctAnswer: 0,
        explanation: "gap menambah celah antar sel grid, baik antar baris maupun antar kolom. Jumlah kolom diatur oleh grid-template-columns."
      },
      {
        question: "CSS Grid disebut sistem tata letak dua dimensi karena mengatur...",
        options: ["baris dan kolom sekaligus", "hanya satu baris saja", "warna dan ukuran font", "tinggi dan lebar gambar saja"],
        correctAnswer: 0,
        explanation: "Grid mengatur susunan item pada baris dan kolom sekaligus, itulah makna dua dimensi."
      },
      {
        question: "Pada starter code, display: grid; diberikan pada elemen...",
        options: ["setiap item (.grid-item)", "tag body saja", "tag html saja", "kontainer (.grid-container)"],
        correctAnswer: 3,
        explanation: "Grid diaktifkan pada elemen kontainer, dan anak-anaknya otomatis menjadi item grid. Item tidak perlu diberi display: grid."
      }
    ]
  }
];