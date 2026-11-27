import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Sparkles, Printer, ArrowRight } from "lucide-react";
import { API_BASE_URL } from "../utils/apiConfig";
import { AppBar } from "../components/AppBar";
import AppLoader from "../components/AppLoader";

function scoreColor(v, max = 10) {
  const pct = (v / max) * 100;
  if (pct >= 75) return "var(--success)";
  if (pct >= 50) return "var(--warning)";
  return "var(--danger)";
}
function ringColor(v) {
  if (v >= 75) return "var(--success)";
  if (v >= 50) return "var(--warning)";
  return "var(--danger)";
}

function badgeChip(rec) {
  const r = String(rec || "").toLowerCase();
  if (r.includes("no")) return "chip chip-danger";
  if (r.includes("border")) return "chip chip-warning";
  return "chip chip-success";
}

function ScoreRing({ value = 0 }) {
  const R = 42;
  const C = 2 * Math.PI * R;
  const pct = Math.max(0, Math.min(100, value));
  const offset = C - (pct / 100) * C;
  return (
    <div className="report-ring">
      <svg width="108" height="108" viewBox="0 0 108 108">
        <circle className="ring-bg" cx="54" cy="54" r={R} />
        <circle
          className="ring-fill"
          cx="54"
          cy="54"
          r={R}
          stroke={ringColor(value)}
          strokeDasharray={C}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="report-ring-label">
        <div style={{ textAlign: "center" }}>
          <div className="report-ring-num">{value}</div>
          <div className="text-xs text-muted">/ 100</div>
        </div>
      </div>
    </div>
  );
}

function ScoreCard({ title, value = 0 }) {
  return (
    <motion.div
      className="score-card"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="field-label" style={{ marginBottom: 12 }}>
        {title}
      </div>
      <div>
        <span className="score-value">{value}</span>
        <span className="text-xs text-muted" style={{ marginLeft: 4 }}>
          /10
        </span>
      </div>
      <div className="score-bar">
        <div className="score-bar-fill" style={{ width: `${value * 10}%`, background: scoreColor(value) }} />
      </div>
    </motion.div>
  );
}

