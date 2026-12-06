import { useState, useEffect, useRef } from "react";
import "./PlaygroundPage.css";
import { lessonGuides } from "./data/lessonGuides";
import { Chibi, PageChibi, chibiKindForLevel } from "./Chibi";
import AlgorithmNote from "./AlgorithmNote";
import { LevelGoalBox, ChapterGoalCard, CpTags } from "./Objectives";
import { getAlgorithmNote } from "./data/algorithmNotes";
import { getObjective } from "./data/learningObjectives";

// ===== Konsol JavaScript (Level 5-6) =====
// Kode <script> siswa dijalankan sungguhan di Web Worker (terpisah dari halaman, tanpa akses DOM).
// Worker dihentikan otomatis bila berjalan terlalu lama, jadi perulangan tak berujung tidak membekukan halaman.
const WORKER_SRC = `
const fmt = (v, top) => {
  if (typeof v === "string") return top ? v : "'" + v + "'";
  if (typeof v === "function") return "[Function: " + (v.name || "anonymous") + "]";
  if (v === null || v === undefined || typeof v !== "object") return String(v);
  try {
    if (Array.isArray(v)) return v.length ? "[ " + v.map((x) => fmt(x, false)).join(", ") + " ]" : "[]";
    return JSON.stringify(v);
  } catch (e) {
    return String(v);
  }
};
let sent = 0;
const push = (type, args) => {
  if (++sent > 200) return; // batasi jumlah baris agar halaman tidak kebanjiran pesan
  postMessage({ kind: "line", type, text: args.map((a) => fmt(a, true)).join(" ") });
};
console.log = (...a) => push("log", a);
console.info = (...a) => push("log", a);
console.debug = (...a) => push("log", a);
console.warn = (...a) => push("warn", a);
console.error = (...a) => push("error", a);
self.alert = (m) => push("log", ["[alert] " + m]);
self.onmessage = (e) => {
  try {
    (0, eval)(e.data);
  } catch (err) {
    push("error", [err && err.name ? err.name + ": " + err.message : String(err)]);
  }
  postMessage({ kind: "done" });
};
`;

const MAX_CONSOLE_LINES = 200;
const RUN_TIMEOUT_MS = 1500;

function runJs(code) {
  return new Promise((resolve) => {
    const doc = new DOMParser().parseFromString(code, "text/html");
    const scripts = [...doc.querySelectorAll("script")]
      .filter((el) => !el.getAttribute("src"))
      .map((el) => el.textContent);
    if (scripts.length === 0) {
      resolve({ lines: [], noScript: true });
      return;
    }

    const url = URL.createObjectURL(new Blob([WORKER_SRC], { type: "text/javascript" }));
    const worker = new Worker(url);
    const lines = [];
    let finished = false;

    const finish = (extra) => {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      worker.terminate();
      URL.revokeObjectURL(url);
      resolve({ lines, ...extra });
    };
    const timer = setTimeout(() => finish({ timeout: true }), RUN_TIMEOUT_MS);

    worker.onmessage = (event) => {
      if (event.data.kind === "line") {
        if (lines.length < MAX_CONSOLE_LINES) lines.push(event.data);
      } else {
        finish({});
      }
    };
    worker.onerror = (event) => {
      lines.push({ type: "error", text: event.message || "Terjadi kesalahan saat menjalankan kode." });
      finish({});
    };
    worker.postMessage(scripts.join("\n;\n"));
  });
}

const CONSOLE_COLORS = { log: "#4ade80", warn: "#fbbf24", error: "#f87171" };

