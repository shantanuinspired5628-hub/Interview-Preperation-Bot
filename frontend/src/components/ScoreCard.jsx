/**
 * ScoreCard shared component (kept for compatibility with older imports).
 * The Report page renders its own inline score cards for the premium layout.
 */
function ScoreCard({ title, value = 0, max = 10 }) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  const color = pct >= 75 ? "var(--success)" : pct >= 50 ? "var(--warning)" : "var(--danger)";
  return (
    <div className="score-card">
      <div className="field-label" style={{ marginBottom: 10 }}>
        {title}
      </div>
      <div>
        <span className="score-value">{value}</span>
        <span className="text-xs text-muted" style={{ marginLeft: 4 }}>
          /{max}
        </span>
      </div>
      <div className="score-bar">
        <div className="score-bar-fill" style={{ width: `${pct}%`, background: color }} />
      </div>
    </div>
  );
}

export default ScoreCard;
