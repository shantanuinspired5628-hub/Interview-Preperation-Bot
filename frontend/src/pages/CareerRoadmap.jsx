import { useState } from "react";
import { motion } from "framer-motion";
import { Compass, Sparkles } from "lucide-react";
import { API_BASE_URL } from "../utils/apiConfig";
import { AppBar, BackLink } from "../components/AppBar";
import { renderMarkdown } from "../components/Markdown";
import AppLoader from "../components/AppLoader";

function CareerRoadmap() {
  const [dreamRole, setDreamRole] = useState("");
  const [experience, setExperience] = useState("");
  const [skills, setSkills] = useState("");
  const [roadmap, setRoadmap] = useState("");
  const [loading, setLoading] = useState(false);

  const generateRoadmap = async () => {
    if (!dreamRole) {
      alert("Please enter your dream role");
      return;
    }
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE_URL}/api/preparation/roadmap`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ dreamRole, experience, skills }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Failed to generate roadmap");
      setRoadmap(data.result);
    } catch (error) {
      setRoadmap("Failed to generate roadmap.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <AppBar role="Prep · Roadmap" right={<BackLink />} />

      <div className="container">
        <div className="prep-hero animate-rise">
          <span className="eyebrow">
            <Sparkles size={12} strokeWidth={2.4} />
            Career Planning
          </span>
          <h1 className="h-title" style={{ fontSize: 30, marginTop: 10 }}>
            Career Roadmap
          </h1>
          <p className="lead">
            Build a personalized, step-by-step roadmap based on your dream role, current
            experience level, and existing skills.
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
            <div className="stack">
              <div className="field">
                <label className="field-label">Dream Role</label>
                <input
                  className="input"
                  placeholder="e.g. Senior Full-Stack Engineer"
                  value={dreamRole}
                  onChange={(e) => setDreamRole(e.target.value)}
                />
              </div>
              <div className="field">
                <label className="field-label">Years of Experience</label>
                <input
                  className="input"
                  placeholder="e.g. 1 year"
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                />
              </div>
              <div className="field">
                <label className="field-label">Current Skills</label>
                <textarea
                  className="textarea"
                  rows={6}
                  placeholder="e.g. React, Node.js, MongoDB, Java, DSA…"
                  value={skills}
                  onChange={(e) => setSkills(e.target.value)}
                />
              </div>
              <button
                className="btn btn-indigo btn-lg btn-block"
                onClick={generateRoadmap}
                disabled={loading}
              >
                {loading ? "Generating…" : "Build My Roadmap"}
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
            {!roadmap && !loading && (
              <div className="state-empty">
                <div className="state-icon">
                  <Compass size={22} />
                </div>
                <div className="state-title">No roadmap generated yet</div>
                <div className="state-sub">
                  Enter your dream role and current skills to generate a personalized roadmap.
                </div>
              </div>
            )}
            {loading && (
              <div className="state-loading">
                <AppLoader size={44} />
                <div className="text-sm" style={{ color: "var(--primary)", fontWeight: 500 }}>
                  Building your roadmap…
                </div>
              </div>
            )}
            {!loading && roadmap && (
              <div className="animate-fade">
                <div
                  className="field-label"
                  style={{ paddingBottom: 14, borderBottom: "1px solid var(--border)", marginBottom: 8 }}
                >
                  Your Career Roadmap
                </div>
                {renderMarkdown(roadmap)}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default CareerRoadmap;
