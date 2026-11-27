import { useState } from "react";
import { motion } from "framer-motion";
import { MessageSquare, Sparkles } from "lucide-react";
import { AppBar, BackLink } from "../components/AppBar";
import { renderMarkdown } from "../components/Markdown";
import AppLoader from "../components/AppLoader";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "https://intervue.site";

function MockInterview() {
  const [role, setRole] = useState("");
  const [experience, setExperience] = useState("");
  const [topic, setTopic] = useState("");
  const [question, setQuestion] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleExplain = async () => {
    if (!question.trim()) {
      alert("Please enter a question");
      return;
    }
    setLoading(true);
    setResult("");
    try {
      const response = await fetch(`${API_BASE}/api/mock-interview/explain`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role, experience, topic, question }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || data.message || "Failed to generate response");
      }
      setResult(data.result || data.response || "No response generated.");
    } catch (error) {
      console.error(error);
      setResult(
        `Error: ${error.message}\n\nCheck:\n1. Backend is running\n2. Gemini API key exists\n3. Route is mounted correctly`
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <AppBar role="Prep · Mock Interview" right={<BackLink />} />

      <div className="container">
        <div className="prep-hero animate-rise">
          <span className="eyebrow">
            <Sparkles size={12} strokeWidth={2.4} />
            AI Mock Interview
          </span>
          <h1 className="h-title" style={{ fontSize: 30, marginTop: 10 }}>
            Mock Interview
          </h1>
          <p className="lead">
            Generate detailed interview answers and preparation tips using AI. Ideal for polishing
            technical answers before the real screen.
          </p>
        </div>

        <div className="grid-split">
          {/* Left form */}
          <motion.div
            className="panel panel-lg"
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            style={{ padding: 22 }}
          >
            <div className="row" style={{ gap: 12, marginBottom: 18 }}>
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 10,
                  background: "var(--primary-soft)",
                  color: "var(--primary)",
                  display: "grid",
                  placeItems: "center",
                }}
              >
                <MessageSquare size={18} />
              </div>
              <div>
                <div className="h-section" style={{ fontSize: 15 }}>
                  Question Details
                </div>
                <div className="text-xs text-muted">Everything the AI needs to respond</div>
              </div>
            </div>

            <div className="stack">
              <div className="field">
                <label className="field-label">Role</label>
                <input
                  className="input"
                  placeholder="e.g. Frontend Developer"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                />
              </div>
              <div className="field">
                <label className="field-label">Experience</label>
                <input
                  className="input"
                  placeholder="e.g. 2 years"
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                />
              </div>
              <div className="field">
                <label className="field-label">Topic</label>
                <input
                  className="input"
                  placeholder="e.g. React"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                />
              </div>
              <div className="field">
                <label className="field-label">Interview Question</label>
                <textarea
                  className="textarea"
                  rows={7}
                  placeholder="Paste or write the interview question…"
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                />
              </div>
              <button
                className="btn btn-indigo btn-lg btn-block"
                onClick={handleExplain}
                disabled={loading}
              >
                {loading ? "Generating…" : "Generate Answer"}
              </button>
            </div>
          </motion.div>

          {/* Right result */}
          <motion.div
            className="panel panel-lg"
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            style={{ padding: 26, minHeight: 460 }}
          >
            {!loading && !result && (
              <div className="state-empty">
                <div className="state-icon">
                  <MessageSquare size={22} />
                </div>
                <div className="state-title">No answer generated yet</div>
                <div className="state-sub">
                  Fill in the details on the left and click Generate Answer to receive a detailed
                  AI response.
                </div>
              </div>
            )}
            {loading && (
              <div className="state-loading">
                <AppLoader size={44} />
                <div className="text-sm" style={{ color: "var(--primary)", fontWeight: 500 }}>
                  Generating AI response…
                </div>
              </div>
            )}
            {!loading && result && (
              <div className="animate-fade">
                <div
                  className="field-label"
                  style={{ paddingBottom: 14, borderBottom: "1px solid var(--border)", marginBottom: 8 }}
                >
                  AI Interview Feedback
                </div>
                {renderMarkdown(result)}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default MockInterview;
