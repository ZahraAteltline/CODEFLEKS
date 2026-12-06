// Membuat ulang aturan validasi bab: node src/tools/gen-lessons.mjs (jalankan dari folder frontend).
// Hasil: src/data/lessonGuides.js (tugas + petunjuk) dan src/tools/lesson_specs.go (salin ke backend/database/).
// Tidak memerlukan vite: materi dimuat langsung oleh Node.
import { createHash } from "crypto";
import { readFileSync, writeFileSync, unlinkSync } from "fs";
import { pathToFileURL } from "url";
import { resolve } from "path";

const H = ["h1","h2","h3","h4","h5","h6","p"];
// r: must_have (tag wajib ada), plus (tambah N tag dari kode awal), plusTotal, contains (teks wajib, spasi diabaikan),
// any ([[alternatif...], label]), count ([teks, minimal, label]),
// re ([[pola regex, label, minimal]]) untuk kode JavaScript (level 5-6); komentar kode diabaikan server.
// Pola regex dijalankan Go (RE2): tanpa lookahead/lookbehind. Gunakan \x60 untuk tanda backtick.
const SPEC = {
1: {
 1: { task: "Ubah judul <h1> menjadi nama kamu sendiri dan tambahkan paragraf baru!", hint: "Ganti teks di dalam <h1>, lalu tambahkan <p>Paragraf baruku</p> di bawahnya.", r: { must_have: ["h1"], plus: { p: 1 } } },
 2: { task: "Tambahkan minimal satu heading atau paragraf baru di dalam tag <body>.", hint: "Contoh: tambahkan <p>Halo, ini paragraf baru.</p> sebelum </body>.", r: { plusTotal: { tags: H, n: 1 } } },
 3: { task: "Periksa struktur <head>, <title>, dan <body>, lalu ubah teks pada tag <title>.", hint: "Ubah tulisan di antara <title> dan </title>.", r: { must_have: ["title", "body"] } },
 4: { task: "Buat tingkatan heading dari <h1> sampai <h6> serta gunakan tag <b> dan <i>.", hint: "Tulis <h1>..</h1> sampai <h6>..</h6>, lalu <b>tebal</b> dan <i>miring</i>.", r: { must_have: ["h1","h2","h3","h4","h5","h6","b","i"] } },
 5: { task: "Buat teks bergaris bawah (<u>), angka pangkat (<sup>), dan rumus kimia (<sub>).", hint: "Contoh: <u>garis</u>, x<sup>2</sup>, H<sub>2</sub>O.", r: { must_have: ["u","sup","sub"] } },
 6: { task: "Tambahkan tag <br> untuk baris baru dan <hr> untuk garis pemisah horizontal.", hint: "Tulis <br> di tengah kalimat dan <hr> di antara dua paragraf.", r: { must_have: ["br","hr"] } },
 7: { task: "Gunakan tag <strong>, <em>, <blockquote>, dan <q> untuk teks dan kutipan.", hint: "Contoh: <blockquote>Kutipan panjang</blockquote> dan <q>kutipan pendek</q>.", r: { must_have: ["strong","em","blockquote","q"] } },
 8: { task: "Praktikkan tag singkatan <abbr>, coret <del>, dan sisip <ins>.", hint: "Contoh: <abbr title=\"HyperText\">HT</abbr>, <del>lama</del>, <ins>baru</ins>.", r: { must_have: ["abbr","del","ins"] } },
},
2: {
 1: { task: "Buat tag <a> dengan atribut href untuk menguji tautan halaman web.", hint: "Contoh: <a href=\"https://example.com\">Klik di sini</a>.", r: { must_have: ["a"], contains: [["href=", "Ada atribut href"]] } },
 2: { task: "Tambahkan atribut target pada tautan, misalnya target=\"_blank\" agar terbuka di tab baru.", hint: "Contoh: <a href=\"...\" target=\"_blank\">Buka</a>.", r: { must_have: ["a"], contains: [["target=", "Ada atribut target"]] } },
 3: { task: "Tambahkan atribut title atau id pada elemen paragraf.", hint: "Contoh: <p id=\"intro\" title=\"Pengantar\">Teks</p>.", r: { must_have: ["p"], any: [[["title=", "id="], "Paragraf memakai atribut title atau id"]] } },
 4: { task: "Tambahkan satu baris <tr> baru dengan sel <td> di dalam tabel.", hint: "Contoh: <tr><td>Data A</td><td>Data B</td></tr>.", r: { must_have: ["table","th","td"], plus: { tr: 1 } } },
 5: { task: "Tambahkan satu elemen <input> baru pada form.", hint: "Contoh: <input type=\"text\" placeholder=\"Nama\">.", r: { must_have: ["form","input","button"], plus: { input: 1 } } },
 6: { task: "Ubah atribut src gambar dan atur ukurannya dengan width atau height.", hint: "Contoh: <img src=\"gambar.jpg\" width=\"200\" alt=\"Deskripsi\">.", r: { must_have: ["img"], contains: [["src=", "Ada atribut src"]], any: [[["width", "height"], "Ukuran gambar diatur (width atau height)"]] } },
 7: { task: "Pastikan atribut controls terpasang pada <video>.", hint: "Tulis <video controls> ... </video>.", r: { must_have: ["video","source"], contains: [["controls", "Video memakai atribut controls"]] } },
 8: { task: "Pasang <audio controls> untuk memutar berkas suara.", hint: "Tulis <audio controls><source src=\"...\"></audio>.", r: { must_have: ["audio","source"], contains: [["controls", "Audio memakai atribut controls"]] } },
},
3: {
 1: { task: "Ubah warna teks pada tag <h1> menjadi warna favoritmu!", hint: "Tambahkan style=\"color: blue;\" pada <h1>.", r: { must_have: ["h1"], contains: [["color:", "Ada pengaturan warna (color)"]] } },
 2: { task: "Tambahkan atribut style langsung pada tag untuk mengubah ukuran font dan warna.", hint: "Contoh: <h1 style=\"color: red; font-size: 40px;\">.", r: { contains: [["style=", "Ada atribut style"], ["font-size:", "Ada font-size"], ["color:", "Ada color"]] } },
 3: { task: "Tambahkan aturan di dalam <style> untuk mengubah warna latar belakang.", hint: "Contoh: body { background-color: lightyellow; }.", r: { must_have: ["style","h1"], contains: [["background", "Ada pengaturan background"]] } },
 4: { task: "Periksa tautan <link> ke file CSS eksternal, lalu ubah elemen yang diberi style.", hint: "Pastikan <link rel=\"stylesheet\" href=\"...\"> tetap ada di <head>.", r: { must_have: ["link","h1"] } },
 5: { task: "Buat selector baru untuk elemen <p> dan beri warna berbeda.", hint: "Contoh: p { color: green; } di dalam <style>.", r: { must_have: ["style","p"], contains: [["p{", "Ada selector untuk elemen p"], ["color:", "Ada color"]] } },
 6: { task: "Buat dua aturan color pada elemen yang sama, lalu amati mana yang dipakai.", hint: "Contoh: p { color: red; color: blue; } atau dua selector untuk p.", r: { must_have: ["p"], count: [["color:", 2, "Ada minimal 2 aturan color"]] } },
 7: { task: "Ubah warna teks pada elemen induk (div) dan amati pewarisannya ke elemen anak.", hint: "Contoh: div { color: purple; } lalu lihat teks <p> di dalamnya.", r: { must_have: ["div","p"], contains: [["color:", "Ada color pada elemen induk"]] } },
 8: { task: "Ubah kode warna HEX atau RGB pada elemen heading.", hint: "Contoh: h1 { color: #e83d08; } atau rgb(232, 61, 8).", r: { must_have: ["h1"], any: [[["#", "rgb("], "Warna memakai kode HEX atau RGB"]] } },
 9: { task: "Ubah tingkat transparansi (alpha) memakai format RGBA.", hint: "Contoh: background-color: rgba(255, 0, 0, 0.5);", r: { contains: [["rgba(", "Memakai format rgba()"]] } },
 10: { task: "Ubah font-family, font-weight, dan tambahkan text-decoration underline.", hint: "Contoh: p { font-family: Georgia; font-weight: bold; text-decoration: underline; }", r: { contains: [["font-family:", "Ada font-family"], ["font-weight:", "Ada font-weight"], ["text-decoration:underline", "Ada text-decoration: underline"]] } },
 11: { task: "Atur text-align center, text-transform uppercase, dan efek a:hover.", hint: "Contoh: h1 { text-align: center; text-transform: uppercase; } a:hover { color: red; }", r: { contains: [["text-align:center", "Ada text-align: center"], ["text-transform:uppercase", "Ada text-transform: uppercase"], ["a:hover", "Ada efek a:hover"]] } },
},
4: {
 1: { task: "Ubah width dan height kotak, lalu atur overflow menjadi hidden atau scroll.", hint: "Contoh: div { width: 200px; height: 100px; overflow: scroll; }", r: { contains: [["width:", "Ada width"], ["height:", "Ada height"]], any: [[["overflow:hidden", "overflow:scroll", "overflow:auto"], "overflow diatur hidden, scroll, atau auto"]] } },
 2: { task: "Ubah ukuran padding dan margin pada kotak untuk melihat perubahan jaraknya.", hint: "Contoh: div { padding: 20px; margin: 30px; }", r: { contains: [["padding:", "Ada padding"], ["margin:", "Ada margin"]] } },
 3: { task: "Ubah ketebalan border, ganti style menjadi dashed atau dotted, dan sesuaikan warnanya.", hint: "Contoh: border: 3px dashed orange;", r: { any: [[["dashed", "dotted"], "Border bergaya dashed atau dotted"]] } },
 4: { task: "Sesuaikan nilai padding untuk memperbesar ruang kosong di dalam elemen.", hint: "Contoh: padding: 30px;", r: { contains: [["padding:", "Ada padding"]] } },
 5: { task: "Atur margin untuk mengubah jarak antar elemen.", hint: "Contoh: margin-bottom: 40px;", r: { any: [[["margin:", "margin-bottom:", "margin-top:"], "Ada pengaturan margin"]] } },
 6: { task: "Ubah nilai display elemen menjadi block, inline, inline-block, atau none.", hint: "Contoh: span { display: block; }", r: { any: [[["display:block", "display:inline", "display:inline-block", "display:none"], "display diatur (block, inline, inline-block, atau none)"]] } },
 7: { task: "Ubah list-style-type menjadi circle, square, decimal, atau none.", hint: "Contoh: ul { list-style-type: square; }", r: { must_have: ["ul","li"], any: [[["list-style-type:circle", "list-style-type:square", "list-style-type:decimal", "list-style-type:none"], "list-style-type diatur"]] } },
 8: { task: "Atur border-collapse dan padding pada sel tabel.", hint: "Contoh: table { border-collapse: collapse; } td { padding: 10px; }", r: { must_have: ["table"], contains: [["border-collapse:", "Ada border-collapse"], ["padding:", "Ada padding"]] } },
 9: { task: "Atur width, padding, border, dan border-radius pada input form.", hint: "Contoh: input { width: 100%; padding: 8px; border-radius: 6px; }", r: { must_have: ["form","input"], contains: [["width:", "Ada width"], ["padding:", "Ada padding"], ["border-radius:", "Ada border-radius"]] } },
 10: { task: "Buat tata letak grid dengan display: grid, grid-template-columns, dan gap.", hint: "Contoh: .grid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 10px; }", r: { contains: [["display:grid", "Memakai display: grid"], ["grid-template-columns:", "Ada grid-template-columns"], ["gap:", "Ada gap"]] } },
},
5: {
 1: { task: "Tambahkan satu console.log() baru berisi pesanmu sendiri di dalam tag <script>.", hint: "Contoh: console.log(\"Halo, ini pesanku!\"); tepat di bawah console.log yang sudah ada.", r: { must_have: ["script"], re: [[String.raw`console\.log\s*\(`, "Ada minimal 2 pemanggilan console.log()", 2]] } },
 2: { task: "Tambahkan tag <script> kedua yang berisi console.log() baru.", hint: "Tulis <script>console.log(\"Script kedua\");</script> sebelum </body>.", r: { must_have: ["script"], plus: { script: 1 }, re: [[String.raw`console\.log\s*\(`, "Ada minimal 2 pemanggilan console.log()", 2]] } },
 3: { task: "Tambahkan satu variabel baru memakai let atau const, lalu tampilkan dengan console.log().", hint: "Contoh: let kota = \"Bandung\"; console.log(kota);", r: { must_have: ["script"], re: [[String.raw`\b(let|const)\s+\w+`, "Ada minimal 3 variabel let/const", 3], [String.raw`console\.log\s*\(`, "Ada console.log() untuk menampilkan hasil", 1]] } },
 4: { task: "Tambahkan satu nilai baru (misalnya null atau undefined), lalu cek tipenya dengan typeof.", hint: "Contoh: const kosong = null; console.log(typeof kosong);", r: { must_have: ["script"], re: [[String.raw`\btypeof\b`, "Memakai typeof minimal 4 kali", 4]] } },
 5: { task: "Buat satu template literal baru memakai backtick dan ${...}, lalu tampilkan dengan console.log().", hint: "Contoh: const sapa = `Halo, ${bahasa}!`; console.log(sapa);", r: { must_have: ["script"], re: [[String.raw`\x60[^\x60]*\$\{[^}]+\}[^\x60]*\x60`, "Ada minimal 2 template literal dengan ${...}", 2]] } },
 6: { task: "Buat string baru dari gabungan kata dengan operator +, lalu tampilkan panjangnya dengan .length.", hint: "Contoh: const sapaan = \"Halo\" + \" \" + \"Dunia\"; console.log(sapaan.length);", r: { must_have: ["script"], re: [[String.raw`\bconst\s+\w+`, "Ada string baru (minimal 4 const)", 4], [String.raw`\.length\b`, "Menampilkan .length minimal 2 kali", 2]] } },
 7: { task: "Tambahkan satu operasi baru pada bilangan (misalnya pengurangan atau perkalian) lalu tampilkan hasilnya.", hint: "Contoh: console.log(bulat * desimal); atau console.log(bulat - desimal);", r: { must_have: ["script"], re: [[String.raw`console\.log\s*\(`, "Ada minimal 2 console.log()", 2], [String.raw`\w\s*[-*/]\s*[\w.]`, "Ada operasi hitung baru (-, * atau /)", 1]] } },
 8: { task: "Buat satu variabel boolean baru bernilai true atau false, lalu tampilkan dengan console.log().", hint: "Contoh: const hadir = true; console.log(\"Hadir:\", hadir);", r: { must_have: ["script"], re: [[String.raw`\b(let|const|var)\s+\w+\s*=\s*(true|false)\b`, "Ada minimal 3 variabel boolean (true/false)", 3]] } },
 9: { task: "Periksa nilai NaN dengan isNaN() lalu tampilkan hasilnya.", hint: "Contoh: console.log(isNaN(hasilSalah));", r: { must_have: ["script"], re: [[String.raw`\b(Number\.)?isNaN\s*\(`, "Memakai isNaN()", 1]] } },
 10: { task: "Tambahkan operasi perkalian (*), pembagian (/), atau pangkat (**) lalu tampilkan hasilnya.", hint: "Contoh: console.log(\"Kali:\", a * b); atau console.log(\"Pangkat:\", a ** 2);", r: { must_have: ["script"], re: [[String.raw`\w\s*(\*\*|\*|/)\s*\w`, "Memakai operator * , / atau **", 1]] } },
 11: { task: "Tambahkan kondisi baru memakai operator || (OR) atau ! (NOT) lalu tampilkan hasilnya.", hint: "Contoh: console.log(\"Salah satu aktif:\", punyaAkun || aktif); atau console.log(!aktif);", r: { must_have: ["script"], re: [[String.raw`(?m)\|\||(^|[^<\w])!\s*[A-Za-z_(]`, "Memakai operator || atau !", 1]] } },
 12: { task: "Tambahkan perbandingan baru memakai !==, <=, atau >= lalu tampilkan hasilnya.", hint: "Contoh: console.log(5 !== 3); atau console.log(7 >= 7);", r: { must_have: ["script"], re: [[String.raw`console\.log\s*\(`, "Ada minimal 3 console.log()", 3], [String.raw`!==|<=|>=`, "Memakai operator !==, <= atau >=", 1]] } },
 13: { task: "Tambahkan blok else untuk menampilkan pesan lain saat nilai di bawah 75, lalu coba ubah nilainya.", hint: "Contoh: } else { console.log(\"Belum lulus\"); }", r: { must_have: ["script"], re: [[String.raw`\bif\s*\(`, "Ada percabangan if", 1], [String.raw`\belse\s*\{`, "Ada blok else", 1]] } },
 14: { task: "Tambahkan satu case baru lengkap dengan break pada switch, misalnya case \"Selasa\".", hint: "Contoh: case \"Selasa\": console.log(\"Hari kedua\"); break;", r: { must_have: ["script"], re: [[String.raw`\bcase\b`, "Ada minimal 2 case", 2], [String.raw`\bbreak\b`, "Ada minimal 2 break", 2]] } },
 15: { task: "Tulis satu ternary operator baru, misalnya untuk menentukan \"Genap\" atau \"Ganjil\".", hint: "Contoh: const jenis = angka % 2 === 0 ? \"Genap\" : \"Ganjil\";", r: { must_have: ["script"], re: [[String.raw`\?\s*[^:?\n]+:`, "Ada minimal 2 ternary (kondisi ? benar : salah)", 2]] } },
},
6: {
 1: { task: "Ubah salah satu elemen array lewat indeksnya, lalu tampilkan array tersebut dengan console.log() baru.", hint: "Contoh: bahasa[1] = \"React\"; console.log(bahasa);", r: { must_have: ["script"], re: [[String.raw`\w+\[\s*\d+\s*\]\s*=[^=]`, "Mengubah elemen lewat indeks (mis. bahasa[1] = ...)", 1], [String.raw`console\.log\s*\(`, "Ada minimal 3 console.log()", 3]] } },
 2: { task: "Tambahkan satu pemanggilan join(), slice(), atau splice() baru dengan argumen berbeda.", hint: "Contoh: console.log(\"Slice 2:\", hari.slice(0, 2));", r: { must_have: ["script"], re: [[String.raw`\.(join|slice|splice)\s*\(`, "Memakai join/slice/splice minimal 4 kali", 4]] } },
 3: { task: "Tambahkan method array baru: push(), pop(), shift(), unshift(), atau find().", hint: "Contoh: angka.push(6); console.log(angka);", r: { must_have: ["script"], re: [[String.raw`\.(push|pop|shift|unshift|find)\s*\(`, "Memakai push/pop/shift/unshift/find", 1]] } },
 4: { task: "Ubah perulangan for agar menghitung mundur dari 5 sampai 1.", hint: "Contoh: for (let i = 5; i >= 1; i--) { ... }", r: { must_have: ["script"], re: [[String.raw`\bfor\s*\(`, "Ada perulangan for", 1], [String.raw`\w\s*--|--\s*\w|-=\s*\d`, "Nilai dikurangi tiap putaran (i-- atau -=)", 1]] } },
 5: { task: "Tambahkan perulangan while kedua yang menghitung mundur dari 5 sampai 1.", hint: "Contoh: let mundur = 5; while (mundur >= 1) { console.log(mundur); mundur--; }", r: { must_have: ["script"], re: [[String.raw`\bwhile\s*\(`, "Ada minimal 2 perulangan while", 2], [String.raw`\w\s*--|--\s*\w|-=\s*\d`, "Nilai dikurangi tiap putaran", 1]] } },
 6: { task: "Tambahkan perulangan do...while kedua yang pasti berjalan minimal satu kali.", hint: "Contoh: let n = 0; do { console.log(n); n++; } while (n < 3);", r: { must_have: ["script"], re: [[String.raw`\bdo\s*\{`, "Ada minimal 2 perulangan do...while", 2]] } },
 7: { task: "Tambahkan satu elemen baru ke array daftar (jadi minimal 6 elemen) dan pertahankan continue atau break.", hint: "Contoh: const daftar = [10, 20, 30, 40, 50, 60];", r: { must_have: ["script"], re: [[String.raw`daftar\s*=\s*\[(\s*[^,\]]+,){5,}\s*[^,\]]+\]`, "Array daftar berisi minimal 6 elemen", 1], [String.raw`\b(continue|break)\b`, "Masih memakai continue atau break", 1]] } },
 8: { task: "Buat satu fungsi baru dan panggil fungsi tersebut di bawahnya.", hint: "Contoh: function pamit() { console.log(\"Sampai jumpa!\"); } pamit();", r: { must_have: ["script"], re: [[String.raw`\bfunction\s+\w+\s*\(`, "Ada minimal 2 function", 2]] } },
 9: { task: "Buat satu fungsi baru dengan dua parameter, lalu panggil dengan dua argumen.", hint: "Contoh: function jumlah(a, b) { console.log(a + b); } jumlah(2, 3);", r: { must_have: ["script"], re: [[String.raw`\bfunction\s+\w+\s*\([^)]*,[^)]*\)`, "Ada minimal 2 function dengan dua parameter", 2]] } },
 10: { task: "Buat satu fungsi baru yang mengembalikan nilai dengan return, lalu simpan hasilnya ke variabel.", hint: "Contoh: function keliling(s) { return 4 * s; } const k = keliling(5);", r: { must_have: ["script"], re: [[String.raw`\breturn\b`, "Ada minimal 2 return", 2]] } },
 11: { task: "Tambahkan satu variabel lokal baru di dalam fungsi, lalu tampilkan dengan console.log().", hint: "Contoh: di dalam cekScope() tulis const rahasia = \"lokal\"; console.log(rahasia);", r: { must_have: ["script"], re: [[String.raw`\b(let|const|var)\s+\w+`, "Ada minimal 3 variabel", 3], [String.raw`console\.log\s*\(`, "Ada minimal 3 console.log()", 3]] } },
 12: { task: "Tambahkan satu function expression baru (const nama = function ...) lalu panggil.", hint: "Contoh: const bagi = function (a, b) { return a / b; }; console.log(bagi(8, 2));", r: { must_have: ["script"], re: [[String.raw`\b(const|let|var)\s+\w+\s*=\s*function\s*\(`, "Ada minimal 2 function expression", 2]] } },
},
};

