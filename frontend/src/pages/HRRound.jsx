import { useState } from "react";
import { motion } from "framer-motion";
import { Users, Sparkles, Play } from "lucide-react";
import { API_BASE_URL } from "../utils/apiConfig";
import { AppBar, BackLink } from "../components/AppBar";
import { renderMarkdown } from "../components/Markdown";
import AppLoader from "../components/AppLoader";

const hrQuestions = [
  "Tell me about yourself.",
  "Why should we hire you?",
  "What are your strengths?",
  "What is your biggest weakness?",
  "Where do you see yourself in 5 years?",
  "Why do you want to join our company?",
  "Describe a challenging situation you faced.",
  "Tell me about a time you worked in a team.",
  "How do you handle pressure?",
  "What motivates you?",
];

function HRRound() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState("");
  const [loading, setLoading] = useState(false);

  const startInterview = () => {
    const q = hrQuestions[Math.floor(Math.random() * hrQuestions.length)];
    setQuestion(q);
    setAnswer("");
    setFeedback("");
  };

  const evaluateAnswer = async () => {
    if (!answer.trim()) {
      alert("Please enter an answer");
      return;
    }
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE_URL}/api/preparation/hr`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, answer }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message);
      setFeedback(data.result);
    } catch (error) {
      setFeedback("Failed to evaluate answer.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <AppBar role="Prep · HR Round" right={<BackLink />} />

      <div className="container">
        <div className="prep-hero animate-rise">
          <span className="eyebrow">
            <Sparkles size={12} strokeWidth={2.4} />
            Behavioral Practice
          </span>
          <h1 className="h-title" style={{ fontSize: 30, marginTop: 10 }}>
            HR Round Practice
          </h1>
          <p className="lead">
            Practice behavioral and situational interview questions and receive AI-powered feedback
            on your communication, structure, and delivery.
          </p>
        </div>

        <div className="grid-split">
          <motion.div
            className="panel panel-lg"
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            style={{ padding: 22 }}
          >
            <button className="btn btn-primary btn-lg btn-block" onClick={startInterview}>
              <Play size={14} />
              {question ? "New Question" : "Start Mock HR Round"}
            </button>

            {question && (
              <div className="stack animate-fade" style={{ marginTop: 20 }}>
                <div
                  className="panel"
                  style={{ padding: 18, background: "var(--surface-2)", border: "1px solid var(--border)" }}
                >
                  <div className="field-label" style={{ marginBottom: 8 }}>
                    Question
                  </div>
                  <p style={{ fontSize: 15, fontWeight: 600, color: "var(--fg)", lineHeight: 1.55 }}>
                    {question}
                  </p>
                </div>
                <div className="field">
                  <label className="field-label">Your Answer</label>
                  <textarea
                    className="textarea"
                    rows={8}
                    value={answer}
                    onChange={(e) => setAnswer(e.target.value)}
                    placeholder="Write your answer here…"
                  />
                </div>
                <button
                  className="btn btn-indigo btn-lg btn-block"
                  onClick={evaluateAnswer}
                  disabled={loading}
                >
                  {loading ? "Evaluating…" : "Evaluate Answer"}
                </button>
              </div>
            )}
          </motion.div>

          <motion.div
            className="panel panel-lg"
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            style={{ padding: 26, minHeight: 500 }}
          >
            {!feedback && !loading && (
              <div className="state-empty">
                <div className="state-icon">
                  <Users size={22} />
                </div>
                <div className="state-title">No session started</div>
                <div className="state-sub">
                  Click "Start Mock HR Round" to receive a question and submit your answer for
                  feedback.
                </div>
              </div>
            )}
            {loading && (
              <div className="state-loading">
                <AppLoader size={44} />
                <div className="text-sm" style={{ color: "var(--primary)", fontWeight: 500 }}>
                  Evaluating your answer…
                </div>
              </div>
            )}
            {!loading && feedback && (
              <div className="animate-fade">
                <div
                  className="field-label"
                  style={{ paddingBottom: 14, borderBottom: "1px solid var(--border)", marginBottom: 8 }}
                >
                  HR Feedback
                </div>
                {renderMarkdown(feedback)}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default HRRound;
