import { useCallback, useEffect, useRef, useState } from "react";
import "./App.css";
import PlaygroundPage from "./PlaygroundPage";
import { subLessonsData as basicLessonsData } from "./data/htmlLessons";
import { advancedLessonsData } from "./data/htmlAdvancedLessons";
import { cssBasicLessons } from "./data/cssBasicLessons";
import { cssAdvancedLessons } from "./data/cssAdvancedLessons";
import { javaBasicLessons } from "./data/javaBasicLessons";
import { javaAdvancedLessons } from "./data/javaAdvancedLessons";
import { api, getToken, setToken, setUnauthorizedHandler } from "./api";
import { levelLessons } from "./levels";
import "./Theme.css";
import { RankingPage, ProfilePage, UsersPage } from "./ExtraPages";
import { Avatar } from "./Avatar";
import { Chibi, chibiKindForLevel } from "./Chibi";

const lessons = [
  {
    id: 1,
    title: "Level 1: Dasar HTML",
    description: "Struktur, heading, dan paragraf",
    color: "blue",
  },
  {
    id: 2,
    title: "Level 2: HTML Lanjutan",
    description: "List, link, gambar, dan tabel",
    color: "orange",
  },
  {
    id: 3,
    title: "Level 3: Dasar CSS",
    description: "Warna, font, selector, dan teks",
    color: "yellow",
  },
  {
    id: 4,
    title: "Level 4: Tata Letak CSS",
    description: "Box model, margin, padding, border, form, dan grid",
    color: "gray",
  },
  {
    id: 5,
    title: "Level 5: Dasar JavaScript",
    description:
      "Pengenalan JavaScript, setup lingkungan, variabel, tipe data, operator, dan percabangan",
    color: "blue",
  },
  {
    id: 6,
    title: "Level 6: JavaScript Lanjutan",
    description:
      "Array, perulangan (looping), function, scope variabel, serta fungsi deklaratif dan ekspresif",
    color: "orange",
  },
];

function Mascot({ className = "", style }) {
  return (
    <img
      src="/codefleks-logo.png"
      alt="Logo CODEFLEKS"
      className={`mascot-image ${className}`}
      style={style}
    />
  );
}

// Maskot utama: miring mengikuti kursor, menyapa lewat gelembung, dan melompat saat diklik/diketuk
function HeroMascot() {
  const stageRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [jump, setJump] = useState(false);

  function handleMove(event) {
    if (event.pointerType !== "mouse") return;
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty("--ry", `${(x * 14).toFixed(2)}deg`);
    el.style.setProperty("--rx", `${(-y * 12).toFixed(2)}deg`);
  }

  function resetTilt() {
    const el = stageRef.current;
    if (!el) return;
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--rx", "0deg");
  }

  function handleClick() {
    setOpen(true);
    setJump(false);
    // mulai ulang animasi lompat
    requestAnimationFrame(() => setJump(true));
    setTimeout(() => setJump(false), 650);
  }

  return (
    <div className="hero-mascot">
      <div
        className={`hero-maskot ${open ? "open" : ""} ${jump ? "jump" : ""}`}
        onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
        onPointerLeave={(e) => {
          if (e.pointerType === "mouse") {
            setOpen(false);
            resetTilt();
          }
        }}
        onPointerMove={handleMove}
      >
        <div className="hero-maskot-stage" ref={stageRef}>
          <span className="maskot-glow" aria-hidden="true" />
          {["12% 18%", "86% 14%", "6% 62%", "92% 58%", "30% 90%", "72% 92%"].map(
            (pos, i) => {
              const [left, top] = pos.split(" ");
              return (
                <i
                  key={pos}
                  className="maskot-spark"
                  aria-hidden="true"
                  style={{ left, top, animationDelay: `${i * 0.12}s` }}
                >
                  ✦
                </i>
              );
            }
          )}
          <button
            type="button"
            className="hero-maskot-btn"
            aria-expanded={open}
            aria-label="Maskot CODEFLEKS: ketuk untuk disapa"
            onClick={handleClick}
            onFocus={() => setOpen(true)}
            onBlur={() => setOpen(false)}
          >
            <img
              src="/codefleks-maskot.webp"
              alt="Maskot CODEFLEKS: tiga karakter chibi dengan logo HTML, CSS, dan JavaScript"
              className="hero-maskot-image"
              draggable={false}
            />
          </button>
        </div>

        <div className="chibi-bubble hero-bubble" role="status">
          <strong>Halo, calon programmer! 👋</strong>
          <span>
            Kami bertiga siap menemanimu belajar HTML, CSS, dan JavaScript dari
            nol. Yuk mulai!
          </span>
        </div>
      </div>
    </div>
  );
}

