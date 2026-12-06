import "./AlgorithmNote.css";

const H = 40; // tinggi node standar

function dims(n) {
  if (n.t === "dec") return { w: n.w || 150, h: 70 };
  return { w: n.w || 160, h: H };
}

function anchor(n, side) {
  const { w, h } = dims(n);
  if (side === "t") return [n.x, n.y - h / 2];
  if (side === "b") return [n.x, n.y + h / 2];
  if (side === "l") return [n.x - w / 2, n.y];
  return [n.x + w / 2, n.y];
}

function Shape({ n }) {
  const { w, h } = dims(n);
  const x = n.x - w / 2;
  const y = n.y - h / 2;
  if (n.t === "start" || n.t === "end")
    return <rect className="fc-shape fc-term" x={x} y={y} width={w} height={h} rx={h / 2} />;
  if (n.t === "dec")
    return (
      <polygon
        className="fc-shape fc-dec"
        points={`${n.x},${y} ${x + w},${n.y} ${n.x},${y + h} ${x},${n.y}`}
      />
    );
  if (n.t === "io") {
    const k = 14;
    return (
      <polygon
        className="fc-shape fc-io"
        points={`${x + k},${y} ${x + w},${y} ${x + w - k},${y + h} ${x},${y + h}`}
      />
    );
  }
  return <rect className="fc-shape fc-proc" x={x} y={y} width={w} height={h} rx="4" />;
}

function Flowchart({ flow, label }) {
  const byId = Object.fromEntries(flow.nodes.map((n) => [n.id, n]));
  return (
    <svg
      className="fc-svg"
      viewBox={`0 0 ${flow.w} ${flow.h}`}
      role="img"
      aria-label={label}
    >
      <defs>
        <marker id="fc-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" className="fc-arrowhead" />
        </marker>
      </defs>

      {flow.edges.map((e, i) => {
        const a = byId[e.from];
        const b = byId[e.to];
        const [x1, y1] = anchor(a, e.fs || "b");
        const [x2, y2] = anchor(b, e.ts || "t");
        const pts = [[x1, y1], ...(e.via || []), [x2, y2]];
        const mid = pts.length > 2 ? pts[1] : [(x1 + x2) / 2, (y1 + y2) / 2];
        return (
          <g key={i}>
            <polyline
              className={`fc-edge ${e.dash ? "fc-dash" : ""}`}
              points={pts.map((p) => p.join(",")).join(" ")}
              markerEnd="url(#fc-arrow)"
            />
            {e.label && (
              <text
                className="fc-label"
                x={e.fs === "r" ? x1 + 8 : e.fs === "l" ? x1 - 8 : x1 + 8}
                y={e.fs === "r" || e.fs === "l" ? y1 - 6 : y1 + 16}
                textAnchor={e.fs === "l" ? "end" : "start"}
              >
                {e.label}
              </text>
            )}
          </g>
        );
      })}

      {flow.nodes.map((n) => (
        <g key={n.id}>
          <Shape n={n} />
          <text className="fc-text" x={n.x} y={n.y} textAnchor="middle" dominantBaseline="central">
            {n.text}
          </text>
        </g>
      ))}
    </svg>
  );
}

export default function AlgorithmNote({ note }) {
  if (!note) return null;
  return (
    <section className="algo-note" aria-label="Notasi algoritma">
      <h3>
        <span aria-hidden="true">🧩</span> Notasi Algoritma: {note.title}
      </h3>
      <p className="algo-intro">{note.intro}</p>

      <div className={`algo-grid ${note.flow ? "" : "algo-single"}`}>
        <div>
          <h4>Pseudocode</h4>
          <pre className="algo-code" tabIndex={0}>{note.pseudo.join("\n")}</pre>
          {note.js && (
            <>
              <h4>Versi JavaScript</h4>
              <pre className="algo-code algo-js" tabIndex={0}>{note.js}</pre>
            </>
          )}
        </div>
        {note.flow && (
          <div>
            <h4>Flowchart</h4>
            <Flowchart flow={note.flow} label={`Flowchart: ${note.title}`} />
          </div>
        )}
      </div>
    </section>
  );
}
