// Pemeriksa notasi algoritma: node src/tools/check-algo.mjs
//  1. Flowchart: semua simbol, titik belok panah, dan label harus berada di dalam kanvas (margin >= 6px),
//     dan teks simbol harus muat (perkiraan lebar huruf 12.5px tebal).
//  2. Klaim BK-3 (pseudocode): setiap bab yang diberi label BK-3 harus punya catatan algoritma
//     dan minimal 2 soal kuis bertanda topic: "notasi".
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const dir = path.dirname(fileURLToPath(import.meta.url));
const src = path.join(dir, "..");
const { algorithmNotes } = await import(pathToFileURL(path.join(src, "data/algorithmNotes.js")).href);
const { chapterCP } = await import(pathToFileURL(path.join(src, "data/cpMapping.js")).href);

// levels.js memakai impor tanpa ekstensi, jadi tiap berkas pelajaran diimpor langsung
const lessonFiles = { 5: "javaBasicLessons.js", 6: "javaAdvancedLessons.js" };

let problems = 0;
const warn = (m) => { problems++; console.log("✖ " + m); };
const MARGIN = 6;
const CHAR_W = 6.4; // perkiraan lebar rata-rata huruf (px) untuk font 600 12.5px

const dims = (n) => (n.t === "dec" ? { w: n.w || 150, h: 70 } : { w: n.w || 160, h: 40 });
const anchor = (n, s) => {
  const { w, h } = dims(n);
  return s === "t" ? [n.x, n.y - h / 2] : s === "b" ? [n.x, n.y + h / 2] : s === "l" ? [n.x - w / 2, n.y] : [n.x + w / 2, n.y];
};

for (const [lv, chapters] of Object.entries(algorithmNotes)) {
  for (const [ch, note] of Object.entries(chapters)) {
    const where = `L${lv} bab ${ch} (${note.title})`;
    const f = note.flow;
    if (!f) continue;
    const byId = Object.fromEntries(f.nodes.map((n) => [n.id, n]));
    const inside = (x, y, what) => {
      if (x < MARGIN || x > f.w - MARGIN || y < MARGIN || y > f.h - MARGIN)
        warn(`${where}: ${what} (${x},${y}) di luar kanvas ${f.w}x${f.h}`);
    };
    for (const n of f.nodes) {
      const { w, h } = dims(n);
      inside(n.x - w / 2, n.y - h / 2, `simbol "${n.text}" sisi kiri-atas`);
      inside(n.x + w / 2, n.y + h / 2, `simbol "${n.text}" sisi kanan-bawah`);
      const usable = n.t === "dec" ? w * 0.6 : n.t === "io" ? w - 30 : w - 16;
      if (n.text.length * CHAR_W > usable)
        warn(`${where}: teks "${n.text}" (~${Math.round(n.text.length * CHAR_W)}px) mungkin tidak muat di simbol selebar ${w}px`);
    }
    for (const e of f.edges) {
      const pts = [anchor(byId[e.from], e.fs || "b"), ...(e.via || []), anchor(byId[e.to], e.ts || "t")];
      pts.forEach(([x, y]) => inside(x, y, `panah ${e.from}->${e.to}`));
    }
  }
}

// Klaim BK-3 vs bukti di kuis
for (const [lv, file] of Object.entries(lessonFiles)) {
  const text = fs.readFileSync(path.join(src, "data", file), "utf8");
  const blocks = text.split(/\r?\n  \{\r?\n    id: /).slice(1);
  for (const b of blocks) {
    const id = Number(b.match(/^(\d+),/)[1]);
    if (!chapterCP(Number(lv), id).includes("BK-3")) continue;
    const where = `L${lv} bab ${id}`;
    if (!algorithmNotes[lv]?.[id]) warn(`${where}: berlabel BK-3 tetapi tidak punya catatan algoritma`);
    const n = (b.match(/topic: "notasi"/g) || []).length;
    if (n < 2) warn(`${where}: berlabel BK-3 tetapi hanya ${n} soal bertopik notasi (minimal 2)`);
    else console.log(`✔ ${where}: ${n} soal notasi`);
  }
}

console.log(problems ? `\n${problems} masalah ditemukan.` : "\nSemua pemeriksaan lolos.");
process.exit(problems ? 1 : 0);
