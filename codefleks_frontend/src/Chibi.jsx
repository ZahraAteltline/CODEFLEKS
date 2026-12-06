import { useEffect, useRef, useState } from "react";
import "./Chibi.css";

// Tiga maskot chibi: HTML (level 1-2), CSS (level 3-4), JavaScript (level 5-6)
export const CHIBI = {
  html: { src: "/chibi-html.webp", name: "HTML", alt: "Maskot chibi HTML" },
  css: { src: "/chibi-css.webp", name: "CSS", alt: "Maskot chibi CSS" },
  js: { src: "/chibi-js.webp", name: "JavaScript", alt: "Maskot chibi JavaScript" },
};

export function chibiKindForLevel(levelNo) {
  const n = Number(levelNo);
  if (n >= 5) return "js";
  if (n >= 3) return "css";
  return "html";
}

// Kalimat semangat yang muncul bergantian saat chibi diketuk
const CHEERS = [
  "Ayo semangat! 💪",
  "Satu bab lagi, pasti bisa!",
  "Salah itu bagian dari belajar ✨",
  "Hebat, terus lanjut ya!",
  "Coba lagi pelan-pelan, kamu bisa!",
];

/**
 * Chibi interaktif.
 *  - melayang pelan, bergoyang saat kursor diarahkan, melompat saat diketuk
 *  - gelembung `tip` tampil saat hover/fokus; saat diketuk muncul kalimat semangat
 *  mood: "idle" (melayang) | "cheer" (melompat terus) | "sleep" (abu-abu, terkunci)
 */
export function Chibi({
  kind = "html",
  size = 96,
  mood = "idle",
  tip = "",
  side = "right", // sisi gelembung: right | left | top
  decorative = false,
  className = "",
}) {
  const data = CHIBI[kind] || CHIBI.html;
  const [hop, setHop] = useState(false);
  const [open, setOpen] = useState(false);
  const [say, setSay] = useState("");
  const timer = useRef(null);
  const sayCount = useRef(0);

  useEffect(() => () => clearTimeout(timer.current), []);

  function handleClick(e) {
    e.stopPropagation();
    setHop(true);
    setSay(CHEERS[sayCount.current++ % CHEERS.length]);
    setOpen(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setHop(false);
      setSay("");
      setOpen(false);
    }, 1800);
  }

  const text = say || tip;
  const img = (
    <img src={data.src} alt={decorative ? "" : data.alt} draggable={false} loading="lazy" />
  );

  return (
    <span
      className={`cb cb-${mood} cb-${side} ${hop ? "cb-hop" : ""} ${open ? "cb-open" : ""} ${className}`}
      style={{ "--cb-size": `${size}px` }}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => !say && setOpen(false)}
    >
      {decorative ? (
        <span className="cb-btn" aria-hidden="true">{img}</span>
      ) : (
        <button
          type="button"
          className="cb-btn"
          aria-label={`${data.alt}: ketuk untuk disapa`}
          onClick={handleClick}
          onFocus={() => setOpen(true)}
          onBlur={() => setOpen(false)}
        >
          {img}
        </button>
      )}
      {text && !decorative && (
        <span className="cb-bubble" role="status">
          {text}
        </span>
      )}
      {mood === "sleep" && <span className="cb-zzz" aria-hidden="true">💤</span>}
    </span>
  );
}

// Chibi kecil di header halaman playground, sapaannya mengikuti tampilan yang sedang dibuka
const VIEW_TIPS = {
  list: "Pilih bab yang mau kamu pelajari!",
  menu: "Selesaikan 3 langkah: video, kode, kuis!",
  material: "Tonton videonya sampai selesai ya 🎬",
  editor: "Ayo coba ketik kodenya sendiri! ⌨️",
  quiz: "Tenang, kamu pasti bisa! 🍀",
  result: "Lihat hasilmu di sini!",
};

export function PageChibi({ levelNo, view = "menu", mood = "idle" }) {
  return (
    <Chibi
      kind={chibiKindForLevel(levelNo)}
      size={84}
      mood={mood}
      tip={VIEW_TIPS[view] || ""}
      side="right"
      className="cb-page"
    />
  );
}
