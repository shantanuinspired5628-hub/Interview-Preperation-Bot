import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { BookOpen, Mic, ArrowRight, Gauge, Building2, Sparkles } from "lucide-react";
import { AppBar } from "../components/AppBar";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.09, ease: [0.22, 1, 0.36, 1] },
  }),
};

function Home() {
  const navigate = useNavigate();
  const [role, setRole] = useState("");
  const [difficulty, setDifficulty] = useState("Medium");
  const [company, setCompany] = useState("Google");
  const [roleError, setRoleError] = useState(false);

  const startInterview = () => {
    if (!role) {
      setRoleError(true);
      return;
    }
    navigate("/interview", { state: { role, difficulty, company } });
  };

  return (
    <div className="page">
      <AppBar role="Candidate" />

      <div className="container">
        <motion.div
          initial="hidden"
          animate="show"
          variants={fadeUp}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            marginTop: 40,
            marginBottom: 56,
            gap: 18,
          }}
        >
          <span className="eyebrow">
            <Sparkles size={12} strokeWidth={2.4} />
            AI-Powered Interview Practice
          </span>
          <h1 className="h-display">
            Interview Prep, <span style={{ color: "var(--primary)" }}>reimagined.</span>
          </h1>
          <p className="lead" style={{ maxWidth: 620 }}>
            Choose how you'd like to prepare today — deep-dive career tools or a live AI mock
            interview tailored to your target role.
          </p>
        </motion.div>

        <div className="grid-2">
          {/* Preparation Hub */}
          <motion.div
            role="button"
            tabIndex={0}
            aria-label="Open Preparation Hub"
            custom={1}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            whileHover={{ y: -4 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            onClick={() => navigate("/career-assistant")}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                navigate("/career-assistant");
              }
            }}
            className="panel panel-lg panel-hover"
            style={{ padding: 36, cursor: "pointer" }}
          >
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 14,
                background: "var(--fg)",
                color: "var(--bg)",
                display: "grid",
                placeItems: "center",
              }}
            >
              <BookOpen size={24} strokeWidth={2} />
            </div>
            <h2 className="h-title" style={{ marginTop: 28 }}>
              Preparation Hub
            </h2>
            <p className="text-muted" style={{ marginTop: 10, lineHeight: 1.7 }}>
              Resume analysis, project viva, career roadmap, HR round rehearsal and technical
              deep-dives — every tool you need to land the role.
            </p>
            <div
              style={{
                marginTop: 28,
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                color: "var(--primary)",
                fontWeight: 600,
                fontSize: 14,
              }}
            >
              Open Preparation
              <ArrowRight size={16} />
            </div>
          </motion.div>

          {/* Mock interview form */}
          <motion.div
            custom={2}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="panel panel-lg"
            style={{ padding: 32 }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                paddingBottom: 20,
                marginBottom: 22,
                borderBottom: "1px solid var(--border)",
              }}
            >
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 12,
                  background: "var(--primary)",
                  color: "#fff",
                  display: "grid",
                  placeItems: "center",
                }}
              >
                <Mic size={20} strokeWidth={2} />
              </div>
              <div>
                <h2 className="h-section">AI Mock Interview</h2>
                <p className="text-sm text-muted" style={{ marginTop: 3 }}>
                  Practice with a live AI interviewer
                </p>
              </div>
            </div>

            <div className="stack">
              <div className="field">
                <label className="field-label" htmlFor="role">
                  Select Role
                </label>
                <select
                  id="role"
                  className="select"
                  value={role}
                  onChange={(e) => {
                    setRole(e.target.value);
                    setRoleError(false);
                  }}
                  style={roleError ? { borderColor: "var(--danger)" } : undefined}
                >
                  <option value="">Choose role</option>
                  <option>Frontend Developer</option>
                  <option>Backend Developer</option>
                  <option>Full Stack Developer</option>
                  <option>React Developer</option>
                  <option>Node.js Developer</option>
                </select>
                {roleError && (
                  <span className="field-error">Please select a role to continue</span>
                )}
              </div>

              <div className="field">
                <label className="field-label" htmlFor="difficulty">
                  <Gauge size={11} style={{ verticalAlign: "middle", marginRight: 4 }} />
                  Difficulty
                </label>
                <select
                  id="difficulty"
                  className="select"
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value)}
                >
                  <option>Easy</option>
                  <option>Medium</option>
                  <option>Hard</option>
                </select>
              </div>

              <div className="field">
                <label className="field-label" htmlFor="company">
                  <Building2 size={11} style={{ verticalAlign: "middle", marginRight: 4 }} />
                  Company Style
                </label>
                <select
                  id="company"
                  className="select"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                >
                  <option>Google</option>
                  <option>Amazon</option>
                  <option>Microsoft</option>
                  <option>Meta</option>
                </select>
              </div>

              <motion.button
                onClick={startInterview}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                className="btn btn-indigo btn-lg btn-block"
                style={{ marginTop: 6 }}
              >
                Start AI Interview
                <ArrowRight size={17} />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default Home;
