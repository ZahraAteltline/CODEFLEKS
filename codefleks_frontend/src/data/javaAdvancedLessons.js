export const javaAdvancedLessons = [
  {
    id: 1,
    title: "01. Array",
    desc: "Mengenal struktur data array, indeks elemen, dan cara membuat serta mengakses isi array.",
    videoId: "yYMp3t9v2F4",
    starterCode: `<!DOCTYPE html>
<html>
<body>
  <script>
    const bahasa = ["HTML", "CSS", "JavaScript"];
    console.log("Elemen pertama:", bahasa[0]);
    console.log("Jumlah item:", bahasa.length);
  </script>
</body>
</html>`,
    summaryBlocks: [
      {
        heading: "Konsep Dasar Array",
        points: [
          "Array menyimpan kumpulan nilai dalam satu variabel dengan urutan tertentu.",
          "Indeks array di JavaScript dimulai dari 0.",
        ],
      },
      {
        heading: "Akses & Perubahan Elemen",
        points: [
          "Gunakan kurung siku seperti arr[0] untuk mengambil atau mengubah elemen tertentu.",
          "Properti .length mengembalikan jumlah total elemen di dalam array.",
        ],
      },
    ],
    quiz: [
      {
        question: "Dimulai dari angka berapakah indeks elemen pertama pada array di JavaScript?",
        options: ["1", "0", "-1", "Tergantung panjang array"],
        correctAnswer: 1,
        explanation: "Array di JavaScript memakai indeks berbasis nol, jadi elemen pertama ada di indeks 0. Angka lain bukan titik awal indeks array.",
      },
      {
        question: "Jika const buah = [\"Apel\", \"Jeruk\", \"Mangga\"], apa hasil dari buah[2]?",
        options: ["\"Jeruk\"", "\"Apel\"", "undefined", "\"Mangga\""],
        correctAnswer: 3,
        explanation: "Karena indeks dimulai dari 0, buah[0] adalah Apel, buah[1] Jeruk, dan buah[2] Mangga.",
      },
      {
        question: "Properti apa yang digunakan untuk mengetahui banyaknya elemen dalam sebuah array?",
        options: [".length", ".size", ".count", ".items"],
        correctAnswer: 0,
        explanation: "Array memiliki properti .length yang berisi jumlah elemennya. Nama seperti .size atau .count tidak ada pada array JavaScript.",
      },
      {
        question: "Apa output dari const k = [\"x\", \"y\", \"z\"]; k[1] = \"w\"; console.log(k.join(\"\"));",
        options: ["\"xyz\"", "\"wyz\"", "\"xwz\"", "\"xww\""],
        correctAnswer: 2,
        explanation: "Isi elemen array boleh diubah lewat indeks meskipun dideklarasikan dengan const. Elemen indeks 1 berganti menjadi w sehingga hasilnya xwz.",
      },
      {
        question: "Bagaimana cara mengambil elemen terakhir dari array nilai tanpa mengetahui panjangnya?",
        options: ["nilai[nilai.length]", "nilai[length - 1]", "nilai[-0]", "nilai[nilai.length - 1]"],
        correctAnswer: 3,
        explanation: "Indeks terakhir selalu length - 1. nilai[nilai.length] berada di luar batas sehingga menghasilkan undefined.",
      },
    ],
  },
  {
    id: 2,
    title: "02. Array - join splice slice",
    desc: "Menggabungkan elemen array menjadi string dengan join, serta memotong dan menyisipkan dengan splice dan slice.",
    videoId: "OEQt4qkTmds",
    starterCode: `<!DOCTYPE html>
<html>
<body>
  <script>
    const hari = ["Senin", "Selasa", "Rabu", "Kamis"];
    console.log("Join:", hari.join(" - "));
    console.log("Slice:", hari.slice(1, 3));
    hari.splice(2, 1, "Jumat");
    console.log("Setelah splice:", hari);
  </script>
</body>
</html>`,
    summaryBlocks: [
      {
        heading: "join(), slice(), dan splice()",
        points: [
          "join(pemisah) menggabungkan seluruh elemen array menjadi satu string.",
          "slice(awal, akhir) mengambil salinan sebagian array tanpa mengubah array asli.",
          "splice(mulai, jumlahHapus, itemBaru) mengubah isi array asli secara langsung.",
        ],
      },
    ],
    quiz: [
      {
        question: "Method mana yang mengubah isi array asli secara langsung?",
        options: ["slice()", "join()", "splice()", "includes()"],
        correctAnswer: 2,
        explanation: "splice() menghapus atau menyisipkan elemen pada array aslinya. slice() hanya membuat salinan, join() membuat string, dan includes() hanya mengecek.",
      },
      {
        question: "Apa hasil dari [\"A\", \"B\", \"C\"].join(\"-\")?",
        options: ["\"A-B-C\"", "[\"A-B-C\"]", "\"ABC\"", "3"],
        correctAnswer: 0,
        explanation: "join() menggabungkan semua elemen menjadi satu string dengan pemisah yang diberikan, yaitu \"-\". Hasilnya string, bukan array.",
      },
      {
        question: "Apa fungsi utama method slice(1, 3) pada sebuah array?",
        options: [
          "Menghapus elemen indeks 1 sampai 3 dari array asli secara permanen",
          "Mengurutkan elemen array mulai dari indeks 1 sampai 3",
          "Menggabungkan elemen indeks 1 dan 3 menjadi satu string",
          "Mengambil salinan elemen dari indeks 1 sampai sebelum indeks 3 tanpa mengubah array asli",
        ],
        correctAnswer: 3,
        explanation: "slice(awal, akhir) menyalin elemen dari indeks awal sampai sebelum indeks akhir. Array aslinya tidak berubah.",
      },
      {
        question: "Apa output dari console.log([1, 2, 3, 4].slice(1, 3).join(\"+\"));",
        options: ["\"1+2\"", "\"2+3\"", "\"2+3+4\"", "\"3+4\""],
        correctAnswer: 1,
        explanation: "slice(1, 3) mengambil indeks 1 dan 2, yaitu 2 dan 3 (indeks 3 tidak ikut). Lalu join(\"+\") menggabungkannya menjadi 2+3.",
      },
      {
        question: "Apa yang dilakukan hari.splice(2, 1, \"Jumat\") pada array hari?",
        options: [
          "Menyisipkan \"Jumat\" di indeks 1 tanpa menghapus apa pun",
          "Menyalin elemen indeks 2 sampai 1 ke array baru",
          "Mengganti 1 elemen mulai dari indeks 2 dengan \"Jumat\"",
          "Menggabungkan semua elemen menjadi satu string \"Jumat\"",
        ],
        correctAnswer: 2,
        explanation: "Parameter pertama adalah indeks mulai, kedua jumlah elemen yang dihapus, dan sisanya item baru. Jadi 1 elemen di indeks 2 diganti dengan Jumat.",
      },
    ],
  },
  {
    id: 3,
    title: "03. Array - method lanjutan",
    desc: "Menggunakan method populer seperti push, pop, shift, unshift, map, filter, dan find.",
    videoId: "0D4H0v_eFTs",
    starterCode: `<!DOCTYPE html>
<html>
<body>
  <script>
    const angka = [1, 2, 3, 4, 5];
    const dikaliDua = angka.map((n) => n * 2);
    const genap = angka.filter((n) => n % 2 === 0);
    console.log("Map:", dikaliDua);
    console.log("Filter:", genap);
  </script>
</body>
</html>`,
    summaryBlocks: [
      {
        heading: "Manipulasi & Transformasi Array",
        points: [
          "push() dan pop() menambah/menghapus elemen di akhir array; unshift() dan shift() di awal array.",
          "map() membentuk array baru hasil transformasi setiap elemen.",
          "filter() menyaring elemen yang memenuhi kondisi tertentu.",
        ],
      },
    ],
    quiz: [
      {
        question: "Method array mana yang menghasilkan array baru berisi elemen yang lolos syarat tertentu?",
        options: ["pop()", "shift()", "join()", "filter()"],
        correctAnswer: 3,
        explanation: "filter() menyaring elemen yang memenuhi kondisi dan mengembalikannya sebagai array baru. pop() dan shift() menghapus elemen, sedangkan join() menghasilkan string.",
      },
      {
        question: "Apa kegunaan method map() pada array?",
        options: [
          "Menyaring elemen sehingga jumlah elemen hasilnya berkurang",
          "Mengubah setiap elemen array dan mengembalikan array baru dengan panjang yang sama",
          "Menghapus elemen terakhir dari array asli",
          "Mencari satu elemen pertama yang cocok dengan kondisi",
        ],
        correctAnswer: 1,
        explanation: "map() menjalankan fungsi pada setiap elemen dan menghasilkan array baru dengan jumlah elemen yang sama. Menyaring adalah tugas filter().",
      },
      {
        question: "Method mana yang digunakan untuk menambahkan elemen baru ke bagian akhir array?",
        options: ["pop()", "shift()", "push()", "slice()"],
        correctAnswer: 2,
        explanation: "push() menambah elemen di akhir array. pop() justru menghapus elemen terakhir, dan shift() menghapus elemen pertama.",
      },
      {
        question: "Apa output dari const a = [1, 2, 3]; a.push(4); a.shift(); console.log(a.join(\"\"));",
        options: ["\"234\"", "\"123\"", "\"1234\"", "\"134\""],
        correctAnswer: 0,
        explanation: "push(4) membuat array menjadi [1, 2, 3, 4], lalu shift() menghapus elemen pertama sehingga tersisa [2, 3, 4]. Jika digabung hasilnya 234.",
      },
      {
        question: "Apa yang dikembalikan oleh method find() pada array?",
        options: [
          "Elemen pertama yang memenuhi syarat, atau undefined jika tidak ada",
          "Semua elemen yang memenuhi syarat dalam array baru",
          "Jumlah elemen yang memenuhi syarat",
          "Indeks terakhir dari array tersebut",
        ],
        correctAnswer: 0,
        explanation: "find() berhenti pada elemen pertama yang cocok dan mengembalikan elemen itu. Mengembalikan banyak elemen sekaligus adalah tugas filter().",
      },
    ],
  },
  {
    id: 4,
    title: "04. Pengenalan Perulangan - For Loop",
    desc: "Memahami struktur perulangan for dengan inisialisasi, kondisi, dan perubahan nilai.",
    videoId: "fLh60YIN31Q",
    starterCode: `<!DOCTYPE html>
<html>
<body>
  <script>
    for (let i = 1; i <= 5; i++) {
      console.log("Iterasi ke-" + i);
    }
  </script>
</body>
</html>`,
    summaryBlocks: [
      {
        heading: "Struktur for Loop",
        points: [
          "Terdiri dari tiga bagian: inisialisasi (let i = 0), kondisi (i < 5), dan pembaruan (i++).",
          "Cocok dipakai ketika jumlah perulangan sudah diketahui dengan jelas.",
        ],
      },
    ],
    quiz: [
      {
        question: "Apa saja tiga komponen utama di dalam tanda kurung for (...; ...; ...)?",
        options: [
          "Inisialisasi, kondisi berhenti, dan perubahan counter (increment/decrement)",
          "Variabel, fungsi, dan objek",
          "Try, catch, dan finally",
          "Switch, case, dan default",
        ],
        correctAnswer: 0,
        explanation: "Tanda kurung for berisi inisialisasi counter, kondisi yang dicek tiap putaran, dan pembaruan counter. Opsi lain adalah bagian dari struktur kode yang berbeda.",
      },
      {
        question: "Berapa kali perulangan for (let i = 0; i < 4; i++) dijalankan?",
        options: ["3 kali", "5 kali", "4 kali", "Tidak pernah jalan"],
        correctAnswer: 2,
        explanation: "Nilai i adalah 0, 1, 2, dan 3, lalu berhenti karena 4 < 4 bernilai false. Jadi ada 4 kali putaran.",
      },
      {
        question: "Apa risiko jika kondisi pada for loop selalu bernilai true sehingga tidak pernah berhenti?",
        options: [
          "Kode otomatis dihapus dari file",
          "Terjadi infinite loop (perulangan tanpa henti) yang membuat browser macet",
          "Variabel i berubah menjadi boolean",
          "Perulangan berhenti sendiri pada angka 10",
        ],
        correctAnswer: 1,
        explanation: "Jika kondisi tidak pernah false, perulangan berjalan terus tanpa akhir dan dapat membuat browser tidak merespons. JavaScript tidak berhenti otomatis di angka tertentu.",
      },
      {
        question: "Apa output dari let s = 0; for (let i = 1; i <= 3; i++) { s += i; } console.log(s);",
        options: ["3", "10", "4", "6"],
        correctAnswer: 3,
        explanation: "Perulangan menjumlahkan i = 1, 2, dan 3 sehingga s menjadi 1 + 2 + 3 = 6.",
      },
      {
        question: "Pada for (let i = 0; i < 5; i++), kapan bagian i++ dijalankan?",
        options: [
          "Satu kali saja sebelum perulangan dimulai",
          "Setelah blok kode selesai pada setiap putaran, sebelum kondisi dicek lagi",
          "Sebelum blok kode pada setiap putaran dijalankan",
          "Hanya ketika kondisi bernilai false",
        ],
        correctAnswer: 1,
        explanation: "Bagian pembaruan dijalankan di akhir setiap putaran, lalu kondisi diperiksa lagi. Inisialisasi-lah yang hanya berjalan sekali di awal.",
      },
      {
        question: "Perhatikan pseudocode: UNTUK i \u2190 1 SAMPAI 5 TAMPILKAN i AKHIR UNTUK. Apa yang ditampilkan?",
        options: [
          "1 2 3 4",
          "1 2 3 4 5",
          "0 1 2 3 4 5",
          "5 4 3 2 1",
        ],
        correctAnswer: 1,
        explanation: "Nilai i dimulai dari 1 dan bertambah satu setiap putaran sampai 5, sehingga tampil 1 2 3 4 5.",
        topic: "notasi",
      },
      {
        question: "Pada flowchart perulangan for, setelah langkah \"i \u2190 i + 1\" panah mengarah ke mana?",
        options: [
          "Kembali ke simbol keputusan \"i <= 5?\"",
          "Langsung ke Selesai",
          "Kembali ke Mulai",
          "Ke langkah \"Tampilkan i\"",
        ],
        correctAnswer: 0,
        explanation: "Setelah penghitung diubah, kondisi diperiksa lagi. Panah kembali ke keputusan itulah yang membentuk perulangan; jalur Tidak dari keputusan baru menuju Selesai.",
        topic: "notasi",
      },
    ],
  },
  {
    id: 5,
    title: "05. While Loop",
    desc: "Menjalankan perulangan selama kondisi bernilai true menggunakan while.",
    videoId: "hm3uSXC4vYw",
    starterCode: `<!DOCTYPE html>
<html>
<body>
  <script>
    let hitung = 1;
    while (hitung <= 4) {
      console.log("Hitungan:", hitung);
      hitung++;
    }
  </script>
</body>
</html>`,
    summaryBlocks: [
      {
        heading: "Cara Kerja while Loop",
        points: [
          "Kondisi diperiksa terlebih dahulu sebelum blok kode dijalankan.",
          "Pastikan ada perubahan variabel di dalam blok agar kondisi akhirnya bernilai false.",
        ],
      },
    ],
    quiz: [
      {
        question: "Kapan kondisi pada while loop diperiksa?",
        options: [
          "Setelah semua iterasi selesai",
          "Sebelum blok kode di dalam while dijalankan",
          "Hanya saat terjadi error",
          "Tidak pernah diperiksa",
        ],
        correctAnswer: 1,
        explanation: "while memeriksa kondisi lebih dulu pada setiap putaran. Blok kode hanya berjalan bila hasilnya true.",
      },
      {
        question: "Apa yang terjadi jika sejak awal kondisi while bernilai false?",
        options: [
          "Blok di dalam while tidak dijalankan sama sekali",
          "Blok tetap dijalankan minimal 1 kali",
          "Browser langsung menutup halaman",
          "Variabel berubah menjadi NaN",
        ],
        correctAnswer: 0,
        explanation: "Karena kondisi dicek sebelum blok, kondisi yang false sejak awal membuat blok dilewati. Menjalankan minimal sekali adalah sifat do...while.",
      },
      {
        question: "Mengapa baris seperti hitung++ penting di dalam while loop?",
        options: [
          "Untuk mendeklarasikan fungsi baru",
          "Untuk mengimpor library eksternal",
          "Untuk mengurutkan array secara otomatis",
          "Untuk mengubah nilai kondisi agar perulangan bisa berhenti",
        ],
        correctAnswer: 3,
        explanation: "Tanpa perubahan nilai, kondisi bisa terus true dan perulangan tidak pernah berhenti. hitung++ membuat kondisi akhirnya menjadi false.",
      },
      {
        question: "Apa output dari let n = 3; while (n > 0) { n--; } console.log(n);",
        options: ["3", "-1", "0", "undefined"],
        correctAnswer: 2,
        explanation: "n berkurang 3, 2, 1, lalu menjadi 0 sehingga kondisi n > 0 bernilai false dan perulangan berhenti. Nilai n yang dicetak adalah 0.",
      },
      {
        question: "Manakah penulisan while loop yang benar?",
        options: [
          "while i < 3 { i++; }",
          "while (i < 3; i++) { }",
          "while (i < 3) { i++; }",
          "while { i < 3 } (i++)",
        ],
        correctAnswer: 2,
        explanation: "Kondisi while ditulis di dalam tanda kurung, diikuti blok kurung kurawal. Format dengan titik koma di dalam kurung adalah milik for.",
      },
      {
        question: "Perhatikan pseudocode: n \u2190 5 SELAMA n > 0 LAKUKAN TAMPILKAN n, n \u2190 n - 1 AKHIR SELAMA. Berapa kali TAMPILKAN n dikerjakan?",
        options: [
          "4 kali",
          "5 kali",
          "6 kali",
          "Tak terhingga",
        ],
        correctAnswer: 1,
        explanation: "Nilai n berturut-turut 5, 4, 3, 2, 1 memenuhi n > 0, jadi ada 5 putaran. Saat n menjadi 0 kondisi salah dan perulangan berhenti.",
        topic: "notasi",
      },
      {
        question: "Jika baris \"n \u2190 n - 1\" dihapus dari pseudocode HitungMundur, apa yang terjadi?",
        options: [
          "Perulangan berjalan sekali saja",
          "Perulangan tidak pernah berhenti karena n > 0 selalu benar",
          "Perulangan tidak dijalankan sama sekali",
          "Nilai n otomatis berkurang sendiri",
        ],
        correctAnswer: 1,
        explanation: "Tanpa langkah yang mengubah n, kondisi n > 0 tidak pernah berubah menjadi salah sehingga terjadi perulangan tak berujung (infinite loop).",
        topic: "notasi",
      },
    ],
  },
  {
    id: 6,
    title: "06. Do While Loop",
    desc: "Menjalankan blok kode minimal satu kali sebelum mengecek kondisi perulangan.",
    videoId: "QrOqhJtdrdg",
    starterCode: `<!DOCTYPE html>
<html>
<body>
  <script>
    let angka = 10;
    do {
      console.log("Nilai saat ini:", angka);
      angka++;
    } while (angka < 5);
  </script>
</body>
</html>`,
    summaryBlocks: [
      {
        heading: "Perbedaan do...while dan while",
        points: [
          "do...while mengeksekusi blok kode terlebih dahulu, baru memeriksa kondisi while di akhir.",
          "Blok kode dijamin berjalan minimal 1 kali meskipun kondisi awalnya false.",
        ],
      },
    ],
    quiz: [
      {
        question: "Apa perbedaan utama antara do...while dan while biasa?",
        options: [
          "do...while tidak membutuhkan kondisi sama sekali",
          "while biasa hanya berjalan untuk array",
          "do...while menjalankan blok kode minimal 1 kali sebelum mengecek kondisi",
          "do...while selalu berjalan tepat 10 kali",
        ],
        correctAnswer: 2,
        explanation: "Pada do...while, blok dijalankan dulu baru kondisi dicek, jadi minimal sekali berjalan. Kondisi tetap dibutuhkan dan jumlah putaran tidak tetap.",
      },
      {
        question: "Jika x = 8, berapa kali blok do { x++; } while (x < 5) dijalankan?",
        options: ["0 kali", "5 kali", "8 kali", "1 kali"],
        correctAnswer: 3,
        explanation: "Blok do dijalankan satu kali lebih dulu (x menjadi 9), lalu kondisi 9 < 5 bernilai false sehingga berhenti. Jadi hanya 1 kali.",
      },
      {
        question: "Di bagian mana kondisi perulangan ditulis pada struktur do...while?",
        options: [
          "Di bagian akhir, setelah blok kurung kurawal do { ... }",
          "Sebelum kata kunci do",
          "Di dalam tanda komentar",
          "Di file CSS terpisah",
        ],
        correctAnswer: 0,
        explanation: "Bentuknya do { ... } while (kondisi); sehingga kondisi berada setelah blok. Itulah alasan blok selalu berjalan sekali dulu.",
      },
      {
        question: "Apa output dari let c = 0; do { c += 2; } while (c < 5); console.log(c);",
        options: ["4", "6", "5", "2"],
        correctAnswer: 1,
        explanation: "c menjadi 2, lalu 4 (masih kurang dari 5), lalu 6 dan perulangan berhenti. Nilai akhirnya 6.",
      },
      {
        question: "Situasi mana yang paling cocok memakai do...while?",
        options: [
          "Menampilkan menu minimal sekali sebelum menanyakan apakah pengguna mau mengulang",
          "Menjalankan kode hanya jika kondisi sudah benar sejak awal",
          "Menelusuri array kosong tanpa menjalankan apa pun",
          "Mendeklarasikan fungsi agar bisa dipanggil lebih awal",
        ],
        correctAnswer: 0,
        explanation: "do...while cocok ketika kode harus berjalan setidaknya sekali, misalnya menampilkan menu, baru kemudian ditentukan perlu diulang atau tidak.",
      },
    ],
  },
  {
    id: 7,
    title: "07. Looping Array, Break dan Continue",
    desc: "Menelusuri elemen array dengan loop serta mengontrol alur iterasi memakai break dan continue.",
    videoId: "-UcevlPvXWM",
    starterCode: `<!DOCTYPE html>
<html>
<body>
  <script>
    const daftar = [10, 20, 30, 40, 50];
    for (let i = 0; i < daftar.length; i++) {
      if (daftar[i] === 20) continue;
      if (daftar[i] === 40) break;
      console.log(daftar[i]);
    }
  </script>
</body>
</html>`,
    summaryBlocks: [
      {
        heading: "Iterasi Array, break, dan continue",
        points: [
          "Gunakan batas i < array.length saat menelusuri seluruh isi array.",
          "break menghentikan seluruh perulangan seketika.",
          "continue melewati sisa kode pada iterasi saat ini dan lanjut ke iterasi berikutnya.",
        ],
      },
    ],
    quiz: [
      {
        question: "Apa fungsi perintah break di dalam sebuah perulangan?",
        options: [
          "Melompati satu iterasi saja lalu lanjut ke iterasi berikutnya",
          "Mengulang perulangan dari indeks 0",
          "Menghapus array dari memori",
          "Menghentikan seluruh proses perulangan secara langsung",
        ],
        correctAnswer: 3,
        explanation: "break keluar dari perulangan seketika. Melompati satu iterasi saja adalah tugas continue.",
      },
      {
        question: "Apa fungsi perintah continue di dalam sebuah perulangan?",
        options: [
          "Keluar sepenuhnya dari fungsi dan perulangan",
          "Melewati sisa kode pada iterasi saat ini dan langsung lanjut ke iterasi berikutnya",
          "Menjeda browser selama 5 detik",
          "Menggandakan jumlah elemen array",
        ],
        correctAnswer: 1,
        explanation: "continue hanya melewati sisa iterasi yang sedang berjalan, lalu perulangan tetap berlanjut. Keluar dari perulangan adalah tugas break.",
      },
      {
        question: "Mengapa kondisi i < data.length dipakai saat melakukan for loop pada array data?",
        options: [
          "Karena indeks terakhir array adalah data.length - 1",
          "Karena array tidak punya indeks 0",
          "Agar elemen pertama selalu dilewati",
          "Supaya loop berhenti pada elemen kedua",
        ],
        correctAnswer: 0,
        explanation: "Array dengan n elemen memiliki indeks 0 sampai n - 1. Kondisi i < data.length membuat loop berhenti tepat setelah elemen terakhir.",
      },
      {
        question: "Apa output dari let t = 0; for (let i = 1; i <= 5; i++) { if (i === 3) break; t += i; } console.log(t);",
        options: ["6", "12", "3", "15"],
        correctAnswer: 2,
        explanation: "Perulangan menambah 1 dan 2, lalu berhenti total saat i bernilai 3 karena break. Hasilnya 1 + 2 = 3.",
      },
      {
        question: "Kapan sebaiknya break dipakai saat mencari sebuah data di dalam array?",
        options: [
          "Saat ingin melewati satu elemen lalu lanjut ke elemen berikutnya",
          "Saat data yang dicari sudah ditemukan sehingga sisa elemen tidak perlu dicek",
          "Saat ingin mengulang perulangan dari indeks 0",
          "Saat ingin menambahkan elemen baru ke array",
        ],
        correctAnswer: 1,
        explanation: "Setelah data ditemukan, melanjutkan pengecekan hanya membuang waktu, jadi break menghentikan perulangan. Melewati satu elemen adalah fungsi continue.",
      },
      {
        question: "Perhatikan pseudocode CariMaksimum: maks \u2190 data[0]; UNTUK setiap x DALAM data: JIKA x > maks MAKA maks \u2190 x. Jika data = [12, 7, 30, 18], berapa maks akhirnya?",
        options: [
          "12",
          "7",
          "30",
          "18",
        ],
        correctAnswer: 2,
        explanation: "maks dimulai dari 12, tetap 12 saat bertemu 7, berubah menjadi 30, lalu tetap 30 saat bertemu 18.",
        topic: "notasi",
      },
      {
        question: "Mengapa pseudocode CariMaksimum memulai dengan \"maks \u2190 data[0]\" dan bukan \"maks \u2190 0\"?",
        options: [
          "Agar maks selalu berisi nilai yang benar-benar ada di data, termasuk jika semua data negatif",
          "Karena array selalu dimulai dari angka 0",
          "Agar perulangan berjalan lebih cepat dua kali lipat",
          "Karena pseudocode tidak boleh memakai angka 0",
        ],
        correctAnswer: 0,
        explanation: "Jika semua data negatif, maks yang dimulai dari 0 tidak pernah tergantikan dan hasilnya salah. Memakai elemen pertama sebagai titik awal selalu aman.",
        topic: "notasi",
      },
    ],
  },
  {
    id: 8,
    title: "08. Pengenalan Fungsi",
    desc: "Membungkus blok logika yang dapat dipanggil berulang kali menggunakan function.",
    videoId: "m3KLzXmJbdA",
    starterCode: `<!DOCTYPE html>
<html>
<body>
  <script>
    function sapaPengguna() {
      console.log("Selamat datang di CODEFLEKS!");
    }

    sapaPengguna();
    sapaPengguna();
  </script>
</body>
</html>`,
    summaryBlocks: [
      {
        heading: "Dasar-Dasar Fungsi",
        points: [
          "Fungsi adalah blok kode terstruktur yang dirancang untuk menjalankan tugas tertentu.",
          "Kode di dalam fungsi hanya dieksekusi saat fungsi tersebut dipanggil, misalnya namaFungsi().",
        ],
      },
    ],
    quiz: [
      {
        question: "Bagaimana cara memanggil fungsi bernama hitungTotal yang tidak memiliki parameter?",
        options: ["hitungTotal()", "call hitungTotal", "function hitungTotal", "hitungTotal[]"],
        correctAnswer: 0,
        explanation: "Fungsi dipanggil dengan menuliskan namanya diikuti tanda kurung. Kata function dipakai saat mendefinisikan, bukan memanggil.",
      },
      {
        question: "Apa keuntungan utama memecah kode ke dalam fungsi-fungsi?",
        options: [
          "Browser tidak lagi membutuhkan HTML",
          "Semua variabel otomatis menjadi global",
          "Kode dapat digunakan ulang (reusable), lebih rapi, dan mudah dirawat",
          "Ukuran file video menjadi lebih kecil",
        ],
        correctAnswer: 2,
        explanation: "Fungsi membungkus logika yang bisa dipanggil berulang kali sehingga kode lebih rapi dan mudah diperbaiki. Fungsi tidak berhubungan dengan HTML atau ukuran video.",
      },
      {
        question: "Kapan kode di dalam deklarasi function mulai dijalankan?",
        options: [
          "Hanya jika ada perintah break",
          "Ketika fungsi tersebut dipanggil",
          "Saat halaman ditutup pengguna",
          "Tidak pernah bisa dijalankan",
        ],
        correctAnswer: 1,
        explanation: "Kode di dalam fungsi hanya berjalan saat fungsinya dipanggil, misalnya namaFungsi(). Sekadar menuliskan deklarasi belum menjalankannya.",
      },
      {
        question: "Apa output dari let n = 0; function tambah() { n++; } tambah(); tambah(); console.log(n);",
        options: ["1", "0", "undefined", "2"],
        correctAnswer: 3,
        explanation: "Fungsi tambah() dipanggil dua kali dan setiap pemanggilan menambah n sebanyak 1, sehingga n menjadi 2.",
      },
      {
        question: "Manakah penulisan deklarasi fungsi bernama sapa yang benar?",
        options: [
          "sapa function() { console.log(\"Halo\"); }",
          "func sapa[] { console.log(\"Halo\"); }",
          "def sapa() { console.log(\"Halo\"); }",
          "function sapa() { console.log(\"Halo\"); }",
        ],
        correctAnswer: 3,
        explanation: "Di JavaScript, fungsi dideklarasikan dengan kata kunci function, lalu nama, tanda kurung, dan blok kurung kurawal. Kata func dan def bukan bagian dari JavaScript.",
      },
      {
        question: "Perhatikan pseudocode: FUNGSI luasPersegiPanjang(p, l) KEMBALIKAN p \u00d7 l. Lalu hasil \u2190 luasPersegiPanjang(8, 5). Berapa nilai hasil?",
        options: [
          "13",
          "40",
          "85",
          "5",
        ],
        correctAnswer: 1,
        explanation: "Argumen 8 dan 5 masuk ke parameter p dan l, lalu fungsi mengembalikan 8 \u00d7 5 = 40.",
        topic: "notasi",
      },
      {
        question: "Baris pseudocode \"KEMBALIKAN p \u00d7 l\" setara dengan baris JavaScript mana?",
        options: [
          "return p * l;",
          "console.log(p * l);",
          "return p + l;",
          "let p * l;",
        ],
        correctAnswer: 0,
        explanation: "KEMBALIKAN berarti mengirim nilai ke pemanggil fungsi, yaitu return. console.log hanya menampilkan nilai tanpa mengembalikannya, dan tanda + adalah penjumlahan.",
        topic: "notasi",
      },
    ],
  },
  {
    id: 9,
    title: "09. Argumen Fungsi",
    desc: "Mengirimkan data masukan ke dalam fungsi melalui parameter dan argumen.",
    videoId: "1IoRjLH1vSU",
    starterCode: `<!DOCTYPE html>
<html>
<body>
  <script>
    function sapa(nama, kelas = "Umum") {
      console.log("Halo " + nama + ", kelas: " + kelas);
    }

    sapa("Kiki", "JavaScript");
    sapa("Zaskia");
  </script>
</body>
</html>`,
    summaryBlocks: [
      {
        heading: "Parameter dan Argumen",
        points: [
          "Parameter adalah nama variabel yang ditulis pada definisi fungsi.",
          "Argumen adalah nilai nyata yang dikirim saat fungsi dipanggil.",
          "Default parameter memberi nilai cadangan jika argumen tidak dikirim.",
        ],
      },
    ],
    quiz: [
      {
        question: "Apa perbedaan istilah parameter dan argumen pada fungsi?",
        options: [
          "Parameter hanya untuk angka, argumen hanya untuk string",
          "Parameter adalah variabel pada definisi fungsi, sedangkan argumen adalah nilai yang dikirim saat pemanggilan",
          "Argumen ditulis di CSS, parameter ditulis di HTML",
          "Keduanya tidak boleh digunakan bersamaan",
        ],
        correctAnswer: 1,
        explanation: "Parameter adalah nama penampung di definisi fungsi, argumen adalah nilai nyata yang dikirim saat memanggil. Keduanya bekerja bersama dan tidak dibatasi tipe data.",
      },
      {
        question: "Apa nilai parameter jika fungsi dipanggil tanpa mengirimkan argumen dan tidak punya default value?",
        options: ["0", "false", "\"kosong\"", "undefined"],
        correctAnswer: 3,
        explanation: "Parameter yang tidak mendapat argumen bernilai undefined. JavaScript tidak mengisinya dengan 0 atau false secara otomatis.",
      },
      {
        question: "Fungsi default parameter seperti function sapa(nama = \"Teman\") berguna untuk apa?",
        options: [
          "Melarang fungsi dipanggil lebih dari satu kali",
          "Menghapus semua argumen lain",
          "Memberikan nilai awal otomatis jika pemanggil tidak mengisi argumen tersebut",
          "Mengubah fungsi menjadi perulangan",
        ],
        correctAnswer: 2,
        explanation: "Jika sapa() dipanggil tanpa argumen, nama otomatis bernilai \"Teman\". Default parameter hanya memberi nilai cadangan, tanpa membatasi pemanggilan.",
      },
      {
        question: "Apa output dari function s(a, b = 5) { console.log(a + b); } s(2);",
        options: ["7", "2", "NaN", "25"],
        correctAnswer: 0,
        explanation: "Argumen 2 masuk ke a, sedangkan b memakai nilai default 5. Hasil penjumlahannya 7.",
      },
      {
        question: "Bagaimana argumen dipasangkan ke parameter saat fungsi dipanggil?",
        options: [
          "Berdasarkan urutan: argumen pertama ke parameter pertama, dan seterusnya",
          "Berdasarkan urutan abjad nama parameter",
          "Selalu dari nilai terbesar ke terkecil",
          "Secara acak setiap kali fungsi dipanggil",
        ],
        correctAnswer: 0,
        explanation: "Pada kurang(10, 4), angka 10 masuk ke parameter pertama dan 4 ke parameter kedua. Karena itu urutan argumen sangat penting.",
      },
    ],
  },
  {
    id: 10,
    title: "10. Return Value",
    desc: "Mengembalikan nilai hasil proses dari dalam fungsi menggunakan keyword return.",
    videoId: "Mcc9B5U36D8",
    starterCode: `<!DOCTYPE html>
<html>
<body>
  <script>
    function luasPersegi(sisi) {
      return sisi * sisi;
    }

    const hasil = luasPersegi(6);
    console.log("Luas persegi:", hasil);
  </script>
</body>
</html>`,
    summaryBlocks: [
      {
        heading: "Keyword return",
        points: [
          "return mengirimkan nilai keluaran fungsi ke pemanggilnya agar bisa disimpan di variabel atau diolah lagi.",
          "Eksekusi di dalam fungsi langsung berhenti begitu mencapai baris return.",
        ],
      },
    ],
    quiz: [
      {
        question: "Apa yang terjadi pada eksekusi fungsi tepat setelah baris return dijalankan?",
        options: [
          "Baris kode di bawah return tetap dijalankan sampai akhir",
          "Fungsi otomatis mengulang dari baris pertama",
          "Eksekusi fungsi langsung berhenti dan mengembalikan nilai yang ditentukan",
          "Browser menampilkan pesan error",
        ],
        correctAnswer: 2,
        explanation: "return mengakhiri fungsi saat itu juga dan mengirim nilainya ke pemanggil. Baris di bawahnya tidak lagi dijalankan.",
      },
      {
        question: "Apa nilai kembalian sebuah fungsi jika tidak memiliki pernyataan return?",
        options: ["undefined", "0", "null", "true"],
        correctAnswer: 0,
        explanation: "Fungsi tanpa return otomatis mengembalikan undefined. Nilai 0, null, atau true tidak diberikan secara otomatis.",
      },
      {
        question: "Mengapa return lebih fleksibel dibanding hanya memakai console.log() di dalam fungsi?",
        options: [
          "Karena console.log() tidak bisa menampilkan angka",
          "Karena hasil fungsi bisa disimpan ke variabel atau dipakai dalam perhitungan lain",
          "Karena return otomatis menyegarkan halaman web",
          "Karena return hanya bisa dipakai di luar fungsi",
        ],
        correctAnswer: 1,
        explanation: "Nilai yang di-return dapat ditampung di variabel atau diolah lagi, sedangkan console.log() hanya menampilkan tulisan di konsol.",
      },
      {
        question: "Apa output dari function dua(n) { return n * 2; } console.log(dua(dua(3)));",
        options: ["6", "9", "32", "12"],
        correctAnswer: 3,
        explanation: "dua(3) menghasilkan 6, lalu nilai itu menjadi argumen untuk dua(6) yang menghasilkan 12. Inilah contoh hasil return yang dipakai lagi.",
      },
      {
        question: "Fungsi mana yang benar-benar mengembalikan hasil penjumlahan dua angka ke pemanggilnya?",
        options: [
          "function jumlah(a, b) { a + b; }",
          "function jumlah(a, b) { console.log(a + b); }",
          "function jumlah(a, b) { return a + b; }",
          "function jumlah(a, b) { return; a + b; }",
        ],
        correctAnswer: 2,
        explanation: "Hanya return a + b yang mengirim nilai ke pemanggil. Dua opsi pertama mengembalikan undefined, dan pada opsi terakhir return berhenti sebelum penjumlahan.",
      },
    ],
  },
  {
    id: 11,
    title: "11. Variable Scope",
    desc: "Memahami cakupan akses variabel (global scope, function scope, dan block scope).",
    videoId: "Kf69IuzLqU4",
    starterCode: `<!DOCTYPE html>
<html>
<body>
  <script>
    const globalPesan = "Bisa diakses di mana saja";

    function cekScope() {
      const lokalPesan = "Hanya di dalam fungsi";
      console.log(globalPesan);
      console.log(lokalPesan);
    }

    cekScope();
  </script>
</body>
</html>`,
    summaryBlocks: [
      {
        heading: "Global, Function, dan Block Scope",
        points: [
          "Variabel global dideklarasikan di luar fungsi/blok dan dapat diakses dari mana saja.",
          "Variabel lokal di dalam fungsi atau blok { ... } (dengan let/const) hanya dikenal di dalam cakupan tersebut.",
        ],
      },
    ],
    quiz: [
      {
        question: "Di mana variabel yang dideklarasikan dengan let di dalam blok { ... } dapat diakses?",
        options: [
          "Di seluruh file HTML dan CSS tanpa batas",
          "Hanya sebelum baris deklarasinya",
          "Tidak bisa diakses di mana pun",
          "Hanya di dalam blok kurung kurawal tempat variabel itu dideklarasikan",
        ],
        correctAnswer: 3,
        explanation: "let memiliki block scope, jadi variabelnya hanya dikenal di dalam blok tempat ia dibuat. Di luar blok, variabel itu tidak terlihat.",
      },
      {
        question: "Apa yang terjadi jika kita mencoba mengakses variabel lokal fungsi dari luar fungsi tersebut?",
        options: [
          "Nilainya otomatis berubah menjadi 0",
          "Variabel otomatis menjadi global",
          "Terjadi ReferenceError karena variabel tidak dikenal di luar scope fungsi",
          "Browser mengabaikan seluruh script",
        ],
        correctAnswer: 2,
        explanation: "Variabel lokal hanya hidup di dalam fungsinya. Mengaksesnya dari luar memunculkan ReferenceError, bukan nilai 0 atau perubahan menjadi global.",
      },
      {
        question: "Manakah pernyataan yang benar tentang global scope?",
        options: [
          "Variabel global hanya bisa dipakai satu kali",
          "Variabel yang dideklarasikan di luar semua fungsi/blok dapat dibaca dari dalam fungsi",
          "Variabel global tidak boleh bertipe string",
          "Fungsi tidak bisa membaca variabel global",
        ],
        correctAnswer: 1,
        explanation: "Variabel global bisa diakses dari mana saja, termasuk dari dalam fungsi. Tidak ada batasan pemakaian sekali atau larangan tipe data.",
      },
      {
        question: "Apa output dari let x = 1; { let x = 2; } console.log(x);",
        options: ["1", "2", "12", "undefined"],
        correctAnswer: 0,
        explanation: "let x di dalam blok adalah variabel terpisah yang hanya berlaku di blok itu. Di luar blok, x tetap bernilai 1.",
      },
      {
        question: "Mengapa terlalu banyak variabel global sebaiknya dihindari?",
        options: [
          "Variabel global tidak bisa diubah nilainya",
          "Mudah bentrok nama dan sulit dilacak bagian kode mana yang mengubah nilainya",
          "Variabel global otomatis terhapus saat fungsi dipanggil",
          "Variabel global menghabiskan memori kartu grafis",
        ],
        correctAnswer: 1,
        explanation: "Variabel global bisa diubah dari mana saja, sehingga rawan bentrok nama dan menyulitkan pelacakan kesalahan. Variabel lokal lebih aman karena cakupannya terbatas.",
      },
    ],
  },
  {
    id: 12,
    title: "12. Fungsi Declarative vs Expression",
    desc: "Membandingkan function declaration dan function expression serta konsep hoisting.",
    videoId: "SnVdGKniBOI",
    starterCode: `<!DOCTYPE html>
<html>
<body>
  <script>
    // Function Declaration
    function tambah(a, b) {
      return a + b;
    }

    // Function Expression
    const kali = function (a, b) {
      return a * b;
    };

    console.log("Tambah:", tambah(3, 4));
    console.log("Kali:", kali(3, 4));
  </script>
</body>
</html>`,
    summaryBlocks: [
      {
        heading: "Declaration vs Expression",
        points: [
          "Function Declaration ditulis langsung dengan function namaFungsi() { ... } dan mengalami hoisting sehingga bisa dipanggil sebelum baris definisinya.",
          "Function Expression menyimpan fungsi ke dalam variabel (const/let) dan baru bisa dipanggil setelah baris definisinya.",
        ],
      },
    ],
    quiz: [
      {
        question: "Manakah contoh penulisan Function Expression yang benar?",
        options: [
          "const sapa = function() { console.log('Halo'); };",
          "function sapa() { console.log('Halo'); }",
          "sapa = function => ('Halo')",
          "var function sapa() {}",
        ],
        correctAnswer: 0,
        explanation: "Function Expression menyimpan fungsi ke dalam variabel, misalnya dengan const. Opsi function sapa() { ... } adalah Function Declaration.",
      },
      {
        question: "Apa perbedaan perilaku pemanggilan antara Function Declaration dan Function Expression?",
        options: [
          "Function Expression tidak bisa menerima parameter",
          "Function Declaration bisa dipanggil sebelum baris deklarasinya (hoisting), sedangkan Function Expression tidak",
          "Function Declaration tidak bisa mengembalikan nilai dengan return",
          "Tidak ada perbedaan perilaku sama sekali",
        ],
        correctAnswer: 1,
        explanation: "Function Declaration mengalami hoisting sehingga boleh dipanggil lebih awal. Function Expression baru bisa dipakai setelah barisnya dieksekusi. Keduanya sama-sama bisa memakai parameter dan return.",
      },
      {
        question: "Jika uji() dipanggil sebelum baris const uji = function() { ... };, apa yang terjadi?",
        options: [
          "Fungsi tetap berjalan normal karena hoisting",
          "Fungsi mengembalikan nilai true secara otomatis",
          "Pemanggilan diabaikan tanpa pesan apa pun",
          "Terjadi error karena variabel uji belum diinisialisasi saat dipanggil",
        ],
        correctAnswer: 3,
        explanation: "Function Expression tidak di-hoist seperti Function Declaration. Memanggilnya sebelum definisi memunculkan error (ReferenceError).",
      },
      {
        question: "Apa output dari console.log(hai()); function hai() { return \"Hi\"; }",
        options: ["undefined", "ReferenceError", "\"Hi\"", "null"],
        correctAnswer: 2,
        explanation: "hai adalah Function Declaration sehingga di-hoist dan boleh dipanggil sebelum baris definisinya. Hasil return-nya adalah Hi.",
      },
      {
        question: "Pada const sapa = function() { ... };, fungsi disimpan di mana?",
        options: [
          "Di file HTML terpisah bernama sapa",
          "Di dalam array otomatis bernama sapa",
          "Tidak disimpan, langsung dijalankan seketika",
          "Sebagai nilai di dalam variabel sapa",
        ],
        correctAnswer: 3,
        explanation: "Function Expression menjadikan fungsi sebagai nilai yang ditampung variabel, lalu dipanggil lewat sapa(). Fungsinya tidak langsung berjalan saat dibuat.",
      },
    ],
  },
];