function JsConsole({ code }) {
  const [out, setOut] = useState({ lines: [] });

  // Jalankan ulang otomatis sesaat setelah siswa berhenti mengetik
  useEffect(() => {
    let cancelled = false;
    const timer = setTimeout(async () => {
      const result = await runJs(code);
      if (!cancelled) setOut(result);
    }, 400);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [code]);

  const usesDom = out.lines.some((l) => /(document|window) is not defined/.test(l.text));

  return (
    <div
      className="js-console"
      role="log"
      aria-live="polite"
      style={{
        height: "100%",
        overflow: "auto",
        padding: "16px",
        backgroundColor: "#0f172a",
        fontFamily: "'Fira Code', monospace",
        fontSize: "0.85rem",
        lineHeight: "1.6",
        whiteSpace: "pre-wrap",
        wordBreak: "break-word",
      }}
    >
      {out.lines.length === 0 && !out.timeout && (
        <span style={{ color: "#94a3b8" }}>
          {out.noScript
            ? "// Tidak ada kode di dalam tag <script>."
            : "// Hasil console.log() akan tampil di sini."}
        </span>
      )}
      {out.lines.map((line, i) => (
        <div key={i} style={{ color: CONSOLE_COLORS[line.type] || CONSOLE_COLORS.log }}>
          {line.type === "error" ? "✖ " : line.type === "warn" ? "⚠ " : "› "}
          {line.text}
        </div>
      ))}
      {usesDom && (
        <div style={{ color: "#94a3b8", marginTop: "6px" }}>
          ℹ Di level ini hasil ditampilkan lewat console.log(); akses ke halaman (document/window)
          belum tersedia.
        </div>
      )}
      {out.timeout && (
        <div style={{ color: "#fbbf24", marginTop: "6px" }}>
          ⏱ Kode berjalan terlalu lama dan dihentikan. Periksa perulangan yang tidak berhenti.
        </div>
      )}
    </div>
  );
}

function formatTime(seconds) {
  const safe = Number.isFinite(seconds) && seconds > 0 ? Math.floor(seconds) : 0;
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

// PlaygroundPage sekarang menerima props 'lessonsData' agar bisa dinamis (HTML, CSS, atau JavaScript)
// Acak urutan (Fisher-Yates)
function shuffleArray(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Salinan soal dengan urutan opsi diacak. correctAnswer disesuaikan ke posisi baru,
// sehingga posisi kunci jawaban berbeda di setiap percobaan.
function buildQuizItems(quiz) {
  return (quiz || []).map((q) => {
    const order = shuffleArray(q.options.map((_, i) => i));
    return {
      question: q.question,
      options: order.map((i) => q.options[i]),
      correctAnswer: order.indexOf(q.correctAnswer),
      explanation: q.explanation || "",
    };
  });
}

function readStore(key) {
  const empty = { progress: {}, drafts: {} };
  if (!key) return empty;
  try {
    const raw = JSON.parse(localStorage.getItem(key) || "null");
    if (raw && typeof raw === "object")
      return { progress: raw.progress || {}, drafts: raw.drafts || {} };
  } catch {
    // penyimpanan tidak tersedia / rusak: mulai dari kosong
  }
  return empty;
}

export default function PlaygroundPage({
  lessonTitle,
  navigate,
  lessonsData,
  levelNo,
  completedIds = [],
  onCheck,
  onComplete,
  storageKey = "",
}) {
  const isJsLevel = Number(levelNo) >= 5;

  const [selectedSub, setSelectedSub] = useState(null);

  // State untuk mengatur halaman aktif di dalam bab:
  // "menu" | "material" | "playground" | "quiz" | "result"
  const [currentView, setCurrentView] = useState("menu");

  // Storage Progres per Bab: { [subLessonId]: { video: bool, code: bool, quiz: bool } }
  // Progres & draf (kode, jawaban kuis) disimpan di browser agar tidak hilang saat muat ulang
  const saved0 = useRef(null);
  if (saved0.current === null) saved0.current = readStore(storageKey);
  const draftsRef = useRef(saved0.current.drafts);
  const [subProgress, setSubProgress] = useState(saved0.current.progress);

  // State Aktivitas Detail Bab
  const [htmlCode, setHtmlCode] = useState("");
  // Kode dinilai server lewat tombol "Periksa Kode"; verifiedCode = kode terakhir yang lulus
  const [verifiedCode, setVerifiedCode] = useState(null);
  const [checkResult, setCheckResult] = useState(null);
  const [checking, setChecking] = useState(false);
  const [checkError, setCheckError] = useState("");
  const [showHint, setShowHint] = useState(false);
  const [result, setResult] = useState(null);
  const [finishing, setFinishing] = useState(false);

  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState({});
  const [isQuizSubmitted, setIsQuizSubmitted] = useState(false);
  const [quizItems, setQuizItems] = useState([]);
  const [quizNotice, setQuizNotice] = useState("");
  const [isVideoWatched, setIsVideoWatched] = useState(false);
  const [videoError, setVideoError] = useState(false);

  // State timeline video YouTube
  const [playerReady, setPlayerReady] = useState(false);
  const [currentSec, setCurrentSec] = useState(0);
  const [durationSec, setDurationSec] = useState(0);

  const playerRef = useRef(null);
  const playerContainerRef = useRef(null);

  // Bab yang sudah tersimpan di server (selesai 100%) dianggap tuntas
  const alreadyDone = selectedSub ? completedIds.includes(selectedSub.id) : false;
  const codeVerified = verifiedCode !== null && verifiedCode === htmlCode;

  // Load YouTube Iframe API Script secara otomatis
  useEffect(() => {
    if (!window.YT) {
      const existingScript = document.querySelector(
        'script[src="https://www.youtube.com/iframe_api"]'
      );
      if (!existingScript) {
        const tag = document.createElement("script");
        tag.src = "https://www.youtube.com/iframe_api";
        const firstScriptTag = document.getElementsByTagName("script")[0];
        firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
      }
    }
  }, []);

  // Inisialisasi Player saat masuk ke halaman Material & Video
  useEffect(() => {
    setPlayerReady(false);
    setCurrentSec(0);
    setDurationSec(0);
    setVideoError(false);

    if (!selectedSub || currentView !== "material") {
      return;
    }
    // ID YouTube selalu 11 karakter. ID kosong/salah tidak dimuat ke player.
    if (!/^[\w-]{11}$/.test(selectedSub.videoId || "")) {
      setVideoError(true);
      return;
    }

    let cancelled = false;

    const initPlayer = () => {
      if (cancelled || !playerContainerRef.current || !window.YT || !window.YT.Player) {
        return;
      }

      playerContainerRef.current.innerHTML = "";
      const targetEl = document.createElement("div");
      playerContainerRef.current.appendChild(targetEl);

      playerRef.current = new window.YT.Player(targetEl, {
        videoId: selectedSub.videoId,
        width: "100%",
        height: "100%",
        playerVars: {
          controls: 1,
          rel: 0,
          enablejsapi: 1,
          modestbranding: 1,
          playsinline: 1,
        },
        events: {
          onReady: (event) => {
            if (cancelled) return;
            setPlayerReady(true);
            const total = event.target.getDuration ? event.target.getDuration() : 0;
            if (total > 0) setDurationSec(total);
          },
          onError: () => {
            // 2/5 = ID tidak valid atau error player, 100 = video dihapus/privat, 101/150 = pemilik melarang disematkan
            if (!cancelled) setVideoError(true);
          },
          onStateChange: (event) => {
            if (cancelled || !window.YT?.PlayerState) return;
            const state = event.data;
            if (state === window.YT.PlayerState.PLAYING) {
              const total = event.target.getDuration ? event.target.getDuration() : 0;
              if (total > 0) setDurationSec(total);
            } else if (state === window.YT.PlayerState.ENDED) {
              setIsVideoWatched(true);
              setSubProgress((prev) => ({
                ...prev,
                [selectedSub.id]: {
                  ...(prev[selectedSub.id] || {}),
                  video: true,
                },
              }));
            }
          },
        },
      });
    };

    if (window.YT && window.YT.Player) {
      initPlayer();
    } else {
      const prevCallback = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (typeof prevCallback === "function") prevCallback();
        initPlayer();
      };
    }

    const timer = setInterval(() => {
      const p = playerRef.current;
      if (!cancelled && p && typeof p.getCurrentTime === "function") {
        const nowSec = p.getCurrentTime() || 0;
        const totalSec = (typeof p.getDuration === "function" && p.getDuration()) || 0;
        setCurrentSec(nowSec);
        if (totalSec > 0) {
          setDurationSec(totalSec);
          if (nowSec / totalSec >= 0.9) {
            setIsVideoWatched(true);
          }
        }
      }
    }, 500);

    return () => {
      cancelled = true;
      clearInterval(timer);
      if (playerRef.current && typeof playerRef.current.destroy === "function") {
        try {
          playerRef.current.destroy();
        } catch {
          // Abaikan error saat cleanup player
        }
      }
      playerRef.current = null;
    };
  }, [selectedSub, currentView]);

  function handleSeekSlider(e) {
    const targetSec = Number(e.target.value);
    setCurrentSec(targetSec);
    const p = playerRef.current;
    if (p && playerReady && typeof p.seekTo === "function") {
      p.seekTo(targetSec, true);
    }
  }

  // Handler Pilih Sub Bab
  function handleSelectSubLesson(sub) {
    setSelectedSub(sub);
    const draft = draftsRef.current[sub.id];
    // Draf hanya dipakai bila soal kuis masih sama dengan yang tersimpan
    const draftQuizOk =
      draft && Array.isArray(draft.items) && draft.items.length === (sub.quiz || []).length;
    setHtmlCode(typeof draft?.code === "string" ? draft.code : sub.starterCode);
    setVerifiedCode(typeof draft?.verified === "string" ? draft.verified : null);
    setCheckResult(null);
    setCheckError("");
    setShowHint(false);
    setResult(null);
    setUserAnswers(draftQuizOk ? draft.answers || {} : {});
    setIsQuizSubmitted(draftQuizOk ? Boolean(draft.submitted) : false);
    setCurrentQuizIndex(draftQuizOk ? draft.qi || 0 : 0);
    setQuizItems(draftQuizOk ? draft.items : buildQuizItems(sub.quiz));
    setQuizNotice("");
    setCurrentView("menu");

    const saved = subProgress[sub.id] || {};
    setIsVideoWatched(saved.video || false);
  }

  // Simpan progres dan draf tiap ada perubahan
  useEffect(() => {
    if (!storageKey) return;
    if (selectedSub) {
      draftsRef.current[selectedSub.id] = {
        code: htmlCode,
        verified: verifiedCode,
        items: quizItems,
        answers: userAnswers,
        qi: currentQuizIndex,
        submitted: isQuizSubmitted,
      };
    }
    try {
      localStorage.setItem(
        storageKey,
        JSON.stringify({ progress: subProgress, drafts: draftsRef.current })
      );
    } catch {
      // penyimpanan penuh/diblokir: abaikan, aplikasi tetap berjalan
    }
  }, [storageKey, selectedSub, htmlCode, verifiedCode, quizItems, userAnswers,
      currentQuizIndex, isQuizSubmitted, subProgress]);

  // Simpan posisi (bab + tampilan) di alamat: #playground/<level>/<bab>/<tampilan>,
  // supaya muat ulang halaman kembali ke tempat yang sama.
  const startHash = useRef(window.location.hash);
  const restored = useRef(false);

  useEffect(() => {
    if (restored.current) return;
    restored.current = true;
    const [page, lv, subId, view] = startHash.current.replace(/^#\/?/, "").split("/");
    if (page !== "playground" || String(lv) !== String(levelNo) || !subId) return;
    const sub = lessonsData?.find((item) => String(item.id) === subId);
    if (!sub) return;
    handleSelectSubLesson(sub);
    if (["material", "playground", "quiz"].includes(view)) setCurrentView(view);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!restored.current) return;
    const tail = selectedSub
      ? `/${selectedSub.id}/${currentView === "result" ? "menu" : currentView}`
      : "";
    const target = `#playground/${levelNo}${tail}`;
    if (window.location.hash !== target) window.history.replaceState(null, "", target);
  }, [selectedSub, currentView, levelNo]);

  // Tracking Editor Kode
  function handleCodeChange(e) {
    setHtmlCode(e.target.value);
    setCheckResult(null);
  }

  // Periksa kode ke server: umpan balik per langkah (lulus / belum)
  async function handleCheckCode() {
    if (!htmlCode.trim()) {
      setCheckError("Tulis kode terlebih dahulu.");
      return;
    }
    setChecking(true);
    setCheckError("");
    try {
      const res = await onCheck(selectedSub.id, htmlCode);
      setCheckResult(res);
      setVerifiedCode(res.passed ? htmlCode : null);
    } catch (err) {
      setCheckError(err.message || "Gagal memeriksa kode.");
    } finally {
      setChecking(false);
    }
  }

  // Quiz Logic
  function handleSelectAnswer(optionIndex) {
    if (isQuizSubmitted) return;
    setQuizNotice("");
    setUserAnswers((prev) => ({
      ...prev,
      [currentQuizIndex]: optionIndex,
    }));
  }

  function countCorrect() {
    return quizItems.filter((q, index) => userAnswers[index] === q.correctAnswer).length;
  }

  function calculateScore() {
    if (quizItems.length === 0) return 0;
    return Math.round((countCorrect() / quizItems.length) * 100);
  }

  function handleSubmitQuiz() {
    const firstEmpty = quizItems.findIndex((_, index) => userAnswers[index] === undefined);
    if (firstEmpty !== -1) {
      setQuizNotice(
        `Soal nomor ${firstEmpty + 1} belum dijawab. Jawab semua soal dulu sebelum submit.`
      );
      setCurrentQuizIndex(firstEmpty);
      return;
    }
    setQuizNotice("");
    setIsQuizSubmitted(true);
  }

  function handleRetryQuiz() {
    setUserAnswers({});
    setIsQuizSubmitted(false);
    setCurrentQuizIndex(0);
    setQuizNotice("");
    setQuizItems(buildQuizItems(selectedSub.quiz));
  }

  // Perhitungan Persentase Progres per Bab
  function getSubLessonPercentage(subId) {
    if (completedIds.includes(subId)) return 100;
    const prog = subProgress[subId];
    if (!prog) return 0;

    let completedCount = 0;
    if (prog.video) completedCount++;
    if (prog.code) completedCount++;
    if (prog.quiz) completedCount++;

    return Math.round((completedCount / 3) * 100);
  }

  // Selesai Bab: server memeriksa ulang kode, lalu mencatat XP dan badge
  async function handleFinishLesson() {
    const videoOk = isVideoWatched || alreadyDone;
    const codeOk = codeVerified || alreadyDone;
    const quizOk = alreadyDone || (isQuizSubmitted && calculateScore() === 100);

    const items = [
      { label: "Tonton video pembelajaran sampai selesai", ok: videoOk },
      { label: "Kode lulus Periksa Kode di Code Editor", ok: codeOk },
      { label: "Jawab kuis dengan nilai sempurna (100%)", ok: quizOk },
    ];
    const percent = Math.round((items.filter((item) => item.ok).length / items.length) * 100);

    if (alreadyDone) {
      setResult({ ok: true, already: true, items, percent: 100 });
      setCurrentView("result");
      return;
    }

    setSubProgress((prev) => ({
      ...prev,
      [selectedSub.id]: { video: videoOk, code: codeOk, quiz: quizOk },
    }));

    if (percent < 100) {
      setResult({ ok: false, items, percent });
      setCurrentView("result");
      return;
    }

    setFinishing(true);
    try {
      const res = await onComplete(selectedSub.id, htmlCode);
      setResult({
        ok: true,
        already: res.already_done,
        xp: res.xp_earned,
        badge: res.new_badge,
        items,
        percent: 100,
      });
    } catch (err) {
      setResult({
        ok: false,
        error: err.message || "Gagal menyimpan progres. Coba lagi.",
        items,
        percent,
      });
    } finally {
      setFinishing(false);
    }
    setCurrentView("result");
  }

  // ================= 1. TAMPILAN DAFTAR SEMUA BAB =================
  if (!selectedSub) {
    return (
      <main className="page-content sublesson-container">
        <div className="playground-header">
          <PageChibi levelNo={levelNo} view="list" mood="idle" />
          <div>
            <span className="eyebrow">DOKUMEN MATERI</span>
            <h1>{lessonTitle || "Level Pembelajaran"}</h1>
            <p>Pilih bab materi di bawah untuk mulai belajar!</p>
          </div>
          <button className="btn-secondary" onClick={() => navigate("dashboard")}>
            Kembali ke Dashboard
          </button>
        </div>

        <LevelGoalBox level={levelNo} />

        <div className="sublesson-list">
          {lessonsData &&
            lessonsData.map((sub) => {
              const percent = getSubLessonPercentage(sub.id);
              const isDone = percent === 100;

              return (
                <div
                  key={sub.id}
                  className="sublesson-card"
                  onClick={() => handleSelectSubLesson(sub)}
                >
                  <div className={`sublesson-icon-box ${isDone ? "done" : "todo"}`}>
                    {isDone ? "✔" : "📄"}
                  </div>

                  <div className="sublesson-info">
                    <h3>{sub.title}</h3>
                    <p>{sub.desc}</p>
                    {getObjective(levelNo, sub.id) && (
                      <span className="sublesson-goal">
                        🎯 Mampu {getObjective(levelNo, sub.id).goal}
                        <CpTags level={levelNo} chapterId={sub.id} />
                      </span>
                    )}
                  </div>

                  <span className={`sublesson-progress-text ${isDone ? "done" : "todo"}`}>
                    {percent}%
                  </span>
                </div>
              );
            })}
        </div>
      </main>
    );
  }

  // ================= 2. TAMPILAN MENU UTAMA PER BAB =================
  // ================= HASIL & UMPAN BALIK BAB =================
  if (currentView === "result" && result) {
    const index = lessonsData.findIndex((item) => item.id === selectedSub.id);
    const nextSub = lessonsData[index + 1];

    return (
      <main className="page-content playground-container">
        <div className="playground-header">
          <PageChibi levelNo={levelNo} view="result" mood={result.ok ? "cheer" : "idle"} />
          <div>
            <span className="eyebrow">HASIL & UMPAN BALIK</span>
            <h1>{result.ok ? "Bab Selesai!" : "Belum Selesai"}</h1>
          </div>
        </div>

        <section className="section-box-full result-panel" aria-live="polite">
          <div className="result-chibi">
            <Chibi kind={chibiKindForLevel(levelNo)} size={150} mood={result.ok ? "cheer" : "idle"} side="top"
              tip={result.ok ? "Hebat banget! 🎉" : "Jangan menyerah, coba lagi ya!"} />
          </div>
          <h2>{selectedSub.title}</h2>

          {result.ok && !result.already && (
            <p>
              Selamat! Kamu mendapat <strong>+{result.xp} XP</strong>.
              {result.badge ? ` Badge baru: ${result.badge}` : ""}
            </p>
          )}
          {result.ok && getObjective(levelNo, selectedSub.id) && (
            <p className="result-goal">
              🎯 Tujuan tercapai: kamu mampu {getObjective(levelNo, selectedSub.id).goal}.
            </p>
          )}
          {result.ok && result.already && (
            <p>Bab ini sudah pernah kamu selesaikan. XP hanya diberikan satu kali.</p>
          )}
          {!result.ok && result.error && (
            <p className="form-error" role="alert">
              {result.error}
            </p>
          )}

          <div className="progress-checklist-box">
            <h4>Status Progres Bab Ini ({result.percent}%):</h4>
            <ul>
              {result.items.map((item) => (
                <li key={item.label} className={item.ok ? "checked" : ""}>
                  {item.ok ? "✔" : "✖"} {item.label}
                </li>
              ))}
            </ul>
          </div>

          <div className="result-actions">
            <button
              className="btn-secondary"
              onClick={() => {
                setSelectedSub(null);
                setCurrentView("menu");
              }}
            >
              ← Daftar Bab
            </button>

            {!result.ok && (
              <button className="btn-primary" onClick={() => setCurrentView("menu")}>
                Lanjutkan Mengerjakan
              </button>
            )}

            {result.ok && nextSub && (
              <button className="btn-primary" onClick={() => handleSelectSubLesson(nextSub)}>
                Bab Berikutnya →
              </button>
            )}
          </div>
        </section>
      </main>
    );
  }

  if (currentView === "menu") {
    const videoOk = isVideoWatched || alreadyDone;
    const codeOk = codeVerified || alreadyDone;
    const isQuizPassed = alreadyDone || (isQuizSubmitted && calculateScore() === 100);
    const currentPercent = Math.round(
      (((videoOk ? 1 : 0) + (codeOk ? 1 : 0) + (isQuizPassed ? 1 : 0)) / 3) * 100
    );

    return (
      <main className="page-content playground-container">
        <div className="playground-header">
          <PageChibi levelNo={levelNo} view="menu" mood="idle" />
          <div>
            <span className="eyebrow">MENU BAB</span>
            <h1>{selectedSub.title}</h1>
            <p>Silakan pilih aktivitas belajar yang ingin kamu akses:</p>
          </div>
          <button className="btn-secondary" onClick={() => setSelectedSub(null)}>
            ← Kembali ke Daftar Bab
          </button>
        </div>

        <ChapterGoalCard level={levelNo} chapterId={selectedSub.id} />

        <div className="progress-checklist-box" style={{ marginBottom: "20px" }}>
          <h4>Status Progres Bab Ini ({currentPercent}%):</h4>
          <ul>
            <li className={videoOk ? "checked" : ""}>
              {videoOk ? "✔" : "✖"} Tonton Video sampai Selesai
            </li>
            <li className={codeOk ? "checked" : ""}>
              {codeOk ? "✔" : "✖"} Kode Lulus Pemeriksaan
            </li>
            <li className={isQuizPassed ? "checked" : ""}>
              {isQuizPassed ? "✔" : "✖"} Kuis Bernilai 100%
            </li>
          </ul>
        </div>

        <div className="sublesson-list">
          <div className="sublesson-card" onClick={() => setCurrentView("material")}>
            <div className={`sublesson-icon-box ${videoOk ? "done" : "todo"}`}>🎥</div>
            <div className="sublesson-info">
              <h3>Materi & Video Pembelajaran</h3>
              <p>Tonton video penjelasan materi dan baca ringkasan lengkap.</p>
            </div>
            <span className={`sublesson-progress-text ${videoOk ? "done" : "todo"}`}>
              {videoOk ? "Selesai" : "Belum"}
            </span>
          </div>

          <div className="sublesson-card" onClick={() => setCurrentView("playground")}>
            <div className={`sublesson-icon-box ${codeOk ? "done" : "todo"}`}>💻</div>
            <div className="sublesson-info">
              <h3>Interactive Code Editor</h3>
              <p>
                {isJsLevel
                  ? "Coba langsung kode JavaScript dan lihat hasil di Console Output."
                  : "Coba langsung kode dan lihat hasil live preview."}
              </p>
            </div>
            <span className={`sublesson-progress-text ${codeOk ? "done" : "todo"}`}>
              {codeOk ? "Lulus" : "Belum"}
            </span>
          </div>

          <div className="sublesson-card" onClick={() => setCurrentView("quiz")}>
            <div className={`sublesson-icon-box ${isQuizPassed ? "done" : "todo"}`}>📝</div>
            <div className="sublesson-info">
              <h3>Kuis Evaluasi Materi</h3>
              <p>Uji pemahamanmu dengan menjawab soal-soal kuis.</p>
            </div>
            <span className={`sublesson-progress-text ${isQuizPassed ? "done" : "todo"}`}>
              {isQuizPassed ? "100%" : "Belum"}
            </span>
          </div>
        </div>

        <div className="finish-section" style={{ marginTop: "30px", textAlign: "center" }}>
          <button
            className="btn-primary"
            style={{ padding: "14px 28px", fontSize: "1rem" }}
            onClick={handleFinishLesson}
            disabled={finishing}
          >
            SIMPAN & SELESAIKAN BAB INI ✔
          </button>
        </div>
      </main>
    );
  }

  // ================= 3. TAMPILAN KHUSUS MATERI & VIDEO =================
  if (currentView === "material") {
    return (
      <main className="page-content playground-container">
        <div className="playground-header">
          <PageChibi levelNo={levelNo} view="material" mood="idle" />
          <div>
            <span className="eyebrow">MATERI & VIDEO PEMBELAJARAN</span>
            <h1>{selectedSub.title}</h1>
          </div>
          <button className="btn-secondary" onClick={() => setCurrentView("menu")}>
            ← Kembali ke Menu Bab
          </button>
        </div>

        <section className="section-box-full">
          <h2>Video Pembelajaran</h2>
          <div className="video-wrapper-large">
            <div
              ref={playerContainerRef}
              style={{
                width: "100%",
                height: "100%",
                minHeight: "340px",
                display: videoError ? "none" : "block",
              }}
            />
            {videoError && (
              <div className="video-unavailable" role="alert">
                <strong>Video tidak dapat diputar.</strong>
                <p>
                  Video bab ini sedang tidak tersedia. Baca ringkasan materi di bawah,
                  lalu lanjutkan ke Code Editor dan kuis.
                </p>
                {!isVideoWatched && (
                  <button
                    className="btn-secondary"
                    onClick={() => {
                      setIsVideoWatched(true);
                      setSubProgress((prev) => ({
                        ...prev,
                        [selectedSub.id]: { ...(prev[selectedSub.id] || {}), video: true },
                      }));
                    }}
                  >
                    Lewati video bab ini
                  </button>
                )}
              </div>
            )}
          </div>

          <div
            style={{
              marginTop: "12px",
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "10px 14px",
              borderRadius: "10px",
              backgroundColor: "#14110f",
              color: "#f3ede2",
            }}
          >
            <span style={{ fontSize: "0.85rem", fontVariantNumeric: "tabular-nums" }}>
              {formatTime(currentSec)}
            </span>
            <input
              type="range"
              min={0}
              max={durationSec > 0 ? Math.floor(durationSec) : 100}
              value={Math.min(
                Math.floor(currentSec),
                durationSec > 0 ? Math.floor(durationSec) : 100
              )}
              onChange={handleSeekSlider}
              disabled={!playerReady || durationSec <= 0}
              aria-label="Timeline video"
              style={{ flex: 1, cursor: playerReady ? "pointer" : "not-allowed" }}
            />
            <span style={{ fontSize: "0.85rem", fontVariantNumeric: "tabular-nums" }}>
              {formatTime(durationSec)}
            </span>
          </div>

          {isVideoWatched && (
            <p className="video-status-tag">✔ Video telah ditonton sampai selesai!</p>
          )}
        </section>

        <section className="section-box-full">
          <h2>Ringkasan Materi Lengkap</h2>
          <div className="summary-container">
            {selectedSub.summaryBlocks.map((block, idx) => (
              <div key={idx} className="summary-block">
                <h4>{block.heading}</h4>
                <ul className="summary-list">
                  {block.points.map((pt, pIdx) => (
                    <li key={pIdx}>{pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <AlgorithmNote note={getAlgorithmNote(levelNo, selectedSub.id)} />
        </section>
      </main>
    );
  }

  // ================= 4. TAMPILAN KHUSUS CODE EDITOR & INSTRUKSI TUGAS =================
  if (currentView === "playground") {
    let taskInstruction = isJsLevel
      ? "Tugas: Coba ubah kode JavaScript di bawah ini dan periksa hasilnya di Console Output!"
      : "Silakan coba ubah kode di bawah ini dan lihat perubahannya di Live Preview!";
    const titleLower = selectedSub.title.toLowerCase();

    // --- A. INSTRUKSI TUGAS HTML DASAR ---
    if (titleLower.includes("apa itu html")) {
      taskInstruction = "Tugas: Ubah judul <h1> menjadi nama kamu sendiri dan tambahkan paragraf baru!";
    } else if (titleLower.includes("instalasi") || titleLower.includes("persiapan")) {
      taskInstruction = "Tugas: Coba tambahkan elemen heading atau paragraf baru di dalam tag <body>.";
    } else if (titleLower.includes("struktur html")) {
      taskInstruction = "Tugas: Periksa struktur <head>, <title>, dan <body>, lalu ubah teks pada tag <title>.";
    } else if (titleLower.includes("heading") && titleLower.includes("paragraph")) {
      taskInstruction = "Tugas: Coba buat tingkatan heading dari <h1> sampai <h6> serta gunakan tag <b> dan <i>.";
    } else if (titleLower.includes("underline") || titleLower.includes("subscript")) {
      taskInstruction = "Tugas: Coba buat teks bergaris bawah (<u>), angka pangkat (<sup>), dan rumus kimia (<sub>).";
    } else if (titleLower.includes("line break") || titleLower.includes("horizontal rule")) {
      taskInstruction = "Tugas: Coba tambahkan tag <br> untuk baris baru dan <hr> untuk garis pemisah horizontal.";
    } else if (titleLower.includes("strong") || titleLower.includes("quote")) {
      taskInstruction = "Tugas: Coba gunakan tag <strong>, <em>, <blockquote>, dan <q> untuk kutipan teks.";
    } else if (titleLower.includes("extra tag") || titleLower.includes("abbr")) {
      taskInstruction = "Tugas: Coba praktikkan tag singkatan <abbr>, coret <del>, dan sisip <ins>.";
    }

    // --- B. INSTRUKSI TUGAS HTML LANJUTAN ---
    else if (titleLower.includes("link") || titleLower.includes("multi page")) {
      taskInstruction = "Tugas: Coba buat tag <a> dengan atribut href untuk menguji tautan halaman web.";
    } else if (titleLower.includes("attribute")) {
      taskInstruction = "Tugas: Coba tambahkan atribut title atau id pada elemen paragraf.";
    } else if (titleLower.includes("tabel")) {
      taskInstruction = "Tugas: Coba tambahkan baris <tr> atau data sel <td> baru di dalam tabel.";
    } else if (titleLower.includes("form")) {
      taskInstruction = "Tugas: Coba tambahkan elemen input teks baru atau ubah placeholder pada form.";
    } else if (titleLower.includes("gambar")) {
      taskInstruction = "Tugas: Coba ubah tautan sumber gambar pada atribut src dan sesuaikan ukurannya.";
    } else if (titleLower.includes("video")) {
      taskInstruction = "Tugas: Pastikan atribut controls terpasang agar pemutar video dapat dimainkan.";
    } else if (titleLower.includes("suara") || titleLower.includes("audio")) {
      taskInstruction = "Tugas: Coba pasang tag <audio controls> untuk memutar berkas suara.";
    }

    // --- C. INSTRUKSI TUGAS CSS DASAR ---
    else if (titleLower.includes("apa itu css")) {
      taskInstruction = "Tugas: Ubah warna teks pada tag <h1> menjadi warna favoritmu!";
    } else if (titleLower.includes("inline css")) {
      taskInstruction = "Tugas: Tambahkan atribut style langsung pada tag untuk mengubah ukuran font dan warna.";
    } else if (titleLower.includes("internal css")) {
      taskInstruction = "Tugas: Tambahkan aturan style di dalam tag <head> untuk mengubah warna latar belakang.";
    } else if (titleLower.includes("eksternal css")) {
      taskInstruction = "Tugas: Periksa tautan tag <link> ke file eksternal CSS, lalu ubah style elemen.";
    } else if (titleLower.includes("css selector")) {
      taskInstruction = "Tugas: Coba buat selector baru untuk elemen paragraf (<p>) dan beri warna berbeda.";
    } else if (titleLower.includes("aturan cascade")) {
      taskInstruction = "Tugas: Buat dua aturan style yang sama pada satu elemen, lalu amati prioritasnya.";
    } else if (titleLower.includes("inheritance")) {
      taskInstruction = "Tugas: Ubah warna teks pada elemen induk (body) dan amati pewarisannya ke elemen anak.";
    } else if (titleLower.includes("warna")) {
      taskInstruction = "Tugas: Ubah kode warna HEX atau RGB pada elemen heading sesuai keinginanmu.";
    } else if (titleLower.includes("alpha")) {
      taskInstruction = "Tugas: Coba ubah tingkat transparansi (nilai alpha) menggunakan format RGBA.";
    } else if (titleLower.includes("text - font")) {
      taskInstruction = "Tugas: Ubah jenis font-family, tebal font-weight, dan tambahkan text-decoration underline.";
    } else if (titleLower.includes("text - transform")) {
      taskInstruction = "Tugas: Coba atur text-align menjadi center, text-transform uppercase, dan efek a:hover.";
    }

    else if (titleLower.includes("overflow") || titleLower.includes("height")) {
      taskInstruction = "Tugas: Ubah ukuran width dan height kotak, lalu coba ganti nilai overflow menjadi hidden atau scroll!";
    } else if (titleLower.includes("box model")) {
      taskInstruction = "Tugas: Ubah ukuran padding dan margin pada kotak untuk melihat perubahan jaraknya.";
    } else if (titleLower.includes("border")) {
      taskInstruction = "Tugas: Ubah ketebalan border, ganti style menjadi dashed atau dotted, dan sesuaikan warnanya.";
    } else if (titleLower.includes("padding")) {
      taskInstruction = "Tugas: Sesuaikan nilai padding untuk memperbesar ruang kosong di dalam elemen.";
    } else if (titleLower.includes("margin")) {
      taskInstruction = "Tugas: Ubah nilai margin atau coba gunakan margin: auto untuk menengahkan elemen.";
    } else if (titleLower.includes("display")) {
      taskInstruction = "Tugas: Ubah nilai display dari block menjadi inline atau inline-block dan amati perubahannya.";
    } else if (titleLower.includes("list style")) {
      taskInstruction = "Tugas: Ubah list-style-type menjadi square atau none untuk menghilangkan bullet point.";
    } else if (titleLower.includes("table style")) {
      taskInstruction = "Tugas: Tambahkan border-collapse dan atur padding pada sel tabel agar lebih rapi.";
    } else if (titleLower.includes("form style")) {
      taskInstruction = "Tugas: Berikan efek border-radius dan ubah warna border saat input dalam kondisi :focus.";
    } else if (titleLower.includes("grid layout")) {
      taskInstruction = "Tugas: Ubah jumlah kolom pada grid-template-columns atau sesuaikan nilai gap antar item grid.";
    }

    // Tugas dan petunjuk per bab (selaras dengan aturan validasi di server)
    const guide = lessonGuides[levelNo]?.[selectedSub.id];
    if (guide) taskInstruction = "Tugas: " + guide.task;

    return (
      <main className="page-content playground-container">
        <div className="playground-header">
          <PageChibi levelNo={levelNo} view="editor" mood="idle" />
          <div>
            <span className="eyebrow">INTERACTIVE CODE PLAYGROUND</span>
            <h1>{selectedSub.title}</h1>
          </div>
          <button className="btn-secondary" onClick={() => setCurrentView("menu")}>
            ← Kembali ke Menu Bab
          </button>
        </div>

        {/* Kotak Petunjuk Tugas agar siswa tidak bingung */}
        <div
          className="progress-checklist-box"
          style={{
            marginBottom: "20px",
            backgroundColor: "var(--bg-e0e7ff)",
            borderColor: "#6366f1",
          }}
        >
          <h4 style={{ color: "var(--tx-312e81)", marginBottom: "4px" }}>
            💡 Panduan Tugas Praktik:
          </h4>
          <p style={{ color: "var(--tx-334155)", fontSize: "0.95rem", margin: 0 }}>
            {taskInstruction}
          </p>
        </div>

        <section className="section-box-full">
          <div className="editor-header">
            <h2>{isJsLevel ? "Coba Kode JavaScript & Console Output" : "Coba Kode & Live Preview"}</h2>
            <button
              className="btn-light"
              style={{ fontSize: "11px", padding: "6px 12px" }}
              onClick={() => {
                setHtmlCode(selectedSub.starterCode);
                setCheckResult(null);
              }}
            >
              Reset ke Contoh Kode
            </button>
          </div>

          <div className="code-playground-grid">
            <div>
              <p style={{ marginBottom: "8px", fontWeight: "600", fontSize: "0.85rem" }}>
                {isJsLevel ? "JavaScript Code Editor:" : "Code Editor:"}{" "}
                {codeVerified && <span className="tag-done">(Lulus Pemeriksaan)</span>}
              </p>
              <textarea
                value={htmlCode}
                onChange={handleCodeChange}
                rows={14}
                className="code-textarea"
                placeholder={isJsLevel ? "Tulis kode JavaScript di sini..." : "Tulis kode di sini..."}
              />

              <div className="check-actions">
                <button
                  type="button"
                  className="btn-primary"
                  onClick={handleCheckCode}
                  disabled={checking}
                >
                  {checking ? "Memeriksa..." : "Periksa Kode"}
                </button>
                <button
                  type="button"
                  className="btn-light"
                  onClick={() => setShowHint((value) => !value)}
                >
                  {showHint ? "Sembunyikan Petunjuk" : "Petunjuk"}
                </button>
              </div>

              {showHint && guide && <p className="hint-box">Petunjuk: {guide.hint}</p>}
              {checkError && (
                <p className="form-error" role="alert">
                  {checkError}
                </p>
              )}
              {checkResult && (
                <div className="check-panel" aria-live="polite">
                  <strong>
                    {checkResult.passed
                      ? "Kode kamu sudah benar! ✔"
                      : "Belum lengkap, periksa daftar ini:"}
                  </strong>
                  <ul>
                    {checkResult.results.map((item) => (
                      <li key={item.label} className={item.ok ? "ok" : "no"}>
                        {item.ok ? "✔" : "✖"} {item.label}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div>
              <p style={{ marginBottom: "8px", fontWeight: "600", fontSize: "0.85rem" }}>
                {isJsLevel ? "Console Output:" : "Live Preview:"}
              </p>
              <div className="preview-box">
                {isJsLevel ? (
                  <JsConsole code={htmlCode} />
                ) : (
                  <iframe
                    srcDoc={htmlCode}
                    sandbox="allow-popups"
                    title="Live Preview"
                    className="preview-iframe"
                  />
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
    );
  }

  // ================= 5. TAMPILAN KHUSUS KUIS =================
  if (currentView === "quiz") {
    return (
      <main className="page-content playground-container">
        <div className="playground-header">
          <PageChibi levelNo={levelNo} view="quiz" mood="idle" />
          <div>
            <span className="eyebrow">KUIS EVALUASI MATERI</span>
            <h1>{selectedSub.title}</h1>
          </div>
          <button className="btn-secondary" onClick={() => setCurrentView("menu")}>
            ← Kembali ke Menu Bab
          </button>
        </div>

        <section className="section-box-full">
          {!isQuizSubmitted ? (
            <div className="quiz-box">
              <div className="quiz-header">
                <span>
                  Soal {currentQuizIndex + 1} dari {quizItems.length}
                </span>
                <span className="quiz-answered">
                  Terjawab {Object.keys(userAnswers).length}/{quizItems.length}
                </span>
              </div>

              <p>
                <strong>{quizItems[currentQuizIndex].question}</strong>
              </p>

              <div className="quiz-options">
                {quizItems[currentQuizIndex].options.map((opt, idx) => (
                  <button
                    key={idx}
                    className={`quiz-option-btn ${
                      userAnswers[currentQuizIndex] === idx ? "selected" : ""
                    }`}
                    onClick={() => handleSelectAnswer(idx)}
                  >
                    {String.fromCharCode(65 + idx)}. {opt}
                  </button>
                ))}
              </div>

              {quizNotice && (
                <p className="quiz-notice" role="alert">
                  {quizNotice}
                </p>
              )}

              <div className="quiz-navigation">
                <button
                  className="btn-light"
                  disabled={currentQuizIndex === 0}
                  onClick={() => setCurrentQuizIndex((prev) => prev - 1)}
                >
                  Sebelumnya
                </button>

                {currentQuizIndex < quizItems.length - 1 ? (
                  <button
                    className="btn-primary"
                    onClick={() => setCurrentQuizIndex((prev) => prev + 1)}
                  >
                    Selanjutnya
                  </button>
                ) : (
                  <button className="btn-primary" onClick={handleSubmitQuiz}>
                    Submit Kuis
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="quiz-box">
              <div style={{ textAlign: "center" }}>
                <h3>Hasil Kuis Kamu</h3>
                <h1 style={{ fontSize: "2.5rem", color: "var(--orange)", margin: "10px 0" }}>
                  {calculateScore()}%
                </h1>
                <p>
                  Benar {countCorrect()} dari {quizItems.length} soal.{" "}
                  {calculateScore() === 100
                    ? "Sempurna! Kamu telah menyelesaikan kuis bab ini dengan nilai terbaik."
                    : "Kamu harus mendapat nilai 100% untuk menyelesaikan kuis bab ini. Pelajari penjelasan di bawah, lalu coba lagi."}
                </p>
              </div>

              <div className="quiz-review">
                <h3 className="quiz-review-title">Review Jawaban</h3>
                {quizItems.map((q, qi) => {
                  const picked = userAnswers[qi];
                  const isCorrect = picked === q.correctAnswer;
                  return (
                    <article
                      key={qi}
                      className={`quiz-review-item ${isCorrect ? "correct" : "wrong"}`}
                    >
                      <div className="quiz-review-head">
                        <span className="quiz-review-no">Soal {qi + 1}</span>
                        <span className="quiz-review-badge">
                          {isCorrect ? "✔ Benar" : "✖ Salah"}
                        </span>
                      </div>
                      <p className="quiz-review-question">
                        <strong>{q.question}</strong>
                      </p>
                      <ul className="quiz-review-options">
                        {q.options.map((opt, oi) => {
                          const isKey = oi === q.correctAnswer;
                          const isPicked = oi === picked;
                          const cls = isKey ? "key" : isPicked ? "picked-wrong" : "";
                          return (
                            <li key={oi} className={cls}>
                              <span>
                                {String.fromCharCode(65 + oi)}. {opt}
                              </span>
                              {(isKey || isPicked) && (
                                <em className="quiz-tag">
                                  {isKey && isPicked
                                    ? "Jawabanmu (benar)"
                                    : isKey
                                      ? "Kunci jawaban"
                                      : "Jawabanmu"}
                                </em>
                              )}
                            </li>
                          );
                        })}
                      </ul>
                      {q.explanation && (
                        <p className="quiz-explanation">
                          <strong>Penjelasan:</strong> {q.explanation}
                        </p>
                      )}
                    </article>
                  );
                })}
              </div>

              <div style={{ textAlign: "center" }}>
                <button className="btn-secondary" onClick={handleRetryQuiz}>
                  Coba Kuis Lagi
                </button>
              </div>
            </div>
          )}
        </section>
      </main>
    );
  }
}