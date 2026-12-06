// Pemeriksa konten: node src/tools/check-content.mjs [--online]
//  - Format ID video (11 karakter), video kosong, video dipakai ganda
//  - Format judul bab ("NN. Judul"), ejaan "JavaScript"
//  - --online: cek tiap video ke YouTube (oEmbed) -> terdeteksi video dihapus/privat/tidak boleh disematkan
//    (butuh internet di komputer Anda; Node 18+)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const dir = path.dirname(fileURLToPath(import.meta.url));
const src = path.join(dir, "..");
const tmp = path.join(src, ".levels.check.mjs");
let code = fs.readFileSync(path.join(src, "levels.js"), "utf8").replace(/from "(\.\/data\/[^"]+)"/g, 'from "$1.js"');
fs.writeFileSync(tmp, code);
const { levelLessons } = await import(pathToFileURL(tmp).href);
fs.unlinkSync(tmp);

const online = process.argv.includes("--online");
let problems = 0;
const warn = (m) => { problems++; console.log("✖ " + m); };
const seen = new Map();
const items = [];

for (const [lv, list] of Object.entries(levelLessons)) {
  for (const ch of list) {
    const where = `L${lv} bab ${ch.id} (${ch.title})`;
    if (!/^\d\d\. \S/.test(ch.title)) warn(`${where}: judul harus berformat "NN. Judul"`);
    if (/javascript/.test(ch.title) && !/JavaScript/.test(ch.title)) warn(`${where}: tulis "JavaScript"`);
    if (!ch.videoId) { warn(`${where}: videoId kosong`); continue; }
    if (!/^[\w-]{11}$/.test(ch.videoId)) warn(`${where}: videoId "${ch.videoId}" bukan 11 karakter`);
    if (seen.has(ch.videoId)) warn(`${where}: video sama dengan ${seen.get(ch.videoId)}`);
    else seen.set(ch.videoId, where);
    items.push({ where, id: ch.videoId });
  }
}

if (online) {
  for (const { where, id } of items) {
    try {
      const r = await fetch(`https://www.youtube.com/oembed?format=json&url=https://www.youtube.com/watch?v=${id}`);
      if (r.status === 200) { const j = await r.json(); console.log(`✔ ${where}: ${j.title}`); }
      else warn(`${where}: YouTube membalas ${r.status} (dihapus / privat / tidak boleh disematkan) -> ${id}`);
    } catch (e) { warn(`${where}: gagal cek (${e.message})`); }
  }
}
console.log(problems ? `\n${problems} masalah ditemukan.` : "\nSemua pemeriksaan lolos.");
process.exit(problems ? 1 : 0);