// Memuat src/levels.js langsung lewat Node: impor bertipe "./data/xxx" diberi ekstensi .js pada berkas sementara.
const levelsSrc = readFileSync("src/levels.js", "utf8").replace(/from "(\.\/data\/[^"]+)"/g, (_, p) => `from "${p}.js"`);
writeFileSync("src/.levels.tmp.mjs", levelsSrc);
const { levelLessons } = await import(pathToFileURL(resolve("src/.levels.tmp.mjs")).href);
unlinkSync("src/.levels.tmp.mjs");
const norm = (s) => s.split(/\s+/).filter(Boolean).join(" ");
const count = (code, tag) => (code.match(new RegExp("<" + tag + "[\\s>/]", "gi")) || []).length;

const specs = []; const front = {};
for (const [lv, list] of Object.entries(levelLessons)) {
  front[lv] = {};
  for (const l of list) {
    const m = SPEC[lv]?.[l.id];
    if (!m) throw new Error(`Aturan belum ada: level ${lv} bab ${l.id}`);
    const code = l.starterCode || "";
    const r = { must_change: true, must_have: m.r.must_have || [] };
    if (m.r.plus) r.min_count = Object.fromEntries(Object.entries(m.r.plus).map(([t, n]) => [t, count(code, t) + n]));
    if (m.r.plusTotal) { const t = m.r.plusTotal; r.min_total = [{ tags: t.tags, n: t.tags.reduce((a, x) => a + count(code, x), 0) + t.n }]; }
    if (m.r.contains) r.contains = m.r.contains.map(([text, label]) => ({ text, label }));
    if (m.r.any) r.contains_any = m.r.any.map(([texts, label]) => ({ texts, label }));
    if (m.r.re) r.regex = m.r.re.map(([pattern, label, min]) => ({ pattern, label, min }));
    if (m.r.count) r.contains = [...(r.contains || []), ...m.r.count.map(([text, min, label]) => ({ text, min, label }))];
    const hash = createHash("sha1").update(norm(code)).digest("hex");
    specs.push({ level: Number(lv), no: l.id, title: l.title, hash, rules: JSON.stringify(r) });
    front[lv][l.id] = { task: m.task, hint: m.hint };
  }
}

const q = (s) => "`" + s.replace(/`/g, "` + \"`\" + `") + "`";
let go = `package database

// File ini dibuat otomatis dari materi di frontend (src/data/*.js) beserta aturan validasinya.
// Jangan diedit manual; ubah aturan lewat generator lalu buat ulang.

type lessonSpec struct {
	Level, No   int
	Title, Hash string
	Rules       string
}

var lessonSpecs = []lessonSpec{
`;
for (const s of specs) go += `\t{${s.level}, ${s.no}, ${JSON.stringify(s.title)}, "${s.hash}", ${q(s.rules)}},\n`;
go += "}\n";
writeFileSync("src/tools/lesson_specs.go", go);
writeFileSync("src/data/lessonGuides.js", `// Tugas praktik dan petunjuk setiap bab. Dibuat otomatis bersama aturan validasi di server.\nexport const lessonGuides = ${JSON.stringify(front, null, 2)};\n`);
console.log("bab:", specs.length);
