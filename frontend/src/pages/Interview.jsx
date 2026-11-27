import { useEffect, useState, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Volume2,
  Pause,
  Play,
  Clock,
  Camera,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import AppLoader from "../components/AppLoader";
import { speak } from "../utils/speech";
import { API_BASE_URL } from "../utils/apiConfig";
import { AppBar } from "../components/AppBar";
import VoiceRecorder from "../components/VoiceRecorder";

function Interview() {
  const navigate = useNavigate();
  const location = useLocation();

  const role = location.state?.role || "Frontend Developer";
  const difficulty = location.state?.difficulty || "Medium";
  const company = location.state?.company || "Google";

  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answer, setAnswer] = useState("");
  const [answers, setAnswers] = useState([]);
  const [submitting] = useState(false);
  const [timeLeft, setTimeLeft] = useState(900);
  const [isPaused, setIsPaused] = useState(false);
  const answersRef = useRef([]);

  const fetchQuestions = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await fetch(`${API_BASE_URL}/api/question`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role, difficulty, company }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Failed to generate questions");
      if (!data.questions || !Array.isArray(data.questions))
        throw new Error("Invalid question format received");
      setQuestions(data.questions);
    } catch (err) {
      setError(err.message || "Unable to generate interview questions.");
    } finally {
      setLoading(false);
    }
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    fetchQuestions();
  }, []);

  useEffect(() => {
    if (questions.length > 0) {
      window.speechSynthesis.cancel();
      setIsPaused(false);
      speak(questions[currentQuestion]);
    }
  }, [currentQuestion, questions]);

  useEffect(() => {
    setAnswer("");
  }, [currentQuestion]);

  useEffect(() => {
    answersRef.current = answers;
  }, [answers]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          navigate("/report", { state: { answers: answersRef.current, role } });
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handlePauseResume = () => {
    if (isPaused) {
      window.speechSynthesis.resume();
      setIsPaused(false);
    } else {
      window.speechSynthesis.pause();
      setIsPaused(true);
    }
  };

  const handleReplay = () => {
    window.speechSynthesis.cancel();
    setIsPaused(false);
    speak(questions[currentQuestion]);
  };

  const handleNext = () => {
    window.speechSynthesis.cancel();
    setIsPaused(false);
    const updated = [
      ...answers,
      { question: questions[currentQuestion], answer: answer.trim() },
    ];
    setAnswers(updated);
    setAnswer("");
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((p) => p + 1);
    } else {
      navigate("/report", { state: { answers: updated, role } });
    }
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const mmss = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  const progress = questions.length ? ((currentQuestion + 1) / questions.length) * 100 : 0;
  const wordCount = answer.trim().split(/\s+/).filter(Boolean).length;
  const isLast = currentQuestion === questions.length - 1;

  if (loading) {
    return (
      <div className="page">
        <AppBar role="Candidate" />
        <div
          style={{
            minHeight: "70vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 16,
          }}
        >
          <AppLoader size={44} />
          <p className="text-muted">Generating your interview questions…</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page">
        <AppBar role="Candidate" />
        <div
          style={{
            minHeight: "70vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 16,
            padding: 24,
            textAlign: "center",
          }}
        >
          <p style={{ color: "var(--danger)" }}>{error}</p>
          <button className="btn btn-indigo" onClick={fetchQuestions}>
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <AppBar
        role="Live Interview"
        right={
          <div className="row" style={{ gap: 8 }}>
            <span className="chip">{role}</span>
            <span className="chip">{difficulty}</span>
            <span className="chip chip-primary">{company}</span>
            <span className="iv-timer">
              <Clock size={13} />
              {mmss}
            </span>
          </div>
        }
      />

      <div className="iv-shell">
        {/* Main column */}
        <div className="stack">
          {/* progress */}
          <div className="animate-fade" style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span className="text-xs text-muted" style={{ whiteSpace: "nowrap" }}>
              Question {currentQuestion + 1} of {questions.length}
            </span>
            <div className="iv-progress" style={{ flex: 1 }}>
              <div className="iv-progress-fill" style={{ width: `${progress}%` }} />
            </div>
            <span className="text-xs text-mono" style={{ color: "var(--primary)" }}>
              {Math.round(progress)}%
            </span>
          </div>

          {/* question */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuestion}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="panel"
            >
              <div className="panel-head">
                <div className="row" style={{ gap: 10 }}>
                  <span className="chip chip-primary">
                    Q{String(currentQuestion + 1).padStart(2, "0")}
                  </span>
                  <span className="text-xs text-muted">Technical Question</span>
                </div>
                <div className="row" style={{ gap: 8 }}>
                  <button className="btn btn-ghost" onClick={handleReplay} style={{ height: 34, padding: "0 12px" }}>
                    <Volume2 size={14} /> Replay
                  </button>
                  <button
                    className={`btn btn-ghost ${isPaused ? "chip-warning" : ""}`}
                    onClick={handlePauseResume}
                    style={{ height: 34, padding: "0 12px" }}
                  >
                    {isPaused ? <Play size={14} /> : <Pause size={14} />}
                    {isPaused ? "Resume" : "Pause"}
                  </button>
                </div>
              </div>
              <div className="panel-body">
                <p style={{ fontSize: 17, fontWeight: 600, lineHeight: 1.55, color: "var(--fg)" }}>
                  {questions[currentQuestion]}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* answer */}
          <div className="panel">
            <div className="panel-head">
              <span className="field-label">Your Answer</span>
              <span className="text-xs text-mono text-muted">
                {wordCount} {wordCount === 1 ? "word" : "words"}
              </span>
            </div>
            <div className={`iv-transcript ${!answer ? "empty" : ""}`}>
              {answer || "Start speaking or type your answer below…"}
            </div>
            <textarea
              className="textarea"
              rows={3}
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="…or type here"
              style={{ borderRadius: 0, border: "none", borderTop: "1px solid var(--border)" }}
            />
            <div
              style={{
                padding: "12px 16px",
                borderTop: "1px solid var(--border)",
              }}
            >
              <VoiceRecorder
                onTranscript={setAnswer}
                onClear={() => setAnswer("")}
                hasAnswer={!!answer}
              />
            </div>
          </div>

          <button
            className={`btn ${isLast ? "btn-indigo" : "btn-primary"} btn-lg btn-block`}
            disabled={!answer.trim() || submitting}
            onClick={handleNext}
          >
            {isLast ? "Finish Interview" : "Next Question"}
            <ArrowRight size={16} />
          </button>
        </div>

        {/* Sidebar */}
        <aside className="stack">
          <div className="panel">
            <div className="panel-body">
              <div className="field-label" style={{ marginBottom: 10 }}>
                Candidate View
              </div>
              <div
                style={{
                  aspectRatio: "4 / 3",
                  background: "var(--surface-2)",
                  borderRadius: 10,
                  border: "1px dashed var(--border)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  color: "var(--fg-subtle)",
                }}
              >
                <Camera size={22} />
                <span className="text-xs">Camera Off</span>
                <span className="chip chip-success">
                  <span className="dot dot-live" />
                  Live Session
                </span>
              </div>
            </div>
          </div>

          <div className="panel">
            <div className="panel-body">
              <div className="field-label" style={{ marginBottom: 12 }}>
                Session Info
              </div>
              {[
                ["Role", role],
                ["Company", company],
                ["Difficulty", difficulty],
                ["Progress", `${currentQuestion + 1}/${questions.length}`],
                ["Time Left", mmss],
              ].map(([k, v]) => (
                <div
                  key={k}
                  className="row"
                  style={{
                    justifyContent: "space-between",
                    padding: "8px 0",
                    borderBottom: "1px solid var(--border)",
                  }}
                >
                  <span className="text-xs text-muted">{k}</span>
                  <span
                    className="text-xs"
                    style={{
                      fontWeight: 600,
                      color: k === "Time Left" && timeLeft < 120 ? "var(--danger)" : "var(--fg)",
                    }}
                  >
                    {v}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="panel">
            <div className="panel-body">
              <div className="field-label" style={{ marginBottom: 12 }}>
                Questions
              </div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {questions.map((_, i) => (
                  <div
                    key={i}
                    className={`iv-tracker-dot ${
                      i < currentQuestion ? "answered" : i === currentQuestion ? "current" : ""
                    }`}
                  >
                    {i + 1}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default Interview;
