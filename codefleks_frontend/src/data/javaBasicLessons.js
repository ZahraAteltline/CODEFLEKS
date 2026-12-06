export const javaBasicLessons = [
  {
    id: 1,
    title: "01. Apa itu JavaScript?",
    desc: "Mengenal peran JavaScript dalam pengembangan web interaktif.",
    videoId: "sNLadea-tLU",
    starterCode: `<!DOCTYPE html>
<html>
<head>
  <title>Apa itu JavaScript</title>
</head>
<body>
  <h1 id="judul">Halo Dunia!</h1>
  <script>
    console.log("JavaScript aktif di browser!");
  </script>
</body>
</html>`,
    summaryBlocks: [
      {
        heading: "Pengertian JavaScript",
        points: [
          "JavaScript adalah bahasa pemrograman yang membuat halaman web menjadi interaktif dan dinamis.",
          "Bekerja bersama HTML (struktur) dan CSS (tampilan).",
        ],
      },
      {
        heading: "Peran Utama",
        points: [
          "Memanipulasi isi dan gaya elemen halaman (DOM).",
          "Merespons aksi pengguna seperti klik, input form, dan perubahan data.",
        ],
      },
    ],
    quiz: [
      {
        question: "Apa fungsi utama JavaScript pada halaman web?",
        options: [
          "Menggantikan fungsi database server sepenuhnya",
          "Hanya mengatur ukuran font teks",
          "Memberikan interaktivitas dan logika dinamis",
          "Mengompres ukuran gambar otomatis",
        ],
        correctAnswer: 2,
        explanation: "JavaScript membuat halaman bisa merespons pengguna dan menjalankan logika, misalnya saat tombol diklik. Ukuran font diatur CSS, dan JavaScript tidak menggantikan database server.",
      },
      {
        question: "Di mana JavaScript paling umum dijalankan secara langsung?",
        options: ["Web browser", "BIOS komputer", "PDF reader", "File ZIP"],
        correctAnswer: 0,
        explanation: "Setiap browser punya mesin JavaScript bawaan, sehingga kode bisa langsung berjalan di halaman web. BIOS, PDF reader, dan file ZIP bukan tempat umum menjalankan JavaScript.",
      },
      {
        question: "Dalam pengembangan web dasar, apa peran HTML dibanding JavaScript?",
        options: [
          "HTML menggantikan fungsi CSS dan JavaScript",
          "HTML hanya berjalan di server",
          "HTML khusus untuk membuat animasi 3D saja",
          "HTML membentuk struktur konten, sedangkan JavaScript mengatur perilaku/interaksi",
        ],
        correctAnswer: 3,
        explanation: "HTML menyusun kerangka isi halaman seperti judul dan paragraf, sedangkan JavaScript menambahkan perilaku. HTML tidak menggantikan CSS maupun JavaScript.",
      },
      {
        question: "Manakah contoh tugas yang dikerjakan oleh JavaScript pada halaman web?",
        options: [
          "Menulis kerangka dokumen dengan tag <html>",
          "Mengubah teks judul ketika sebuah tombol diklik",
          "Mendaftarkan nama domain untuk situs",
          "Menentukan warna latar lewat aturan selector",
        ],
        correctAnswer: 1,
        explanation: "Mengubah isi halaman sebagai respons terhadap aksi pengguna adalah tugas khas JavaScript. Kerangka dokumen milik HTML, warna milik CSS, dan domain diurus penyedia hosting.",
      },
      {
        question: "Istilah DOM pada materi ini merujuk pada apa?",
        options: [
          "Nama server tempat file HTML disimpan",
          "Ekstensi khusus untuk file JavaScript",
          "Representasi elemen halaman yang isi dan gayanya dapat diubah oleh JavaScript",
          "Format gambar yang dipakai pada halaman web",
        ],
        correctAnswer: 2,
        explanation: "DOM (Document Object Model) menggambarkan elemen-elemen halaman sebagai objek yang bisa dimanipulasi JavaScript. Ketiga pilihan lain bukan arti DOM.",
      },
      {
        question: "Pada pseudocode ALGORITMA Sapa, urutan langkah mana yang benar?",
        options: [
          "MASUKAN nama, lalu menyusun pesan \"Halo, \" + nama, lalu TAMPILKAN pesan",
          "TAMPILKAN pesan, lalu MASUKAN nama, lalu menyusun pesan",
          "Menyusun pesan, lalu TAMPILKAN pesan, lalu MASUKAN nama",
          "MASUKAN nama, lalu TAMPILKAN pesan, lalu menyusun pesan",
        ],
        correctAnswer: 0,
        explanation: "Ini struktur sekuens: langkah dikerjakan berurutan dari atas ke bawah. Nama harus diketahui dulu, pesan disusun dari nama itu, baru pesan ditampilkan.",
        topic: "notasi",
      },
      {
        question: "Pada flowchart, langkah \"Masukan nama\" digambar dengan simbol apa?",
        options: [
          "Oval (terminator)",
          "Persegi panjang (proses)",
          "Jajar genjang (input/output)",
          "Belah ketupat (keputusan)",
        ],
        correctAnswer: 2,
        explanation: "Jajar genjang dipakai untuk input dan output. Oval menandai Mulai/Selesai, persegi panjang untuk proses atau perhitungan, dan belah ketupat untuk keputusan.",
        topic: "notasi",
      },
    ],
  },
  {
    id: 2,
    title: "02. Menjalankan JavaScript",
    desc: "Cara menjalankan kode JavaScript di HTML maupun console browser.",
    videoId: "BN6fyGVf5A4",
    starterCode: `<!DOCTYPE html>
<html>
<head>
  <title>Menjalankan JavaScript</title>
</head>
<body>
  <h1>Belajar Menjalankan JS</h1>
  <script>
    console.log("Pesan dari tag script!");
  </script>
</body>
</html>`,
    summaryBlocks: [
      {
        heading: "Cara Menjalankan Kode",
        points: [
          "Menulis kode di dalam tag <script> pada dokumen HTML.",
          "Menghubungkan file eksternal menggunakan atribut src.",
        ],
      },
    ],
    quiz: [
      {
        question: "Tag HTML apa yang digunakan untuk menyisipkan kode JavaScript?",
        options: ["<style>", "<script>", "<js>", "<code>"],
        correctAnswer: 1,
        explanation: "Kode JavaScript ditulis di antara <script> dan </script>. Tag <style> untuk CSS, sedangkan <js> tidak ada di HTML.",
      },
      {
        question: "Atribut apa yang dipakai pada <script> untuk memuat file JavaScript eksternal?",
        options: ["href", "link", "target", "src"],
        correctAnswer: 3,
        explanation: "Atribut src berisi alamat file, misalnya <script src=\"app.js\"></script>. Atribut href dipakai pada tag <a> dan <link>.",
      },
      {
        question: "Fungsi console.log(...) digunakan untuk apa?",
        options: [
          "Menampilkan informasi atau nilai ke panel Console browser",
          "Menutup tab browser secara otomatis",
          "Menghapus elemen HTML dari halaman",
          "Menyimpan file ke harddisk",
        ],
        correctAnswer: 0,
        explanation: "console.log berguna untuk menampilkan nilai atau pesan ke Console, terutama saat menguji kode. Fungsi ini tidak menghapus elemen atau menyimpan file.",
      },
      {
        question: "Apa yang tampil di Console setelah menjalankan console.log(\"Halo \" + \"Web\");?",
        options: ["HaloWeb", "\"Halo \" + \"Web\"", "Halo Web", "undefined"],
        correctAnswer: 2,
        explanation: "Operator + menyambung kedua teks, dan spasi setelah kata Halo ikut terbawa, sehingga hasilnya Halo Web.",
      },
      {
        question: "Untuk melihat hasil console.log, bagian browser mana yang dibuka?",
        options: [
          "Kolom alamat (address bar)",
          "Menu Bookmark",
          "Jendela Downloads",
          "Tab Console pada Developer Tools",
        ],
        correctAnswer: 3,
        explanation: "Pesan dari console.log muncul di tab Console pada Developer Tools, yang biasanya dibuka dengan F12. Tempat lain tidak menampilkan keluaran kode.",
      },
    ],
  },
  {
    id: 3,
    title: "03. Variabel (let , var, const)",
    desc: "Perbedaan deklarasi variabel menggunakan let, var, dan const.",
    videoId: "op30bc1Mm60",
    starterCode: `<!DOCTYPE html>
<html>
<body>
  <script>
    let nama = "Kiki";
    const platform = "CODEFLEKS";
    var versi = 1;
    console.log(nama, platform, versi);
  </script>
</body>
</html>`,
    summaryBlocks: [
      {
        heading: "let, const, dan var",
        points: [
          "const digunakan untuk nilai tetap yang tidak di-reassign.",
          "let direkomendasikan untuk variabel yang nilainya dapat berubah.",
          "var merupakan cara lama dengan cakupan yang berbeda dari let/const.",
        ],
      },
    ],
    quiz: [
      {
        question: "Kata kunci mana yang paling tepat untuk nilai yang tidak diubah ulang?",
        options: ["var", "function", "let", "const"],
        correctAnswer: 3,
        explanation: "const dipakai untuk nilai tetap yang tidak akan di-reassign. let dan var membolehkan nilainya diganti, sedangkan function bukan kata kunci untuk variabel.",
      },
      {
        question: "Apa yang terjadi jika kamu mencoba mengisi ulang (reassign) variabel yang dideklarasikan dengan const?",
        options: [
          "Nilainya otomatis berubah menjadi null",
          "Terjadi error karena nilai const tidak dapat di-reassign",
          "Variabel berubah menjadi string kosong",
          "Tidak berpengaruh apa-apa",
        ],
        correctAnswer: 1,
        explanation: "JavaScript melempar error (TypeError) saat const diisi ulang. Nilainya tidak berubah menjadi null atau string kosong, dan kejadian itu juga tidak dibiarkan begitu saja.",
      },
      {
        question: "Kata kunci mana yang direkomendasikan untuk variabel yang nilainya memang akan berubah?",
        options: ["const", "class", "let", "import"],
        correctAnswer: 2,
        explanation: "let cocok untuk variabel yang nilainya bisa diganti, misalnya skor atau penghitung. const tidak boleh di-reassign, sedangkan class dan import punya fungsi lain.",
      },
      {
        question: "Apa hasil dari let x = 5; x = x + 2; console.log(x);?",
        options: ["7", "5", "52", "Error"],
        correctAnswer: 0,
        explanation: "Karena dideklarasikan dengan let, x boleh diubah. Nilai x menjadi 5 + 2 = 7, sehingga 7 yang dicetak.",
      },
      {
        question: "Manakah deklarasi variabel yang penulisannya valid?",
        options: ["let 1umur = 16;", "let umur = 16;", "variable umur = 16;", "let umur-baru = 16;"],
        correctAnswer: 1,
        explanation: "Nama variabel tidak boleh diawali angka dan tidak boleh memuat tanda minus, serta kata variable bukan kata kunci JavaScript. Hanya let umur = 16; yang benar.",
      },
    ],
  },
  {
    id: 4,
    title: "04. Tipe Data",
    desc: "Mengenal jenis-jenis tipe data primitif dan referensi di JavaScript.",
    videoId: "v5qtnn9eJ2M",
    starterCode: `<!DOCTYPE html>
<html>
<body>
  <script>
    const teks = "Halo";
    const angka = 25;
    const aktif = true;
    console.log(typeof teks, typeof angka, typeof aktif);
  </script>
</body>
</html>`,
    summaryBlocks: [
      {
        heading: "Tipe Data di JavaScript",
        points: [
          "Contoh tipe data primitif: string, number, boolean, undefined, null.",
          "Operator typeof membantu mengecek tipe data suatu nilai.",
        ],
      },
    ],
    quiz: [
      {
        question: "Operator apa yang digunakan untuk memeriksa tipe data sebuah nilai?",
        options: ["typeof", "instanceof", "checktype", "dataof"],
        correctAnswer: 0,
        explanation: "typeof mengembalikan nama tipe data suatu nilai dalam bentuk string. checktype dan dataof tidak ada di JavaScript, sedangkan instanceof dipakai untuk memeriksa objek.",
      },
      {
        question: "Manakah di bawah ini yang termasuk tipe data primitif di JavaScript?",
        options: ["array dan object saja", "hanya function", "string dan boolean", "hanya HTML element"],
        correctAnswer: 2,
        explanation: "String dan boolean termasuk tipe primitif, bersama number, undefined, dan null. Array dan object adalah tipe referensi, sedangkan elemen HTML bukan tipe data.",
      },
      {
        question: "Apa hasil dari typeof \"CODEFLEKS\"?",
        options: ["\"number\"", "\"string\"", "\"boolean\"", "\"object\""],
        correctAnswer: 1,
        explanation: "Nilai yang diapit tanda kutip adalah string, jadi typeof mengembalikan \"string\".",
      },
      {
        question: "Apa yang dicetak oleh console.log(typeof 25, typeof false);?",
        options: ["string boolean", "number string", "boolean number", "number boolean"],
        correctAnswer: 3,
        explanation: "Angka 25 bertipe number dan false bertipe boolean. console.log mencetak keduanya dipisahkan spasi.",
      },
      {
        question: "Mengapa 25 dan \"25\" dianggap memiliki tipe data berbeda?",
        options: [
          "25 bertipe number, sedangkan \"25\" bertipe string karena diapit tanda kutip",
          "Keduanya bertipe number tetapi berbeda ukuran",
          "\"25\" bertipe boolean karena memakai tanda kutip",
          "25 bertipe string karena berupa angka bulat",
        ],
        correctAnswer: 0,
        explanation: "Tanda kutip menandakan teks, jadi \"25\" adalah string walaupun isinya angka. Tanpa tanda kutip, 25 adalah number.",
      },
    ],
  },
  {
    id: 5,
    title: "05. String (Escaping & Literal)",
    desc: "Menulis string dengan tanda kutip, escape character, dan template literal.",
    videoId: "oXeZ1Pupew4",
    starterCode: `<!DOCTYPE html>
<html>
<body>
  <script>
    const bahasa = "JavaScript";
    const kutipan = "Belajar \\"JavaScript\\" itu seru!";
    const literal = \`Sedang belajar \${bahasa}\`;
    console.log(kutipan);
    console.log(literal);
  </script>
</body>
</html>`,
    summaryBlocks: [
      {
        heading: "Escaping & Template Literal",
        points: [
          "Gunakan backslash (\\) untuk menyertakan tanda kutip di dalam string.",
          "Gunakan backtick (`) dan ${...} untuk menyisipkan variabel dengan mudah.",
        ],
      },
    ],
    quiz: [
      {
        question: "Karakter apa yang digunakan untuk interpolasi variabel pada template literal?",
        options: ["{{...}}", "[...]", "${...}", "<%...%>"],
        correctAnswer: 2,
        explanation: "Di dalam template literal, variabel atau ekspresi disisipkan dengan ${...}. Bentuk {{...}} dan <%...%> dipakai di bahasa template lain.",
      },
      {
        question: "Tanda kutip apa yang dipakai untuk menulis template literal di JavaScript?",
        options: ["Kutip ganda saja (\")", "Kutip tunggal saja (')", "Tanda persen (%)", "Backtick (`)"],
        correctAnswer: 3,
        explanation: "Template literal ditulis dengan backtick (`). Kutip ganda dan kutip tunggal menghasilkan string biasa yang tidak mendukung ${...}.",
      },
      {
        question: "Mengapa escape character (\\) diperlukan di dalam string?",
        options: [
          "Agar string otomatis menjadi huruf kapital semua",
          "Agar karakter khusus seperti tanda kutip tidak menutup string terlalu awal",
          "Untuk mengubah string menjadi angka",
          "Untuk menghapus spasi di awal teks",
        ],
        correctAnswer: 1,
        explanation: "Backslash memberi tahu JavaScript bahwa karakter sesudahnya adalah bagian teks, bukan penutup string. Fungsinya bukan mengubah huruf atau tipe data.",
      },
      {
        question: "Apa yang dicetak oleh console.log(`2 + 3 = ${2 + 3}`);?",
        options: ["2 + 3 = 5", "2 + 3 = ${2 + 3}", "2 + 3 = 23", "5"],
        correctAnswer: 0,
        explanation: "Ekspresi di dalam ${...} dihitung lebih dulu menjadi 5, lalu disisipkan ke teks di sekitarnya.",
      },
      {
        question: "Jika const nama = \"Sari\";, ekspresi mana yang menghasilkan teks Halo, Sari!?",
        options: ["\"Halo, ${nama}!\"", "`Halo, {nama}!`", "`Halo, ${nama}!`", "'Halo, $nama!'"],
        correctAnswer: 2,
        explanation: "Interpolasi hanya bekerja pada template literal dengan backtick dan bentuk ${nama}. Kutip biasa atau tanda yang kurang lengkap mencetak teks apa adanya.",
      },
    ],
  },
  {
    id: 6,
    title: "06. Operasi String",
    desc: "Menggabungkan string, menghitung panjang teks, dan manipulasi dasar string.",
    videoId: "ZIOd5UNl5NU",
    starterCode: `<!DOCTYPE html>
<html>
<body>
  <script>
    const depan = "Belajar";
    const belakang = "Coding";
    const gabungan = depan + " " + belakang;
    console.log(gabungan, "Panjang:", gabungan.length);
  </script>
</body>
</html>`,
    summaryBlocks: [
      {
        heading: "Operasi Dasar String",
        points: [
          "Penggabungan string dapat memakai operator + atau template literal.",
          "Properti .length mengembalikan jumlah karakter pada string.",
        ],
      },
    ],
    quiz: [
      {
        question: "Properti apa yang digunakan untuk mengetahui panjang karakter sebuah string?",
        options: [".size", ".length", ".count", ".len"],
        correctAnswer: 1,
        explanation: "Properti .length mengembalikan jumlah karakter pada string. .size, .count, dan .len tidak tersedia pada string JavaScript.",
      },
      {
        question: "Apa hasil dari \"Hai \" + \"JS\"?",
        options: ["\"Hai JS\"", "\"HaiJS\"", "3", "NaN"],
        correctAnswer: 0,
        explanation: "Operator + menyambung dua string, dan spasi setelah Hai ikut terbawa. Hasilnya \"Hai JS\", bukan angka.",
      },
      {
        question: "Apa yang terjadi jika string \"10\" ditambah dengan angka 5 menggunakan operator +?",
        options: [
          "Menghasilkan angka 15",
          "Selalu menimbulkan error",
          "Menghasilkan undefined",
          "Menghasilkan penggabungan string \"105\"",
        ],
        correctAnswer: 3,
        explanation: "Jika salah satu operand string, operator + menggabungkan teks, sehingga angka 5 diubah menjadi \"5\" dan hasilnya \"105\".",
      },
      {
        question: "Apa yang dicetak oleh console.log(\"Belajar JS\".length);?",
        options: ["9", "8", "10", "2"],
        correctAnswer: 2,
        explanation: "Spasi juga dihitung sebagai karakter. Belajar (7) + spasi (1) + JS (2) = 10.",
      },
      {
        question: "Apa istilah untuk menggabungkan dua string dengan operator +?",
        options: ["Iterasi", "Konkatenasi", "Deklarasi", "Enkripsi"],
        correctAnswer: 1,
        explanation: "Menyambung string disebut konkatenasi (concatenation). Iterasi berarti perulangan, deklarasi berarti membuat variabel, dan enkripsi berarti penyandian data.",
      },
    ],
  },
  {
    id: 7,
    title: "07. Tipe Data Number",
    desc: "Mengenal bilangan bulat, desimal, dan nilai numerik khusus di JavaScript.",
    videoId: "z0qNnwardGg",
    starterCode: `<!DOCTYPE html>
<html>
<body>
  <script>
    const bulat = 10;
    const desimal = 3.5;
    console.log(bulat + desimal);
  </script>
</body>
</html>`,
    summaryBlocks: [
      {
        heading: "Number di JavaScript",
        points: [
          "JavaScript merepresentasikan bilangan bulat maupun desimal sebagai tipe number.",
          "Perhatikan ketelitian operasi desimal pada floating-point.",
        ],
      },
    ],
    quiz: [
      {
        question: "Bagaimana JavaScript memperlakukan angka 10 dan 3.5?",
        options: [
          "10 bertipe int dan 3.5 bertipe string",
          "Keduanya bertipe boolean",
          "10 bertipe float dan 3.5 bertipe char",
          "Keduanya bertipe number",
        ],
        correctAnswer: 3,
        explanation: "JavaScript tidak membedakan bilangan bulat dan desimal, keduanya bertipe number. Tipe int, float, dan char tidak ada sebagai tipe terpisah.",
      },
      {
        question: "Berapakah hasil dari 10 + 3.5?",
        options: ["103.5", "13", "13.5", "Error"],
        correctAnswer: 2,
        explanation: "Keduanya number, jadi operator + menjumlahkan dan hasilnya 13.5. Penggabungan string seperti 103.5 hanya terjadi bila ada string.",
      },
      {
        question: "Apa hasil dari typeof 42?",
        options: ["\"number\"", "\"integer\"", "\"float\"", "\"digit\""],
        correctAnswer: 0,
        explanation: "Semua angka, bulat maupun desimal, bertipe number. Nama integer, float, dan digit bukan hasil typeof.",
      },
      {
        question: "Apa yang dicetak oleh console.log(7 / 2);?",
        options: ["3", "3.5", "4", "Error"],
        correctAnswer: 1,
        explanation: "Pembagian di JavaScript menghasilkan bilangan desimal apa adanya, tanpa pembulatan otomatis, sehingga 7 / 2 = 3.5.",
      },
      {
        question: "Mengapa 0.1 + 0.2 tidak tepat sama dengan 0.3 di JavaScript?",
        options: [
          "JavaScript tidak dapat menjumlahkan bilangan desimal",
          "Tanda titik membuat angka berubah menjadi string",
          "Operator + hanya berlaku untuk bilangan bulat",
          "Bilangan desimal disimpan sebagai floating-point sehingga ada pembulatan kecil",
        ],
        correctAnswer: 3,
        explanation: "Bilangan desimal disimpan dalam format floating-point sehingga sebagian nilai hanya mendekati nilai sebenarnya. Hasilnya 0.30000000000000004, tetapi tetap bertipe number.",
      },
    ],
  },
  {
    id: 8,
    title: "08. Boolean",
    desc: "Memahami nilai logika true dan false serta kondisi truthy/falsy.",
    videoId: "R9YSWHhR1T8",
    starterCode: `<!DOCTYPE html>
<html>
<body>
  <script>
    const lulus = true;
    const remidi = false;
    console.log("Lulus:", lulus, "| Remidi:", remidi);
  </script>
</body>
</html>`,
    summaryBlocks: [
      {
        heading: "Nilai Boolean",
        points: [
          "Boolean hanya memiliki dua nilai: true atau false.",
          "Sering dihasilkan dari perbandingan dan dipakai pada percabangan.",
        ],
      },
    ],
    quiz: [
      {
        question: "Apa saja nilai yang dimiliki tipe data boolean?",
        options: ["true dan false", "0 dan 1 saja", "ya dan tidak", "null dan NaN"],
        correctAnswer: 0,
        explanation: "Boolean hanya punya dua nilai, yaitu true dan false. Angka 0 dan 1, kata ya dan tidak, serta null dan NaN bukan nilai boolean.",
      },
      {
        question: "Apa hasil dari typeof true?",
        options: ["\"logic\"", "\"boolean\"", "\"string\"", "\"number\""],
        correctAnswer: 1,
        explanation: "true adalah nilai bertipe boolean, jadi typeof mengembalikan \"boolean\". Tidak ada tipe bernama logic.",
      },
      {
        question: "Di mana nilai boolean paling sering digunakan?",
        options: [
          "Menentukan warna latar CSS secara langsung",
          "Menyimpan paragraf panjang",
          "Kondisi percabangan, perulangan, dan ekspresi logika",
          "Menggantikan tag HTML",
        ],
        correctAnswer: 2,
        explanation: "Boolean dipakai untuk memutuskan apakah suatu blok kode dijalankan, seperti pada if dan perulangan. Menyimpan teks atau mengatur warna bukan tugasnya.",
      },
      {
        question: "Apa hasil dari Boolean(0)?",
        options: ["true", "0", "undefined", "false"],
        correctAnswer: 3,
        explanation: "Angka 0 termasuk nilai falsy, sehingga Boolean(0) menghasilkan false.",
      },
      {
        question: "Variabel mana yang paling tepat bertipe boolean?",
        options: [
          "sudahLogin, yang bernilai true atau false",
          "namaLengkap, yang berisi nama siswa",
          "totalHarga, yang berisi angka 150000",
          "alamat, yang berisi teks alamat rumah",
        ],
        correctAnswer: 0,
        explanation: "Boolean cocok untuk keadaan ya atau tidak, seperti status sudah login. Nama, harga, dan alamat lebih tepat disimpan sebagai string atau number.",
      },
    ],
  },
  {
    id: 9,
    title: "09. NaN dan Undefined",
    desc: "Membedakan nilai NaN (Not-a-Number) dan undefined.",
    videoId: "ZnrE2Vt5-sw",
    starterCode: `<!DOCTYPE html>
<html>
<body>
  <script>
    let belumDiisi;
    const hasilSalah = "abc" * 2;
    console.log("undefined:", belumDiisi);
    console.log("NaN:", hasilSalah);
  </script>
</body>
</html>`,
    summaryBlocks: [
      {
        heading: "NaN vs Undefined",
        points: [
          "undefined muncul ketika variabel belum diberi nilai.",
          "NaN (Not-a-Number) muncul saat operasi angka menghasilkan nilai bukan angka valid.",
        ],
      },
    ],
    quiz: [
      {
        question: "Kapan nilai undefined biasanya muncul?",
        options: [
          "Pembagian dengan nol selalu menghasilkan undefined",
          "String digabung dengan angka",
          "Variabel dideklarasikan tetapi belum diberi nilai",
          "Kondisi if bernilai benar",
        ],
        correctAnswer: 2,
        explanation: "Variabel yang dideklarasikan tanpa nilai awal otomatis berisi undefined. Menggabung string dan angka menghasilkan string, dan if yang benar tidak memengaruhi nilai variabel.",
      },
      {
        question: "Apa kepanjangan dari NaN dalam JavaScript?",
        options: ["Not-a-Number", "Null-and-None", "New-Array-Node", "Number-as-Name"],
        correctAnswer: 0,
        explanation: "NaN adalah singkatan dari Not-a-Number, yaitu hasil operasi angka yang tidak valid. Ketiga pilihan lain adalah singkatan karangan.",
      },
      {
        question: "Apa hasil dari \"halo\" * 3?",
        options: ["\"halohalohalo\"", "NaN", "3", "false"],
        correctAnswer: 1,
        explanation: "Operator * hanya untuk angka, jadi \"halo\" dicoba diubah menjadi angka dan gagal sehingga hasilnya NaN. JavaScript tidak mengulang teks dengan operator *.",
      },
      {
        question: "Apa yang dicetak oleh let y; console.log(y);?",
        options: ["null", "0", "NaN", "undefined"],
        correctAnswer: 3,
        explanation: "Variabel y dideklarasikan tanpa nilai awal, sehingga isinya undefined. Nilai null harus ditulis secara eksplisit oleh programmer.",
      },
      {
        question: "Ekspresi mana yang menghasilkan NaN?",
        options: ["Number(\"25\")", "Number(true)", "Number(\"halo\")", "Number(\"0\")"],
        correctAnswer: 2,
        explanation: "Teks \"halo\" tidak bisa diubah menjadi angka, sehingga hasilnya NaN. Number(\"25\") menjadi 25, Number(true) menjadi 1, dan Number(\"0\") menjadi 0.",
      },
    ],
  },
  {
    id: 10,
    title: "10. Operasi Aritmatika",
    desc: "Menggunakan operator +, -, *, /, %, dan ** dalam perhitungan.",
    videoId: "WcZJfBa9NzY",
    starterCode: `<!DOCTYPE html>
<html>
<body>
  <script>
    const a = 10;
    const b = 3;
    console.log("Tambah:", a + b);
    console.log("Sisa bagi:", a % b);
  </script>
</body>
</html>`,
    summaryBlocks: [
      {
        heading: "Operator Aritmatika",
        points: [
          "Meliputi penjumlahan (+), pengurangan (-), perkalian (*), pembagian (/), modulus (%), dan pangkat (**).",
          "Modulus (%) menghasilkan sisa pembagian.",
        ],
      },
    ],
    quiz: [
      {
        question: "Berapakah hasil dari 10 % 3?",
        options: ["3", "1", "0", "10"],
        correctAnswer: 1,
        explanation: "Operator % menghasilkan sisa bagi. 10 dibagi 3 bernilai 3 dengan sisa 1.",
      },
      {
        question: "Operator mana yang digunakan untuk perpangkatan di JavaScript?",
        options: ["^", "%%", "//", "**"],
        correctAnswer: 3,
        explanation: "Perpangkatan memakai **, misalnya 2 ** 3. Simbol ^ di JavaScript adalah operator bitwise XOR, bukan pangkat.",
      },
      {
        question: "Berapakah hasil dari 2 ** 3?",
        options: ["6", "9", "8", "5"],
        correctAnswer: 2,
        explanation: "2 ** 3 berarti 2 dipangkatkan 3, yaitu 2 x 2 x 2 = 8. Hasil 6 muncul bila salah memakai perkalian.",
      },
      {
        question: "Apa yang dicetak oleh console.log(2 + 3 * 4);?",
        options: ["14", "20", "24", "9"],
        correctAnswer: 0,
        explanation: "Perkalian dikerjakan lebih dulu daripada penjumlahan, jadi 3 * 4 = 12 lalu 2 + 12 = 14.",
      },
      {
        question: "Ekspresi mana yang tepat untuk memeriksa apakah bilangan n adalah bilangan genap?",
        options: ["n / 2 === 0", "n * 2 === 0", "n ** 2 === 0", "n % 2 === 0"],
        correctAnswer: 3,
        explanation: "Bilangan genap habis dibagi 2, sehingga sisa baginya (n % 2) bernilai 0. Ketiga ekspresi lain tidak mengukur sisa bagi.",
      },
    ],
  },
  {
    id: 11,
    title: "11. Operasi Logika",
    desc: "Menggabungkan kondisi dengan AND (&&), OR (||), dan NOT (!).",
    videoId: "lKEBGOw4oOc",
    starterCode: `<!DOCTYPE html>
<html>
<body>
  <script>
    const punyaAkun = true;
    const aktif = true;
    console.log("Bisa masuk:", punyaAkun && aktif);
  </script>
</body>
</html>`,
    summaryBlocks: [
      {
        heading: "Operator Logika",
        points: [
          "&& (AND) bernilai true jika semua kondisi terpenuhi.",
          "|| (OR) bernilai true jika minimal satu kondisi terpenuhi.",
          "! (NOT) membalikkan nilai boolean.",
        ],
      },
    ],
    quiz: [
      {
        question: "Operator logika mana yang membalikkan nilai true menjadi false?",
        options: ["!", "&&", "||", "==="],
        correctAnswer: 0,
        explanation: "Operator ! (NOT) membalik nilai boolean, sehingga !true menjadi false. && dan || menggabungkan dua kondisi, sedangkan === membandingkan nilai.",
      },
      {
        question: "Kapan ekspresi A && B bernilai true?",
        options: [
          "Jika salah satu saja bernilai true",
          "Jika A dan B keduanya bernilai false",
          "Jika A dan B keduanya bernilai true",
          "Selalu bernilai true",
        ],
        correctAnswer: 2,
        explanation: "Operator && (AND) hanya bernilai true bila semua kondisinya true. Kalau cukup salah satu yang true, itu sifat operator ||.",
      },
      {
        question: "Apa hasil dari true || false?",
        options: ["false", "undefined", "0", "true"],
        correctAnswer: 3,
        explanation: "Operator || (OR) bernilai true bila minimal satu sisi true. Karena sisi kiri sudah true, hasilnya true.",
      },
      {
        question: "Apa yang dicetak oleh console.log(5 > 3 && 2 > 4);?",
        options: ["true", "false", "undefined", "NaN"],
        correctAnswer: 1,
        explanation: "5 > 3 bernilai true, tetapi 2 > 4 bernilai false. Operator && butuh keduanya true, jadi hasilnya false.",
      },
      {
        question: "Diskon berlaku jika siswa anggota klub ATAU membeli lebih dari 3 buku. Operator apa yang menghubungkan kedua syarat itu?",
        options: ["||", "&&", "!", "%"],
        correctAnswer: 0,
        explanation: "Kata ATAU berarti cukup salah satu syarat terpenuhi, yaitu operator || (OR). Operator && mensyaratkan keduanya terpenuhi.",
      },
    ],
  },
  {
    id: 12,
    title: "12. Operasi Komparasi",
    desc: "Membandingkan nilai dengan ==, ===, !=, !==, >, <, >=, dan <=.",
    videoId: "_N4XwkuuPYk",
    starterCode: `<!DOCTYPE html>
<html>
<body>
  <script>
    console.log(5 === "5");
    console.log(10 > 5);
  </script>
</body>
</html>`,
    summaryBlocks: [
      {
        heading: "Perbandingan Ketat vs Longgar",
        points: [
          "=== memeriksa nilai sekaligus tipe data (lebih disarankan).",
          "== melakukan konversi tipe otomatis sebelum membandingkan.",
        ],
      },
    ],
    quiz: [
      {
        question: "Apa hasil dari ekspresi 5 === \"5\"?",
        options: ["true", "undefined", "NaN", "false"],
        correctAnswer: 3,
        explanation: "Operator === membandingkan nilai sekaligus tipe. 5 bertipe number dan \"5\" bertipe string, sehingga hasilnya false.",
      },
      {
        question: "Apa perbedaan utama antara === dan ==?",
        options: [
          "=== hanya bisa dipakai untuk angka",
          "=== membandingkan nilai dan tipe data tanpa konversi tipe otomatis",
          "== selalu menghasilkan false",
          "Tidak ada perbedaan sama sekali",
        ],
        correctAnswer: 1,
        explanation: "=== (strict) memeriksa nilai dan tipe tanpa konversi, sedangkan == mengubah tipe otomatis sebelum membandingkan. Keduanya bisa dipakai untuk berbagai tipe data.",
      },
      {
        question: "Apa hasil dari 10 >= 10?",
        options: ["true", "false", "NaN", "undefined"],
        correctAnswer: 0,
        explanation: "Operator >= bernilai true bila nilai kiri lebih besar atau sama dengan nilai kanan. 10 sama dengan 10, jadi hasilnya true.",
      },
      {
        question: "Apa hasil dari \"5\" == 5?",
        options: ["false", "NaN", "true", "Error"],
        correctAnswer: 2,
        explanation: "Operator == mengubah tipe secara otomatis sebelum membandingkan, sehingga \"5\" dianggap sama dengan 5. Dengan === hasilnya false.",
      },
      {
        question: "Operator mana yang berarti tidak sama dengan secara ketat (nilai dan tipe)?",
        options: ["!=", "!==", "<>", "=!"],
        correctAnswer: 1,
        explanation: "!== adalah kebalikan dari ===, yaitu memeriksa ketidaksamaan nilai atau tipe. != melakukan konversi tipe, sedangkan <> dan =! bukan operator perbandingan JavaScript.",
      },
    ],
  },
  {
    id: 13,
    title: "13. IF Statement (Percabangan)",
    desc: "Menjalankan blok kode tertentu ketika kondisi bernilai benar.",
    videoId: "YyXMM1IATcE",
    starterCode: `<!DOCTYPE html>
<html>
<body>
  <script>
    const nilai = 85;
    if (nilai >= 75) {
      console.log("Lulus!");
    }
  </script>
</body>
</html>`,
    summaryBlocks: [
      {
        heading: "Percabangan if",
        points: [
          "Blok di dalam if dijalankan hanya jika kondisi bernilai truthy/true.",
          "Dapat dipasangkan dengan else untuk kondisi alternatif.",
        ],
      },
    ],
    quiz: [
      {
        question: "Kapan blok kode di dalam if (kondisi) dijalankan?",
        options: [
          "Setiap kali halaman di-refresh tanpa syarat",
          "Hanya saat terjadi error",
          "Saat kondisi bernilai true",
          "Saat kondisi bernilai false",
        ],
        correctAnswer: 2,
        explanation: "Blok if hanya berjalan bila kondisinya bernilai true (atau truthy). Kalau kondisinya false, blok itu dilewati.",
      },
      {
        question: "Blok else berfungsi untuk apa dalam percabangan if-else?",
        options: [
          "Dijalankan ketika kondisi if bernilai false",
          "Menghentikan program secara paksa",
          "Mendeklarasikan variabel baru",
          "Mengulang loop sebanyak 10 kali",
        ],
        correctAnswer: 0,
        explanation: "else adalah jalur alternatif yang berjalan bila kondisi if tidak terpenuhi. Blok ini tidak menghentikan program dan tidak membuat perulangan.",
      },
      {
        question: "Jika nilai = 60 dan aturan lulus adalah nilai >= 75 pada if (nilai >= 75) { ... } else { ... }, bagian mana yang jalan?",
        options: ["Blok if", "Keduanya bersamaan", "Tidak ada yang jalan", "Blok else"],
        correctAnswer: 3,
        explanation: "60 >= 75 bernilai false, jadi blok if dilewati dan blok else yang dijalankan. Hanya satu blok yang berjalan dalam sekali percabangan.",
      },
      {
        question: "Apa yang dicetak oleh if (3 > 5) { console.log(\"A\"); } else { console.log(\"B\"); }?",
        options: ["A", "B", "A lalu B", "Tidak ada yang dicetak"],
        correctAnswer: 1,
        explanation: "3 > 5 bernilai false, jadi blok if dilewati dan blok else mencetak B.",
      },
      {
        question: "Pada if (kondisi) { ... }, apa fungsi tanda kurung kurawal { }?",
        options: [
          "Membungkus blok kode yang dijalankan jika kondisi terpenuhi",
          "Menuliskan kondisi yang akan diperiksa",
          "Menandai bagian kode sebagai komentar",
          "Memberi nama pada variabel baru",
        ],
        correctAnswer: 0,
        explanation: "Kurung kurawal membatasi blok perintah yang berjalan ketika kondisi benar. Kondisinya sendiri ditulis di dalam tanda kurung biasa ( ).",
      },
      {
        question: "Perhatikan pseudocode: JIKA nilai >= 75 MAKA TAMPILKAN \"Lulus\" SELAIN ITU TAMPILKAN \"Remedial\". Jika nilai = 70, apa yang ditampilkan?",
        options: [
          "Lulus",
          "Remedial",
          "Lulus lalu Remedial",
          "Tidak ada yang ditampilkan",
        ],
        correctAnswer: 1,
        explanation: "70 >= 75 bernilai salah, sehingga jalur SELAIN ITU yang dikerjakan dan yang tampil hanya \"Remedial\". Hanya satu dari dua jalur yang dijalankan.",
        topic: "notasi",
      },
      {
        question: "Manakah terjemahan JavaScript yang tepat dari pseudocode: JIKA nilai >= 75 MAKA TAMPILKAN \"Lulus\" SELAIN ITU TAMPILKAN \"Remedial\"?",
        options: [
          "if (nilai >= 75) { console.log(\"Lulus\"); } else { console.log(\"Remedial\"); }",
          "if (nilai > 75) { console.log(\"Lulus\"); } else { console.log(\"Remedial\"); }",
          "if (nilai >= 75) { console.log(\"Remedial\"); } else { console.log(\"Lulus\"); }",
          "if (nilai = 75) { console.log(\"Lulus\"); } else { console.log(\"Remedial\"); }",
        ],
        correctAnswer: 0,
        explanation: "Kondisi \">= 75\" diterjemahkan apa adanya, dan jalur MAKA menjadi blok if sedangkan SELAIN ITU menjadi else. Pilihan lain mengubah batas (> 75), menukar hasil, atau memakai = (penugasan) sebagai pengganti perbandingan.",
        topic: "notasi",
      },
    ],
  },
  {
    id: 14,
    title: "14. Else IF & Switch Case",
    desc: "Menangani banyak kondisi percabangan dengan else if dan switch.",
    videoId: "HLVPLIhP_SA",
    starterCode: `<!DOCTYPE html>
<html>
<body>
  <script>
    const hari = "Senin";
    switch (hari) {
      case "Senin":
        console.log("Awal pekan!");
        break;
      default:
        console.log("Hari biasa.");
    }
  </script>
</body>
</html>`,
    summaryBlocks: [
      {
        heading: "else if dan switch",
        points: [
          "else if cocok untuk mengecek beberapa rentang atau kondisi berurutan.",
          "switch cocok untuk pencocokan nilai pasti dengan keyword break.",
        ],
      },
    ],
    quiz: [
      {
        question: "Keyword apa yang umumnya digunakan agar eksekusi tidak berlanjut ke case berikutnya pada switch?",
        options: ["stop", "break", "exit", "skip"],
        correctAnswer: 1,
        explanation: "break mengakhiri switch setelah sebuah case selesai, sehingga kode tidak jatuh ke case di bawahnya. stop, exit, dan skip bukan keyword JavaScript.",
      },
      {
        question: "Kapan blok default pada switch dijalankan?",
        options: [
          "Selalu dijalankan sebelum semua case",
          "Hanya jika terjadi syntax error",
          "Saat nilai switch adalah undefined",
          "Jika tidak ada case yang cocok dengan nilai ekspresi",
        ],
        correctAnswer: 3,
        explanation: "default berfungsi sebagai cadangan ketika tidak ada case yang cocok. Blok ini tidak dijalankan lebih dulu dan tidak berkaitan dengan syntax error.",
      },
      {
        question: "Struktur apa yang paling cocok untuk mengecek rentang nilai seperti nilai >= 90, >= 80, atau >= 70?",
        options: ["if / else if / else", "hanya break", "operator typeof", "tag <title>"],
        correctAnswer: 0,
        explanation: "Rentang nilai butuh perbandingan seperti >= yang berurutan, cocok dengan if / else if / else. switch lebih cocok untuk mencocokkan nilai yang pasti.",
      },
      {
        question: "Dengan n = 85, apa yang dicetak oleh if (n >= 90) { console.log(\"Sangat Baik\"); } else if (n >= 80) { console.log(\"Baik\"); } else { console.log(\"Cukup\"); }?",
        options: ["Sangat Baik", "Cukup", "Baik", "Tidak mencetak apa pun"],
        correctAnswer: 2,
        explanation: "Kondisi diperiksa berurutan. 85 >= 90 salah, lalu 85 >= 80 benar, jadi \"Baik\" dicetak dan sisanya dilewati.",
      },
      {
        question: "Apa yang dicetak oleh const h = \"Rabu\"; switch (h) { case \"Senin\": console.log(\"A\"); break; default: console.log(\"B\"); }?",
        options: ["A", "A lalu B", "Tidak ada yang dicetak", "B"],
        correctAnswer: 3,
        explanation: "Nilai h adalah \"Rabu\" sehingga tidak cocok dengan case \"Senin\". Karena itu blok default yang berjalan dan mencetak B.",
      },
      {
        question: "Perhatikan pseudocode: JIKA nilai >= 85 MAKA predikat \u2190 \"A\" SELAIN ITU JIKA nilai >= 70 MAKA predikat \u2190 \"B\" SELAIN ITU predikat \u2190 \"C\". Jika nilai = 78, berapa predikatnya?",
        options: [
          "A",
          "B",
          "C",
          "A dan B",
        ],
        correctAnswer: 1,
        explanation: "78 >= 85 salah, lalu 78 >= 70 benar sehingga predikat menjadi \"B\" dan pemeriksaan berhenti di situ. Jalur SELAIN ITU terakhir tidak dikerjakan.",
        topic: "notasi",
      },
      {
        question: "Pada flowchart else if, nilai 90 memenuhi kondisi nilai >= 85 sekaligus nilai >= 70. Mengapa hasilnya tetap \"A\"?",
        options: [
          "Kondisi diperiksa dari atas, jalur Ya yang pertama langsung dikerjakan dan sisanya dilewati",
          "Semua jalur Ya dikerjakan, lalu hasil terbesar dipilih",
          "Flowchart selalu memilih jalur yang berada di sebelah kanan",
          "Nilai 90 dibulatkan dulu menjadi 85",
        ],
        correctAnswer: 0,
        explanation: "Percabangan bertingkat memeriksa kondisi berurutan dan berhenti pada jalur pertama yang benar. Karena itu urutan kondisi penting: yang paling ketat ditaruh paling atas.",
        topic: "notasi",
      },
    ],
  },
  {
    id: 15,
    title: "15. Ternary Operator",
    desc: "Menulis percabangan sederhana secara ringkas dengan kondisi ? benar : salah.",
    videoId: "T_b1vofBgfk",
    starterCode: `<!DOCTYPE html>
<html>
<body>
  <script>
    const skor = 80;
    const status = skor >= 75 ? "Tuntas" : "Belum Tuntas";
    console.log(status);
  </script>
</body>
</html>`,
    summaryBlocks: [
      {
        heading: "Sintaks Ternary Operator",
        points: [
          "Format: kondisi ? ekspresiJikaBenar : ekspresiJikaSalah.",
          "Cocok untuk keputusan singkat yang mengembalikan nilai.",
        ],
      },
    ],
    quiz: [
      {
        question: "Bagaimana urutan penulisan ternary operator yang benar?",
        options: [
          "kondisi ? nilaiJikaBenar : nilaiJikaSalah",
          "kondisi : nilaiJikaBenar ? nilaiJikaSalah",
          "? kondisi : nilaiJikaBenar",
          "if kondisi ? nilaiJikaBenar",
        ],
        correctAnswer: 0,
        explanation: "Ternary ditulis kondisi dulu, lalu tanda ?, nilai jika benar, tanda :, dan nilai jika salah. Urutan lain bukan sintaks yang valid.",
      },
      {
        question: "Jika umur = 17, apa hasil dari umur >= 18 ? \"Dewasa\" : \"Remaja\"?",
        options: ["\"Dewasa\"", "true", "\"Remaja\"", "undefined"],
        correctAnswer: 2,
        explanation: "17 >= 18 bernilai false, sehingga ternary mengambil nilai setelah tanda titik dua, yaitu \"Remaja\".",
      },
      {
        question: "Kapan ternary operator paling nyaman digunakan?",
        options: [
          "Untuk menggantikan perulangan array ratusan baris",
          "Untuk percabangan singkat yang menentukan satu nilai secara ringkas",
          "Untuk membuat koneksi database",
          "Untuk memuat file CSS eksternal",
        ],
        correctAnswer: 1,
        explanation: "Ternary cocok untuk keputusan sederhana yang menghasilkan satu nilai dalam satu baris. Ia tidak dipakai untuk perulangan, koneksi database, atau memuat CSS.",
      },
      {
        question: "Apa yang dicetak oleh console.log(10 > 5 ? \"Ya\" : \"Tidak\");?",
        options: ["Tidak", "true", "undefined", "Ya"],
        correctAnswer: 3,
        explanation: "10 > 5 bernilai true, jadi ternary mengembalikan nilai sebelum tanda titik dua, yaitu \"Ya\".",
      },
      {
        question: "Mengapa operator ? : disebut ternary?",
        options: [
          "Karena hanya boleh dipakai tiga kali dalam satu file",
          "Karena hasilnya selalu berupa tiga nilai berbeda",
          "Karena memakai tiga bagian: kondisi, nilai jika benar, dan nilai jika salah",
          "Karena harus ditulis dalam tiga baris",
        ],
        correctAnswer: 2,
        explanation: "Ternary berarti tiga operand, yaitu kondisi, nilai untuk kasus benar, dan nilai untuk kasus salah. Jumlah pemakaian dan jumlah baris tidak dibatasi.",
      },
    ],
  },
];