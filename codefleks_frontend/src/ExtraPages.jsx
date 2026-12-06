import { useCallback, useEffect, useState } from "react";
import "./ExtraPages.css";
import { api } from "./api";
import { levelLessons, levelTitles } from "./levels";
import { AVATARS, DEFAULT_AVATAR, GENDERS, Avatar, genderEmoji } from "./Avatar";

const ROLE_LABEL = { siswa: "Siswa", guru: "Guru", admin: "Admin" };
const MEDAL = ["🥇", "🥈", "🥉"];

function Loading() {
  return (
    <main className="page-content">
      <p className="muted-note">Memuat...</p>
    </main>
  );
}

// ================= PAPAN PERINGKAT =================
export function RankingPage({ user }) {
  const [rows, setRows] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/leaderboard")
      .then((res) => setRows(res.data || []))
      .catch((err) => {
        setError(err.message);
        setRows([]);
      });
  }, []);

  if (!rows) return <Loading />;

  return (
    <main className="page-content">
      <section className="page-banner">
        <span className="eyebrow">PAPAN PERINGKAT</span>
        <h1>Peringkat Siswa</h1>
        <p>Kumpulkan XP dengan menyelesaikan bab materi, lalu lihat posisimu di antara siswa lain.</p>
      </section>

      <section className="section-box">
        {error && <p className="form-error" role="alert">{error}</p>}
        {rows.length === 0 && !error ? (
          <p className="muted-note">Belum ada peserta. Jadilah yang pertama mengumpulkan XP!</p>
        ) : (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr><th>#</th><th>Pengguna</th><th>XP</th></tr>
              </thead>
              <tbody>
                {rows.map((row, index) => (
                  <tr key={row.id} className={row.id === user.id ? "me" : ""}>
                    <td>{MEDAL[index] || index + 1}</td>
                    <td>
                      <span className="rank-user">
                        <Avatar avatar={row.avatar} size={28} />
                        {row.username}{genderEmoji(row.gender) && ` ${genderEmoji(row.gender)}`}
                        {row.id === user.id ? " (kamu)" : ""}
                      </span>
                    </td>
                    <td>{row.total_xp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}

// ================= PROFIL =================
export function ProfilePage({ user, badges, completed, refreshUser }) {
  const userKey = user?.id || user?.email || "default";
  const aboutStorageKey = `codefleks_about_${userKey}`;

  // Gender lama (versi sebelumnya disimpan di browser) dipakai sebagai nilai awal
  const [avatar, setAvatar] = useState(user.avatar || DEFAULT_AVATAR);
  const [gender, setGender] = useState(() => {
    if (user.gender) return user.gender;
    try {
      return localStorage.getItem(`codefleks_gender_${userKey}`) || "";
    } catch {
      return "";
    }
  });
  const [about, setAbout] = useState(() => {
    try {
      return localStorage.getItem(aboutStorageKey) || "";
    } catch {
      return "";
    }
  });
  const [form, setForm] = useState({ username: user.username, password: "" });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function goToAvatarPicker() {
    document.getElementById("avatar-picker")?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  async function handleSave(event) {
    event.preventDefault();
    setMessage("");
    setError("");

    const body = {};
    const username = form.username.trim();
    const trimmedAbout = about.trim();

    if (username !== user.username) {
      if (username.length < 3) return setError("Username minimal 3 karakter.");
      body.username = username;
    }
    if (avatar !== (user.avatar || DEFAULT_AVATAR)) body.avatar = avatar;
    if (gender && gender !== user.gender) body.gender = gender;
    if (form.password) {
      if (form.password.length < 6) return setError("Password minimal 6 karakter.");
      body.password = form.password;
    }

    try {
      localStorage.setItem(aboutStorageKey, trimmedAbout);
    } catch {
      // Penyimpanan lokal tidak tersedia
    }

    if (Object.keys(body).length === 0) {
      setAbout(trimmedAbout);
      return setMessage("Profil berhasil diperbarui.");
    }

    setBusy(true);
    try {
      await api.put("/users/me", body);
      await refreshUser();
      setAbout(trimmedAbout);
      setForm({ username, password: "" });
      setMessage("Profil berhasil diperbarui.");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  const badgeNames = badges.map((b) => b.badge?.name);

  return (
    <main className="page-content">
      <section className="dashboard-welcome">
        <div>
          <span className="eyebrow">PROFIL SAYA</span>
          <h1>{user.username} {genderEmoji(gender)}</h1>
          <p>{user.email} · {ROLE_LABEL[user.role] || user.role}</p>
          {about && <p style={{ marginTop: "6px", opacity: 0.9 }}>{about}</p>}
        </div>

        <button
          type="button"
          className="profile-avatar profile-avatar-btn"
          onClick={goToAvatarPicker}
          title="Klik untuk ganti avatar"
          aria-label="Ganti avatar"
        >
          <Avatar avatar={avatar} size={75} />
        </button>
      </section>

      <section className="stats-grid">
        <div className="stat-card"><span>Total XP</span><strong>{user.total_xp}</strong></div>
        <div className="stat-card"><span>Streak</span><strong>{user.streak} hari</strong></div>
        <div className="stat-card"><span>Bab selesai</span><strong>{completed.length}</strong></div>
        <div className="stat-card"><span>Badge</span><strong>{badges.length} / {Object.keys(levelLessons).length}</strong></div>
      </section>

      <section className="section-box extra-section">
        <h2>Koleksi Badge</h2>
        <div className="badge-grid">
          {Object.keys(levelLessons).map((level) => {
            const earned = badgeNames.includes(`Level ${level} Selesai`);
            return (
              <div className={`badge-card ${earned ? "" : "badge-muted"}`} key={level}>
                <span>🏅</span>
                <strong>L{level}</strong>
                <small>{earned ? "Diraih" : "Belum diraih"}</small>
              </div>
            );
          })}
        </div>
      </section>

      <section className="section-box extra-section">
        <h2>Progres per Level</h2>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr><th>Level</th><th>Bab selesai</th></tr>
            </thead>
            <tbody>
              {Object.entries(levelLessons).map(([level, list]) => (
                <tr key={level}>
                  <td>{levelTitles[level]}</td>
                  <td>{completed.filter((c) => c.level_no === Number(level)).length} / {list.length}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section-box extra-section">
        <h2>Edit Profil</h2>
        <form className="profile-form" onSubmit={handleSave}>
          <label htmlFor="profile-username">Username</label>
          <input id="profile-username" name="username" value={form.username} onChange={updateField} />

          <label htmlFor="profile-email">Email</label>
          <input id="profile-email" value={user.email} disabled readOnly />

          <label id="avatar-picker">Avatar</label>
          <div className="avatar-options" role="radiogroup" aria-label="Pilih avatar">
            {AVATARS.map((item) => (
              <button
                type="button"
                key={item.id}
                role="radio"
                aria-checked={avatar === item.id}
                aria-label={item.label}
                title={item.label}
                className={`avatar-option ${avatar === item.id ? "selected" : ""}`}
                onClick={() => setAvatar(item.id)}
              >
                <Avatar avatar={item.id} size={72} />
              </button>
            ))}
          </div>

          <label>Gender</label>
          <div className="gender-options" role="radiogroup" aria-label="Pilih gender">
            {GENDERS.map((item) => (
              <button
                type="button"
                key={item.id}
                role="radio"
                aria-checked={gender === item.id}
                aria-label={item.label}
                title={item.label}
                className={`gender-option ${gender === item.id ? "selected" : ""}`}
                onClick={() => setGender(item.id)}
              >
                {item.emoji}
              </button>
            ))}
          </div>

          <label htmlFor="profile-about">Tentang (opsional, boleh diisi atau dikosongkan)</label>
          <textarea
            id="profile-about"
            name="about"
            rows={3}
            placeholder="Tulis tentang dirimu (boleh dikosongkan)..."
            value={about}
            onChange={(e) => setAbout(e.target.value)}
          />

          <label htmlFor="profile-password">Password baru (kosongkan jika tidak diganti)</label>
          <input id="profile-password" name="password" type="password" value={form.password} onChange={updateField} autoComplete="new-password" />

          {error && <p className="form-error" role="alert">{error}</p>}
          {message && <p className="form-success" role="status">{message}</p>}
          <button className="btn-primary" disabled={busy}>{busy ? "Menyimpan..." : "SIMPAN"}</button>
        </form>
      </section>
    </main>
  );
}

// ================= PENGGUNA (guru dan admin) =================
export function UsersPage({ user }) {
  const isAdmin = user.role === "admin";
  const [rows, setRows] = useState(null);
  const [progress, setProgress] = useState({});
  const [error, setError] = useState("");
  const totalLessons = Object.values(levelLessons).reduce((sum, list) => sum + list.length, 0);

  const load = useCallback(
    () =>
      Promise.all([api.get("/users"), api.get("/learn/students")])
        .then(([usersRes, studentsRes]) => {
          setRows(usersRes.data || []);
          const map = {};
          (studentsRes.data || []).forEach((item) => {
            map[item.id] = item;
          });
          setProgress(map);
        })
        .catch((err) => {
          setError(err.message);
          setRows([]);
        }),
    []
  );
  useEffect(() => {
    load();
  }, [load]);

  async function changeRole(id, role) {
    setError("");
    try {
      await api.put(`/users/${id}/role`, { role });
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  async function removeUser(target) {
    if (!window.confirm(`Hapus pengguna ${target.username}? Tindakan ini tidak bisa dibatalkan.`)) return;
    setError("");
    try {
      await api.del(`/users/${target.id}`);
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  if (!rows) return <Loading />;

  return (
    <main className="page-content">
      <section className="page-banner">
        <span className="eyebrow">{isAdmin ? "ADMIN" : "GURU"}</span>
        <h1>Daftar Pengguna</h1>
        <p>{isAdmin ? "Kelola peran dan akun pengguna CODEFLEKS." : "Pantau pengguna dan perolehan XP mereka."}</p>
      </section>

      <section className="section-box">
        {error && <p className="form-error" role="alert">{error}</p>}
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Username</th><th>Email</th><th>Peran</th><th>XP</th><th>Progres Bab</th>{isAdmin && <th>Aksi</th>}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id}>
                  <td>{row.username}</td>
                  <td>{row.email}</td>
                  <td>
                    {isAdmin && row.id !== user.id ? (
                      <select className="inline-select" value={row.role} onChange={(e) => changeRole(row.id, e.target.value)} aria-label={`Peran ${row.username}`}>
                        <option value="siswa">Siswa</option>
                        <option value="guru">Guru</option>
                        <option value="admin">Admin</option>
                      </select>
                    ) : (
                      ROLE_LABEL[row.role] || row.role
                    )}
                  </td>
                  <td>{row.total_xp}</td>
                  <td>
                    {progress[row.id] ? (
                      <>
                        <strong>{progress[row.id].completed} / {totalLessons}</strong>
                        <br />
                        <small className="muted-note">
                          {Object.entries(levelLessons)
                            .map(([lv, list]) => `L${lv} ${progress[row.id].by_level?.[lv] || 0}/${list.length}`)
                            .join(" · ")}
                        </small>
                      </>
                    ) : (
                      "-"
                    )}
                  </td>
                  {isAdmin && (
                    <td>
                      {row.id !== user.id && (
                        <button className="link-danger" onClick={() => removeUser(row)}>Hapus</button>
                      )}
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}