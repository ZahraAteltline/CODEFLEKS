import "./Objectives.css";
import { getObjective } from "./data/learningObjectives";
import { LEVEL_INFO, CP_INDICATORS, CP_ELEMENTS, CP_NOT_COVERED, chapterCP } from "./data/cpMapping";

// Label butir CP, mis. "BK-1" dengan tooltip rumusan CP-nya
export function CpTags({ level, chapterId }) {
  const codes = chapterCP(level, chapterId);
  if (!codes.length) return null;
  return (
    <span className="cp-tags">
      {codes.map((c) => (
        <span key={c} className="cp-tag" title={`${CP_ELEMENTS[CP_INDICATORS[c].element]}: ${CP_INDICATORS[c].cp}`}>
          {c}
        </span>
      ))}
    </span>
  );
}

// Kotak tujuan + pemetaan CP di atas daftar bab satu level
export function LevelGoalBox({ level }) {
  const info = LEVEL_INFO[level];
  if (!info) return null;
  return (
    <details className="goal-box" open>
      <summary>
        <span className={`goal-status ${info.cp.length ? "core" : "extra"}`}>{info.status}</span>
        Tujuan &amp; Capaian Level
      </summary>
      <p className="goal-main">
        Setelah menyelesaikan level ini, siswa mampu <strong>{info.goal}</strong>
      </p>
      <p className="goal-note">{info.note}</p>
      {info.cp.length > 0 && (
        <ul className="goal-cp">
          {info.cp.map((c) => (
            <li key={c}>
              <span className="cp-tag">{c}</span>
              <span>
                <strong>{CP_ELEMENTS[CP_INDICATORS[c].element]}:</strong> {CP_INDICATORS[c].cp}
                <em> Di CODEFLEKS: {CP_INDICATORS[c].here}</em>
              </span>
            </li>
          ))}
        </ul>
      )}
      {info.cp.length > 0 && (
        <p className="goal-foot">
          Bagian CP Informatika Fase E berikut belum dicakup platform ini: {CP_NOT_COVERED.join("; ")}.
        </p>
      )}
    </details>
  );
}

// Kartu tujuan bab di menu bab
export function ChapterGoalCard({ level, chapterId }) {
  const o = getObjective(level, chapterId);
  if (!o) return null;
  return (
    <section className="chapter-goal" aria-label="Tujuan pembelajaran bab ini">
      <h4>🎯 Tujuan Pembelajaran</h4>
      <p>
        Setelah bab ini, kamu mampu <strong>{o.goal}</strong>.
      </p>
      <p className="chapter-goal-evidence">
        <span>Bukti ketercapaian:</span> {o.evidence}.
      </p>
      <CpTags level={level} chapterId={chapterId} />
    </section>
  );
}