const topics = [
  {
    id: "html",
    tag: "HTML",
    tagClass: "html-tag",
    title: "Mengenal HTML",
    desc: "HTML merupakan fondasi halaman web. Pelajari struktur dokumen, heading, paragraf, tautan, gambar, daftar, dan tabel.",
    image: "/chibi-html.webp",
    alt: "Maskot HTML: chibi berambut jingga dikelilingi logo HTML5",
    hello: "Mulai dari fondasinya dulu, ya!",
    points: ["Struktur dokumen", "Heading & paragraf", "Tautan & gambar", "Daftar & tabel"],
  },
  {
    id: "css",
    tag: "CSS",
    tagClass: "css-tag",
    title: "Mengenal CSS",
    desc: "CSS digunakan untuk mempercantik tampilan web melalui warna, ukuran teks, jarak, box model, form, dan tata letak grid.",
    image: "/chibi-css.webp",
    alt: "Maskot CSS: chibi berambut biru dikelilingi logo CSS3",
    hello: "Saatnya bikin tampilan jadi cantik!",
    points: ["Warna & ukuran teks", "Jarak & box model", "Styling form", "Tata letak grid"],
  },
  {
    id: "js",
    tag: "JAVASCRIPT",
    tagClass: "",
    title: "Belajar JavaScript (Dasar & Lanjutan)",
    desc: "Pelajari logika pemrograman JavaScript mulai dari variabel, tipe data, operator, dan percabangan hingga array, perulangan, function, dan scope variabel.",
    image: "/chibi-js.webp",
    alt: "Maskot JavaScript: chibi berambut kuning dikelilingi logo JS",
    hello: "Bikin halamanmu bisa berpikir dan bergerak!",
    points: ["Variabel & tipe data", "Operator & percabangan", "Array & perulangan", "Function & scope"],
  },
];