async function runEvaluation(role, interviewData) {
  const response = await fetch(`${API_BASE_URL}/api/evaluate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ role, interviewData }),
  });
  const data = await response.json();
  if (!data.success) throw new Error(data.message || "Evaluation failed");
  return data.evaluation;
}

function Report() {
  const location = useLocation();
  const navigate = useNavigate();

  const answers = location.state?.answers || [];
  const role = location.state?.role || "Software Engineer";

  const [loading, setLoading] = useState(true);
  const [evaluation, setEvaluation] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const result = await runEvaluation(role, answers);
        setEvaluation(result);
      } catch (err) {
        console.error(err);
        setError("Evaluation failed. Please try again.");
      } finally {
        setLoading(false);
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const qaItems = answers.map((item, i) => ({
    ...item,
    aiFeedback: evaluation?.questionAnalysis?.[i]?.feedback || null,
    aiScore: evaluation?.questionAnalysis?.[i]?.score ?? null,
  }));

  if (loading) {
    return (
      <div className="page">
        <AppBar role="Report" />
        <div style={{ minHeight: "70vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16 }}>
          <AppLoader size={44} />
          <p className="text-muted">Evaluating your performance…</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page">
        <AppBar role="Report" />
        <div style={{ minHeight: "70vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16, textAlign: "center", padding: 24 }}>
          <p style={{ color: "var(--danger)" }}>{error}</p>
          <button className="btn btn-indigo" onClick={() => navigate("/")}>
            Back Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <AppBar role="Report" />

      <div className="container-narrow stack-lg">
        {/* header */}
        <motion.div
          className="animate-rise"
          style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 16, paddingBottom: 20, borderBottom: "1px solid var(--border)" }}
        >
          <div>
            <span className="eyebrow">
              <Sparkles size={12} strokeWidth={2.4} />
              Interview Report
            </span>
            <h1 className="h-title" style={{ fontSize: 30, marginTop: 12 }}>
              Performance Evaluation
            </h1>
            <p className="text-sm text-muted" style={{ marginTop: 6 }}>
              {role}
            </p>
          </div>
          {evaluation?.recommendation && (
            <span className={badgeChip(evaluation.recommendation)} style={{ height: 28, padding: "0 14px" }}>
              {evaluation.recommendation}
            </span>
          )}
        </motion.div>

        {/* overall */}
        <motion.div
          className="panel panel-lg"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.05 }}
          style={{ padding: 28, display: "flex", alignItems: "center", gap: 28 }}
        >
          <ScoreRing value={evaluation?.overall ?? 0} />
          <div>
            <div className="field-label">Overall Score</div>
            <p style={{ marginTop: 8, color: "#2f2b23", lineHeight: 1.6 }}>
              {evaluation?.feedback || "No feedback available."}
            </p>
          </div>
        </motion.div>

        {/* score grid */}
        <div className="grid-4 stagger">
          <ScoreCard title="Technical" value={evaluation?.technical ?? 0} />
          <ScoreCard title="Communication" value={evaluation?.communication ?? 0} />
          <ScoreCard title="Confidence" value={evaluation?.confidence ?? 0} />
          <ScoreCard title="Problem Solving" value={evaluation?.problemSolving ?? 0} />
        </div>

        {/* strengths + improvements */}
        <div className="grid-2">
          <div className="panel" style={{ padding: 22 }}>
            <div className="field-label" style={{ marginBottom: 14 }}>
              Strengths
            </div>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 10 }}>
              {(evaluation?.strengths || []).map((s, i) => (
                <li key={i} style={{ paddingLeft: 18, position: "relative", color: "#2f2b23", lineHeight: 1.55 }}>
                  <span
                    style={{
                      position: "absolute",
                      left: 0,
                      top: 8,
                      width: 6,
                      height: 6,
                      borderRadius: "50%",
                      background: "var(--success)",
                    }}
                  />
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div className="panel" style={{ padding: 22 }}>
            <div className="field-label" style={{ marginBottom: 14 }}>
              Areas to Improve
            </div>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 10 }}>
              {(evaluation?.improvements || []).map((s, i) => (
                <li key={i} style={{ paddingLeft: 18, position: "relative", color: "#2f2b23", lineHeight: 1.55 }}>
                  <span
                    style={{
                      position: "absolute",
                      left: 0,
                      top: 8,
                      width: 6,
                      height: 6,
                      borderRadius: "50%",
                      background: "var(--warning)",
                    }}
                  />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* summary */}
        <div className="panel" style={{ padding: 22 }}>
          <div className="field-label" style={{ marginBottom: 14 }}>
            Interview Summary
          </div>
          <div className="stack">
            {qaItems.map((item, i) => (
              <div
                key={i}
                className="panel"
                style={{ padding: 18, background: "var(--surface-2)", border: "1px solid var(--border)" }}
              >
                <div className="row" style={{ justifyContent: "space-between", marginBottom: 8 }}>
                  <span className="chip">Q{String(i + 1).padStart(2, "0")}</span>
                  {item.aiScore !== null && (
                    <span
                      className="chip text-mono"
                      style={{ color: scoreColor(item.aiScore), background: "var(--surface)" }}
                    >
                      {item.aiScore}/10
                    </span>
                  )}
                </div>
                <p style={{ fontWeight: 600, color: "var(--fg)", marginBottom: 8 }}>
                  {item.question}
                </p>
                <div className="field-label" style={{ marginBottom: 4 }}>
                  Your Answer
                </div>
                <p className="text-sm text-muted" style={{ lineHeight: 1.65 }}>
                  {item.answer || "No answer provided."}
                </p>
                {item.aiFeedback && (
                  <p
                    className="text-sm"
                    style={{
                      marginTop: 10,
                      paddingTop: 10,
                      borderTop: "1px solid var(--border)",
                      color: "var(--fg-muted)",
                      fontStyle: "italic",
                      lineHeight: 1.6,
                    }}
                  >
                    {item.aiFeedback}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="row" style={{ gap: 12 }}>
          <button className="btn btn-indigo btn-lg" style={{ flex: 1 }} onClick={() => navigate("/")}>
            Start New Interview <ArrowRight size={16} />
          </button>
          <button className="btn btn-ghost btn-lg" onClick={() => window.print()}>
            <Printer size={14} />
            Export
          </button>
        </div>
      </div>
    </div>
  );
}

export default Report;
