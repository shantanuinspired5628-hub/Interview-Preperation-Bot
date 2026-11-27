import { useState } from "react";
import { motion } from "framer-motion";
import { Code2, Sparkles } from "lucide-react";
import { API_BASE_URL } from "../utils/apiConfig";
import { AppBar, BackLink } from "../components/AppBar";
import { renderMarkdown } from "../components/Markdown";
import AppLoader from "../components/AppLoader";

function ProjectViva() {
  const [role, setRole] = useState("");
  const [experience, setExperience] = useState("");
  const [projectName, setProjectName] = useState("");
  const [description, setDescription] = useState("");
  const [techStack, setTechStack] = useState("");
  const [github, setGithub] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");

  const generateQuestions = async () => {
    if (!projectName || !description) {
      alert("Please fill in the project name and description");
      return;
    }
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE_URL}/api/preparation/viva`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role, experience, projectName, description, techStack, github }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Failed to generate questions");
      setResult(data.result);
    } catch (error) {
      setResult("Failed to generate viva questions.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <AppBar role="Prep · Project Viva" right={<BackLink />} />

      <div className="container">
        <div className="prep-hero animate-rise">
          <span className="eyebrow">
            <Sparkles size={12} strokeWidth={2.4} />
            Project Viva
          </span>
          <h1 className="h-title" style={{ fontSize: 30, marginTop: 10 }}>
            Project Viva
          </h1>
          <p className="lead">
            Describe your project and receive AI-generated viva questions covering architecture,
            design decisions, scalability, and real-world trade-offs.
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
            <div className="grid-2" style={{ gap: 14, marginBottom: 14 }}>
              <div className="field">
                <label className="field-label">Target Role</label>
                <input
                  className="input"
                  placeholder="e.g. Backend Engineer"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                />
              </div>
              <div className="field">
                <label className="field-label">Experience</label>
                <input
                  className="input"
                  placeholder="e.g. 3 years"
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                />
              </div>
            </div>

            <div className="stack">
              <div className="field">
                <label className="field-label">Project Name</label>
                <input
                  className="input"
                  placeholder="e.g. Realtime Analytics Dashboard"
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                />
              </div>
              <div className="field">
                <label className="field-label">Description</label>
                <textarea
                  className="textarea"
                  rows={5}
                  placeholder="Briefly describe what the project does and your role in it"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>
              <div className="field">
                <label className="field-label">Tech Stack</label>
                <input
                  className="input"
                  placeholder="e.g. React, Node, Postgres, Redis"
                  value={techStack}
                  onChange={(e) => setTechStack(e.target.value)}
                />
              </div>
              <div className="field">
                <label className="field-label">GitHub (optional)</label>
                <input
                  className="input"
                  placeholder="https://github.com/…"
                  value={github}
                  onChange={(e) => setGithub(e.target.value)}
                />
              </div>
              <button
                className="btn btn-indigo btn-lg btn-block"
                onClick={generateQuestions}
                disabled={loading}
              >
                {loading ? "Generating…" : "Generate Viva Questions"}
              </button>
            </div>
          </motion.div>

          <motion.div
            className="panel panel-lg"
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            style={{ padding: 26, minHeight: 500 }}
          >
            {!result && !loading && (
              <div className="state-empty">
                <div className="state-icon">
                  <Code2 size={22} />
                </div>
                <div className="state-title">No questions yet</div>
                <div className="state-sub">
                  Fill in your project details on the left to generate a set of viva questions.
                </div>
              </div>
            )}
            {loading && (
              <div className="state-loading">
                <AppLoader size={44} />
                <div className="text-sm" style={{ color: "var(--primary)", fontWeight: 500 }}>
                  Generating viva questions…
                </div>
              </div>
            )}
            {!loading && result && (
              <div className="animate-fade">
                <div
                  className="field-label"
                  style={{ paddingBottom: 14, borderBottom: "1px solid var(--border)", marginBottom: 8 }}
                >
                  Project Viva Questions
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

export default ProjectViva;