// Chibi maskot: penjelasan muncul saat kursor diarahkan (atau saat diketuk / difokus)
function TopicChibi({ topic }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className={`topic-chibi ${open ? "open" : ""}`}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        className="topic-chibi-btn"
        aria-expanded={open}
        aria-label={`Maskot ${topic.tag}: tampilkan penjelasan`}
        onClick={() => setOpen((prev) => !prev)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
      >
        <img src={topic.image} alt={topic.alt} loading="lazy" draggable={false} />
      </button>

      <div className="chibi-bubble" role="status">
        <strong>{topic.hello}</strong>
        <span>Di sini kamu akan belajar:</span>
        <ul>
          {topic.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function HomePage({ navigate }) {
  return (
    <main className="home-page">
      <section className="hero">
        <div className="hero-text">
          <span className="eyebrow">MEDIA PEMBELAJARAN CODING</span>
          <h1>CODEFLEKS</h1>
          <p>
            CODEFLEKS adalah platform media pembelajaran coding berbasis web
            yang dirancang khusus untuk membantu pemula mempelajari fondasi web
            (HTML dan CSS) serta pemrograman JavaScript secara terstruktur,
            interaktif, dan menyenangkan.
          </p>
          <button
            className="btn-primary"
            onClick={() => navigate("dashboard")}
          >
            MULAI BELAJAR
          </button>
        </div>

        <HeroMascot />
      </section>

      <section className="section-box">
        <h2>BELAJAR APA?</h2>

        {topics.map((topic, index) => (
          <article
            key={topic.id}
            className={`topic-row ${index % 2 === 1 ? "topic-row-reverse" : ""}`}
          >
            <div className="topic-content">
              <span className={`tag ${topic.tagClass}`}>{topic.tag}</span>
              <h3>{topic.title}</h3>
              <p>{topic.desc}</p>
            </div>

            <TopicChibi topic={topic} />
          </article>
        ))}
      </section>

      <section className="section-box">
        <h2>ADA APA SAJA?</h2>

        <div className="feature-grid">
          <article className="feature-card">
            <span className="feature-icon">📚</span>
            <h3>Materi</h3>
            <p>
              Pelajari materi HTML, CSS, dan JavaScript secara bertahap dan
              terstruktur.
            </p>
          </article>

          <article className="feature-card">
            <span className="feature-icon">🎬</span>
            <h3>Video Pembelajaran</h3>
            <p>
              Tonton video penjelasan materi per level untuk mempermudah
              pemahaman konsep.
            </p>
          </article>

          <article className="feature-card">
            <span className="feature-icon">🎯</span>
            <h3>Challenges</h3>
            <p>Uji pemahaman melalui latihan dan tantangan coding interaktif.</p>
          </article>

          <article className="feature-card">
            <span className="feature-icon">💡</span>
            <h3>Hasil &amp; Umpan Balik</h3>
            <p>
              Dapatkan hasil latihan, XP, badge, dan masukan untuk belajar lebih
              baik.
            </p>
          </article>

          <article className="feature-card">
            <span className="feature-icon">🏆</span>
            <h3>Papan Peringkat</h3>
            <p>
              Pantau pencapaian dan semangat belajar bersama pengguna lain.
            </p>
          </article>
        </div>

        <div className="home-cta">
          <p>Siap mulai perjalanan coding kamu?</p>
          <button className="btn-primary" onClick={() => navigate("signup")}>
            DAFTAR SEKARANG
          </button>
        </div>
      </section>
    </main>
  );
}

function DashboardPage({
  user,
  completed,
  badges,
  navigate,
  setSelectedLesson,
  unlocked,
  lockLevels,
  isGuru,
  avatar = "",
}) {
  const doneCount = (levelId) =>
    completed.filter((item) => item.level_no === levelId).length;

  const percentOf = (levelId) =>
    Math.min(
      100,
      Math.round((doneCount(levelId) / levelLessons[levelId].length) * 100)
    );

  const totalLessons = lessons.reduce(
    (sum, lesson) => sum + levelLessons[lesson.id].length,
    0
  );
  const completion = Math.min(
    100,
    Math.round((completed.length / totalLessons) * 100)
  );
  const isLocked = (levelId) =>
    !isGuru && lockLevels && !unlocked.includes(levelId);
  const currentLevel = lessons.find(
    (lesson) => percentOf(lesson.id) < 100 && !isLocked(lesson.id)
  );
  const badgeNames = badges.map((item) => item.badge?.name);

  function openLesson(lesson) {
    if (isLocked(lesson.id)) return;
    setSelectedLesson(lesson);
    navigate("playground");
  }

  return (
    <main className="page-content">
      <section className="dashboard-welcome">
        <div>
          <span className="eyebrow">DASHBOARD PEMBELAJARAN</span>
          <h1>HALO, {user.username}!</h1>
          <p>Yuk lanjutkan perjalanan belajarmu hari ini.</p>
        </div>

        <div className="welcome-right">
          <Chibi
            className="welcome-chibi"
            kind={chibiKindForLevel(currentLevel ? currentLevel.id : 6)}
            size={112}
            mood="cheer"
            side="left"
            tip={
              currentLevel
                ? `Yuk lanjut ${currentLevel.title.split(":")[0]}!`
                : "Wah, semua level sudah tamat! 🏆"
            }
          />
          <div className="profile-avatar">
            <Avatar avatar={avatar} size={69} />
          </div>
        </div>
      </section>

      <section className="stats-grid">
        <div className="stat-card">
          <span>Total XP</span>
          <strong>{String(user.total_xp).padStart(3, "0")}</strong>
        </div>

        <div className="stat-card">
          <span>Streak</span>
          <strong>{user.streak} hari</strong>
        </div>

        <div className="stat-card">
          <span>Level saat ini</span>
          <strong>{currentLevel ? `Level ${currentLevel.id}` : "Tamat"}</strong>
        </div>

        <div className="stat-card">
          <span>Badge</span>
          <strong>
            {badges.length} / {lessons.length}
          </strong>
        </div>
      </section>

      <section className="section-box">
        <div className="section-heading">
          <div>
            <h2>Jalur Belajar</h2>
            <p>
              {isGuru
                ? "Mode Guru/Admin aktif: semua level dan materi terbuka tanpa terkunci."
                : lockLevels
                ? "Selesaikan semua bab di sebuah level untuk membuka level berikutnya."
                : "Semua level terbuka! Pilih materi mana saja yang ingin dipelajari terlebih dahulu."}
            </p>
          </div>

          <span className="xp-chip">{completion}% selesai</span>
        </div>

        <div className="overall-progress">
          <div style={{ width: `${completion}%` }} />
        </div>

        <div className="lesson-grid">
          {lessons.map((lesson) => {
            const progress = percentOf(lesson.id);
            const isCompleted = progress === 100;
            const locked = isLocked(lesson.id);

            const status = locked
              ? "Terkunci"
              : isCompleted
              ? "Selesai"
              : progress > 0 || lesson.id === currentLevel?.id
              ? "Sedang Berjalan"
              : "Siap Dipelajari";

            return (
              <article
                className={`lesson-card lesson-${lesson.color} ${
                  locked ? "lesson-locked" : ""
                }`}
                key={lesson.id}
              >
                <div className="lesson-top">
                  <span className="status-pill">{status}</span>
                  <span>{progress}%</span>
                </div>

                <div className="lesson-main">
                  <div className="lesson-text">
                    <h3>{lesson.title}</h3>
                    <p>{lesson.description}</p>
                  </div>
                  <Chibi
                    kind={chibiKindForLevel(lesson.id)}
                    size={104}
                    mood={locked ? "sleep" : isCompleted ? "cheer" : "idle"}
                    side="left"
                    tip={
                      locked
                        ? "Zzz... selesaikan level sebelumnya dulu ya"
                        : isCompleted
                        ? "Keren, level ini sudah tamat! 🎉"
                        : progress > 0
                        ? "Ayo lanjutkan, sedikit lagi!"
                        : "Aku siap menemanimu belajar!"
                    }
                  />
                </div>

                <div className="lesson-progress">
                  <div style={{ width: `${progress}%` }} />
                </div>

                <button
                  className="btn-light"
                  onClick={() => openLesson(lesson)}
                  disabled={locked}
                >
                  {locked
                    ? "🔒 Terkunci"
                    : isCompleted
                    ? "Pelajari Lagi"
                    : progress > 0
                    ? "Lanjutkan Belajar"
                    : "Mulai Belajar"}
                </button>
              </article>
            );
          })}
        </div>
      </section>

      <section className="dashboard-bottom">
        <article className="continue-card">
          <h2>Lanjutkan Belajar</h2>
          <p>Terus tingkatkan kemampuan coding-mu.</p>

          <div className="continue-progress">
            <span style={{ width: `${completion}%` }} />
          </div>

          <button
            className="btn-primary"
            onClick={() => openLesson(currentLevel || lessons[0])}
          >
            Buka Menu Belajar
          </button>
        </article>

        <article className="section-box latest-badges">
          <h2>Badge Terbaru</h2>

          <div className="badge-grid">
            {lessons.map((lesson) => (
              <div
                className={`badge-card ${
                  badgeNames.includes(`Level ${lesson.id} Selesai`)
                    ? ""
                    : "badge-muted"
                }`}
                key={lesson.id}
              >
                <span>🏅</span>
                <strong>L{lesson.id}</strong>
                <small>
                  {lesson.id === 1
                    ? "HTML Dasar"
                    : lesson.id === 2
                    ? "HTML Lanjutan"
                    : lesson.id === 3
                    ? "CSS Dasar"
                    : lesson.id === 4
                    ? "Tata Letak CSS"
                    : lesson.id === 5
                    ? "Dasar JavaScript"
                    : "JavaScript Lanjutan"}
                </small>
              </div>
            ))}
          </div>
        </article>
      </section>

      <button className="btn-secondary" onClick={() => navigate("home")}>
        Kembali ke Beranda
      </button>
    </main>
  );
}

function AuthPage({ mode, setMode, onAuthed }) {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    role: "siswa",
    guruCode: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const isSignup = mode === "signup";

  function switchMode(next) {
    setError("");
    setMode(next);
  }

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    const username = form.username.trim();
    const email = form.email.trim();

    if (isSignup && username.length < 3) {
      setError("Username minimal 3 karakter.");
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError("Format email tidak valid.");
      return;
    }
    if (!form.password) {
      setError("Password wajib diisi.");
      return;
    }
    if (isSignup && form.password.length < 6) {
      setError("Password minimal 6 karakter.");
      return;
    }

    setBusy(true);
    try {
      if (isSignup) {
        await api.post("/auth/register", {
          username,
          email,
          password: form.password,
          role: form.role,
          guru_code: form.guruCode.trim(),
        });
      }
      const res = await api.post("/auth/login", {
        email,
        password: form.password,
      });
      setToken(res.token);
      onAuthed(res.user);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="page-content">
      <section className="auth-layout">
        <div className="auth-decoration">
          <div className="auth-mascot">
            <Mascot />
          </div>

          <h1>CODEFLEKS</h1>

          <p>
            Belajar coding lebih mudah, terstruktur, dan menyenangkan. Mulai
            perjalananmu bersama CODEFLEKS!
          </p>

          <div className="auth-chibis">
            <Chibi kind="html" size={96} side="top" tip="Aku HTML, si kerangka web!" />
            <Chibi kind="css" size={96} side="top" tip="Aku CSS, tukang dandan!" />
            <Chibi kind="js" size={96} side="top" tip="Aku JavaScript, bikin web hidup!" />
          </div>

          <div className="auth-decoration-mark">&lt;/&gt;</div>
        </div>

        <div className="auth-form-area">
          <div className="auth-heading">
            <span className="eyebrow">
              {isSignup ? "GABUNG BERSAMA KAMI" : "SENANG MELIHATMU LAGI"}
            </span>

            <h2>{isSignup ? "CREATE YOUR ACCOUNT!" : "WELCOME BACK!"}</h2>

            <p>
              {isSignup
                ? "Daftar dan mulai belajar HTML, CSS, serta JavaScript."
                : "Masuk untuk melanjutkan progres belajarmu."}
            </p>
          </div>

          <div className="auth-tabs">
            <button
              type="button"
              className={isSignup ? "selected" : ""}
              onClick={() => switchMode("signup")}
            >
              SIGN UP
            </button>

            <button
              type="button"
              className={!isSignup ? "selected" : ""}
              onClick={() => switchMode("signin")}
            >
              SIGN IN
            </button>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            {isSignup && (
              <>
                <label htmlFor="username">Username</label>
                <input
                  id="username"
                  name="username"
                  type="text"
                  placeholder="Masukkan username"
                  value={form.username}
                  onChange={updateField}
                  autoComplete="username"
                />
              </>
            )}

            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Masukkan email"
              value={form.email}
              onChange={updateField}
              autoComplete="email"
            />

            <label htmlFor="password">Password</label>
            <div className="password-wrapper">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Masukkan password"
                value={form.password}
                onChange={updateField}
                autoComplete={isSignup ? "new-password" : "current-password"}
              />

              <button
                type="button"
                className="toggle-password-btn"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={
                  showPassword ? "Sembunyikan password" : "Tampilkan password"
                }
              >
                {showPassword ? "👁️‍🗨️" : "👁️"}
              </button>
            </div>

            {isSignup && (
              <fieldset className="role-picker">
                <legend>Daftar sebagai</legend>
                {[
                  ["siswa", "Siswa"],
                  ["guru", "Guru"],
                ].map(([value, label]) => (
                  <label
                    key={value}
                    className={form.role === value ? "selected" : ""}
                  >
                    <input
                      type="radio"
                      name="role"
                      value={value}
                      checked={form.role === value}
                      onChange={updateField}
                    />
                    {label}
                  </label>
                ))}
              </fieldset>
            )}

            {isSignup && form.role === "guru" && (
              <>
                <div
                  role="note"
                  style={{
                    margin: "8px 0 12px",
                    padding: "10px 14px",
                    borderRadius: "10px",
                    backgroundColor: "#fff6e5",
                    border: "1.5px solid #ead6b0",
                    color: "#713328",
                    fontSize: "0.82rem",
                    lineHeight: 1.5,
                  }}
                >
                  <strong>Reminder Pendaftaran Guru:</strong> Gunakan email
                  aktif sekolah/institusi atau hubungi{" "}
                  <a
                    href="mailto:codefleks@gmail.com"
                    style={{
                      color: "#174d83",
                      fontWeight: 700,
                      textDecoration: "underline",
                    }}
                  >
                    codefleks@gmail.com
                  </a>{" "}
                  untuk verifikasi akun serta mendapatkan kode guru jika belum
                  memilikinya.
                </div>

                <label htmlFor="guruCode">
                  Kode guru (isi jika diminta sekolah)
                </label>
                <input
                  id="guruCode"
                  name="guruCode"
                  type="text"
                  placeholder="Kode pendaftaran guru"
                  value={form.guruCode}
                  onChange={updateField}
                  autoComplete="off"
                />
              </>
            )}

            {error && (
              <p className="auth-error" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="btn-primary auth-submit"
              disabled={busy}
            >
              {busy ? "Memproses..." : isSignup ? "SIGN UP" : "SIGN IN"}
            </button>
          </form>

          <p className="auth-switch">
            {isSignup ? "Sudah punya akun?" : "Belum punya akun?"}{" "}
            <button
              type="button"
              onClick={() => switchMode(isSignup ? "signin" : "signup")}
            >
              {isSignup ? "Sign In" : "Sign Up"}
            </button>
          </p>
        </div>
      </section>
    </main>
  );
}

function ContactPage({ navigate }) {
  return (
    <main className="page-content">
      <section className="page-banner">
        <span className="eyebrow">HUBUNGI KAMI</span>
        <h1>Contact CODEFLEKS</h1>

        <p>
          Punya pertanyaan atau saran untuk CODEFLEKS? Kami senang mendengar
          masukan agar pengalaman belajar coding jadi lebih baik.
        </p>
      </section>

      <section
        className="section-box"
        style={{
          maxWidth: "780px",
          margin: "0 auto",
          padding: "36px 28px",
          borderRadius: "20px",
          textAlign: "center",
        }}
      >
        <div
          style={{
            width: "120px",
            height: "120px",
            margin: "0 auto 18px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Mascot
            style={{
              width: "120px",
              height: "120px",
              maxWidth: "120px",
              objectFit: "contain",
            }}
          />
        </div>

        <h2
          style={{
            margin: "0 0 8px",
            fontSize: "1.45rem",
            fontWeight: 800,
            color: "#174d83",
          }}
        >
          Yuk, Terhubung!
        </h2>

        <p
          style={{
            margin: "0 0 18px",
            fontSize: "0.88rem",
            fontWeight: 600,
            opacity: 0.85,
          }}
        >
          Kirim pertanyaan atau masukan lewat email:
        </p>

        <div style={{ marginBottom: "28px" }}>
          <a
            href="mailto:codefleks@gmail.com"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              padding: "11px 22px",
              borderRadius: "999px",
              border: "1.5px solid #d9c8ad",
              backgroundColor: "#ffffff",
              color: "#174d83",
              fontSize: "0.95rem",
              fontWeight: 700,
              textDecoration: "none",
            }}
          >
            <span aria-hidden="true">✉️</span>
            <span>codefleks@gmail.com</span>
          </a>
        </div>

        <div
          style={{
            maxWidth: "560px",
            margin: "0 auto 28px",
            padding: "20px 24px",
            borderRadius: "14px",
            backgroundColor: "#fef0cc",
            border: "1px solid #ead6b0",
            borderLeft: "5px solid #e83d08",
            textAlign: "left",
            color: "#4a3b2c",
            fontSize: "0.86rem",
            lineHeight: 1.6,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              marginBottom: "10px",
              fontSize: "0.96rem",
              fontWeight: 800,
              color: "#713328",
            }}
          >
            <span aria-hidden="true">🔑</span>
            <span>Ingin Mendaftar sebagai Guru?</span>
          </div>

          <p style={{ margin: "0 0 10px" }}>
            Akun guru memerlukan kode pendaftaran khusus. Silakan kirim email ke{" "}
            <a
              href="mailto:codefleks@gmail.com"
              style={{
                color: "#174d83",
                fontWeight: 700,
                textDecoration: "underline",
              }}
            >
              codefleks@gmail.com
            </a>{" "}
            dengan menyertakan:
          </p>

          <ul style={{ margin: "0 0 12px", paddingLeft: "20px" }}>
            <li>Nama lengkap</li>
            <li>Asal sekolah atau instansi</li>
            <li>Email yang akan digunakan untuk mendaftar</li>
          </ul>

          <p style={{ margin: 0 }}>
            Kode pendaftaran akan kami kirimkan lewat balasan email. Setelah
            menerimanya, buka halaman <strong>Sign Up</strong>, pilih{" "}
            <strong>Guru</strong>, lalu masukkan kode tersebut.
          </p>
        </div>

        <button
          type="button"
          className="btn-primary"
          onClick={() => navigate("signup")}
        >
          MULAI BELAJAR
        </button>
      </section>
    </main>
  );
}

const PROTECTED_PAGES = [
  "dashboard",
  "playground",
  "leaderboard",
  "profile",
  "users",
];
const VALID_PAGES = ["home", "contact", "auth", ...PROTECTED_PAGES];

function readHash() {
  const [page = "", arg = ""] = window.location.hash
    .replace(/^#\/?/, "")
    .split("/");
  return { page: VALID_PAGES.includes(page) ? page : "home", arg };
}

export default function App() {
  const [initialHash] = useState(readHash);
  const [page, setPage] = useState(initialHash.page);
  const [authMode, setAuthMode] = useState(
    initialHash.page === "auth" && initialHash.arg === "signin"
      ? "signin"
      : "signup"
  );

  const [user, setUser] = useState(null);
  const [booting, setBooting] = useState(Boolean(getToken()));
  const [completed, setCompleted] = useState([]);
  const [badges, setBadges] = useState([]);
  const [unlocked, setUnlocked] = useState([1]);
  const [lockLevels, setLockLevels] = useState(true);
  const [progressReady, setProgressReady] = useState(false);
  const [selectedLevelId, setSelectedLevelId] = useState(
    initialHash.page === "playground" ? Number(initialHash.arg) || null : null
  );
  const [showNavbarProfile, setShowNavbarProfile] = useState(false);
  const selectedLesson =
    lessons.find((lesson) => lesson.id === selectedLevelId) || null;

  function setSelectedLesson(lesson) {
    setSelectedLevelId(lesson ? lesson.id : null);
  }

  const [theme, setTheme] = useState(() =>
    document.documentElement.dataset.theme === "dark" ? "dark" : "light"
  );

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // penyimpanan tidak tersedia: tema tetap berlaku selama halaman terbuka
    }
  }

  const isGuru = user?.role === "guru" || user?.role === "admin"; // guru dan admin: semua level terbuka
  const isStaff = Boolean(user) && user.role !== "siswa";

  let view = page;
  if (!booting) {
    const levelLocked =
      !isGuru &&
      selectedLesson &&
      progressReady &&
      lockLevels &&
      !unlocked.includes(selectedLesson.id);

    if (!user && PROTECTED_PAGES.includes(page)) view = "auth";
    else if (user && page === "auth") view = "dashboard";
    else if (page === "playground" && (!selectedLesson || levelLocked))
      view = "dashboard";
    else if (page === "users" && !isStaff) view = "dashboard";
  }
  const viewAuthMode = view === "auth" && page !== "auth" ? "signin" : authMode;

  function scrollTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function navigate(nextPage) {
    setShowNavbarProfile(false);
    if (nextPage === "signup" || nextPage === "signin") {
      if (user) {
        setPage("dashboard");
      } else {
        setAuthMode(nextPage);
        setPage("auth");
      }
    } else if (PROTECTED_PAGES.includes(nextPage) && !user) {
      setAuthMode("signin");
      setPage("auth");
    } else if (nextPage === "users" && !isStaff) {
      setPage("dashboard");
    } else {
      setPage(nextPage);
    }

    scrollTop();
  }

  const refreshUser = useCallback(async () => {
    const res = await api.get("/users/me");
    setUser(res.data);
    return res.data;
  }, []);

  const loadProgress = useCallback(async () => {
    try {
      const [lessonsRes, badgesRes] = await Promise.all([
        api.get("/learn/lessons"),
        api.get("/users/me/badges"),
      ]);
      setCompleted(lessonsRes.data.completed || []);
      setUnlocked(lessonsRes.data.unlocked_levels || [1]);
      setLockLevels(lessonsRes.data.lock_levels !== false);
      setBadges(badgesRes.data || []);
    } catch {
      // Gagal memuat progres: halaman tetap tampil dengan data kosong
    } finally {
      setProgressReady(true);
    }
  }, []);

  function clearSession() {
    setToken(null);
    setUser(null);
    setShowNavbarProfile(false);
    setCompleted([]);
    setBadges([]);
    setUnlocked([1]);
    setProgressReady(false);
    setSelectedLevelId(null);
  }

  useEffect(() => {
    if (!getToken()) return;
    api
      .get("/users/me")
      .then((res) => {
        setUser(res.data);
        loadProgress();
      })
      .catch(() => setToken(null))
      .finally(() => setBooting(false));
  }, [loadProgress]);

  useEffect(() => {
    setUnauthorizedHandler(() => {
      clearSession();
      setAuthMode("signin");
      setPage("auth");
    });
  }, []);

  const hashReady = useRef(false);
  useEffect(() => {
    let hash = view;
    if (view === "auth") hash += `/${viewAuthMode}`;
    if (view === "playground" && selectedLevelId)
      hash += `/${selectedLevelId}`;
    const target = `#${hash}`;
    // Halaman playground menambahkan "/bab/tampilan" sendiri; jangan dihapus saat sinkronisasi
    const cur = window.location.hash;
    if (cur !== target && !cur.startsWith(target + "/")) {
      if (hashReady.current) window.history.pushState(null, "", target);
      else window.history.replaceState(null, "", target);
    }
    hashReady.current = true;
  }, [view, viewAuthMode, selectedLevelId]);

  useEffect(() => {
    function onPopState() {
      const { page: nextPage, arg } = readHash();
      setPage(nextPage);
      if (nextPage === "auth")
        setAuthMode(arg === "signin" ? "signin" : "signup");
      if (nextPage === "playground") setSelectedLevelId(Number(arg) || null);
    }
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  function handleAuthed(loggedInUser) {
    setUser(loggedInUser);
    loadProgress();
    setPage("dashboard");
    scrollTop();
  }

  function handleLogout() {
    // Hapus draf & progres lokal agar tidak terbaca pengguna berikutnya di perangkat yang sama
    try {
      Object.keys(localStorage)
        .filter((k) => k.startsWith("cf-progress:"))
        .forEach((k) => localStorage.removeItem(k));
    } catch {
      // abaikan
    }
    clearSession();
    setPage("home");
    scrollTop();
  }

  async function handleCheckLesson(levelNo, lessonId, code) {
    const res = await api.post("/learn/lessons/check", {
      level_no: levelNo,
      lesson_id: String(lessonId),
      code,
    });
    return res.data;
  }

  async function handleLessonComplete(levelNo, lessonId, code) {
    const res = await api.post("/learn/lessons/complete", {
      level_no: levelNo,
      lesson_id: String(lessonId),
      code,
    });
    await Promise.all([refreshUser(), loadProgress()]);
    return res.data;
  }

  function getLessonsDataForCurrentLevel() {
    if (!selectedLesson) return basicLessonsData;

    if (selectedLesson.id === 1) {
      return basicLessonsData;
    } else if (selectedLesson.id === 2) {
      return advancedLessonsData;
    } else if (selectedLesson.id === 3) {
      return cssBasicLessons;
    } else if (selectedLesson.id === 4) {
      return cssAdvancedLessons;
    } else if (selectedLesson.id === 5) {
      return javaBasicLessons;
    } else if (selectedLesson.id === 6) {
      return javaAdvancedLessons;
    }
    return basicLessonsData;
  }

  const completedIdsForLevel = selectedLesson
    ? completed
        .filter((item) => item.level_no === selectedLesson.id)
        .map((item) => Number(item.lesson_id))
    : [];

  const profileKey = user?.id || user?.email || "default";
  const savedAbout = (() => {
    if (!user) return "";
    try {
      return localStorage.getItem(`codefleks_about_${profileKey}`) || "";
    } catch {
      return "";
    }
  })();

  return (
    <div className="app">
      <header className="navbar">
        <button
          className="logo"
          onClick={() => navigate("home")}
          aria-label="CODEFLEKS beranda"
        >
          <Mascot className="nav-logo-img" />
          <span>CODEFLEKS</span>
        </button>

        <nav className="nav-links" aria-label="Navigasi utama">
          <button
            className={view === "home" ? "aktif" : ""}
            onClick={() => navigate("home")}
          >
            HOME
          </button>

          <button
            className={view === "contact" ? "aktif" : ""}
            onClick={() => navigate("contact")}
          >
            CONTACT
          </button>

          {user ? (
            <>
              <button
                className={
                  view === "dashboard" || view === "playground" ? "aktif" : ""
                }
                onClick={() => navigate("dashboard")}
              >
                DASHBOARD
              </button>

              <button
                className={view === "leaderboard" ? "aktif" : ""}
                onClick={() => navigate("leaderboard")}
              >
                PERINGKAT
              </button>

              <button
                className={view === "profile" ? "aktif" : ""}
                onClick={() => navigate("profile")}
              >
                PROFIL
              </button>

              {isStaff && (
                <button
                  className={view === "users" ? "aktif" : ""}
                  onClick={() => navigate("users")}
                >
                  PENGGUNA
                </button>
              )}

              <button onClick={handleLogout}>KELUAR</button>
            </>
          ) : (
            <>
              <button
                className={
                  view === "auth" && viewAuthMode === "signup" ? "aktif" : ""
                }
                onClick={() => navigate("signup")}
              >
                SIGN UP
              </button>

              <button
                className={
                  view === "auth" && viewAuthMode === "signin" ? "aktif" : ""
                }
                onClick={() => navigate("signin")}
              >
                SIGN IN
              </button>
            </>
          )}

          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={
              theme === "dark"
                ? "Aktifkan mode terang"
                : "Aktifkan mode gelap"
            }
            title={theme === "dark" ? "Mode terang" : "Mode gelap"}
          >
            {theme === "dark" ? "☀️" : "🌙"}
          </button>

          {user && (
            <div
              style={{
                position: "relative",
                display: "inline-flex",
                alignItems: "center",
              }}
            >
              <button
                type="button"
                onClick={() => setShowNavbarProfile((prev) => !prev)}
                aria-label="Info profil singkat"
                title="Info profil"
                style={{
                  width: "34px",
                  height: "34px",
                  borderRadius: "50%",
                  border: "2px solid currentColor",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  background: "transparent",
                  padding: 0,
                  overflow: "hidden",
                }}
              >
                <Avatar avatar={user.avatar} size={30} />
              </button>

              {showNavbarProfile && (
                <div
                  className="section-box"
                  style={{
                    position: "absolute",
                    top: "calc(100% + 10px)",
                    right: 0,
                    width: "265px",
                    zIndex: 50,
                    padding: "14px",
                    textAlign: "left",
                    boxShadow: "0 10px 24px rgba(0, 0, 0, 0.14)",
                  }}
                >
                  <p style={{ margin: "2px 0", fontSize: "0.9rem" }}>
                    <strong>Nama:</strong> {user.username}
                  </p>
                  <p style={{ margin: "2px 0", fontSize: "0.9rem" }}>
                    <strong>Email:</strong> {user.email}
                  </p>
                  <p style={{ margin: "2px 0 10px", fontSize: "0.85rem" }}>
                    <strong>Tentang:</strong> {savedAbout || "-"}
                  </p>
                  <button
                    type="button"
                    className="btn-primary"
                    style={{
                      width: "100%",
                      padding: "6px 10px",
                      fontSize: "0.85rem",
                    }}
                    onClick={() => navigate("profile")}
                  >
                    Atur Profil, Avatar &amp; Gender
                  </button>
                </div>
              )}
            </div>
          )}
        </nav>
      </header>

      {booting ? (
        <main className="page-content">
          <p className="muted-note">Memuat...</p>
        </main>
      ) : (
        <>
          {view === "home" && <HomePage navigate={navigate} />}

          {view === "dashboard" && user && (
            <DashboardPage
              user={user}
              completed={completed}
              badges={badges}
              navigate={navigate}
              setSelectedLesson={setSelectedLesson}
              unlocked={unlocked}
              lockLevels={lockLevels}
              isGuru={isGuru}
              avatar={user.avatar}
            />
          )}

          {view === "playground" && user && (
            <PlaygroundPage
              key={selectedLesson?.id || 0}
              navigate={navigate}
              lessonTitle={
                selectedLesson?.title || "Tantangan Coding Interaktif"
              }
              lessonsData={getLessonsDataForCurrentLevel()}
              levelNo={selectedLesson?.id || 1}
              storageKey={`cf-progress:${user.id ?? user.username}:${selectedLesson?.id || 1}`}
              completedIds={completedIdsForLevel}
              onCheck={(lessonId, code) =>
                handleCheckLesson(selectedLesson?.id || 1, lessonId, code)
              }
              onComplete={(lessonId, code) =>
                handleLessonComplete(selectedLesson?.id || 1, lessonId, code)
              }
            />
          )}

          {view === "leaderboard" && user && <RankingPage user={user} />}

          {view === "profile" && user && (
            <ProfilePage
              user={user}
              badges={badges}
              completed={completed}
              refreshUser={refreshUser}
            />
          )}

          {view === "users" && isStaff && <UsersPage user={user} />}

          {view === "auth" && (
            <AuthPage
              mode={viewAuthMode}
              setMode={setAuthMode}
              onAuthed={handleAuthed}
            />
          )}

          {view === "contact" && <ContactPage navigate={navigate} />}
        </>
      )}

      <footer className="footer">
        <div className="footer-brand">
          <Mascot />
          <strong>CODEFLEKS</strong>
        </div>

        <p>Belajar coding dengan cara yang lebih mudah dan menyenangkan.</p>

        <button onClick={() => navigate("home")}>Kembali ke Beranda</button>

        <small>
          © {new Date().getFullYear()} CODEFLEKS. Media pembelajaran coding.
        </small>
      </footer>
    </div>
  );
}