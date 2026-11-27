import { useState } from "react";
import { motion } from "framer-motion";
import { FileText, Upload, Sparkles, CheckCircle2 } from "lucide-react";
import { API_BASE_URL } from "../utils/apiConfig";
import { AppBar, BackLink } from "../components/AppBar";
import { renderMarkdown } from "../components/Markdown";
import AppLoader from "../components/AppLoader";

const features = [
  "ATS Match Score",
  "Resume Strengths",
  "Missing Skills & Keywords",
  "Section-by-Section Analysis",
  "Improvement Recommendations",
  "Interview Readiness Assessment",
];

function ResumeCheck() {
  const [file, setFile] = useState(null);
  const [jobRole, setJobRole] = useState("");
  const [requiredSkills, setRequiredSkills] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const analyzeResume = async () => {
    if (!jobRole.trim()) {
      alert("Please enter the target job role");
      return;
    }
    if (!file) {
      alert("Please upload a PDF or DOCX resume");
      return;
    }
    try {
      setLoading(true);
      setResult("");
      const formData = new FormData();
      formData.append("resume", file);
      formData.append("jobRole", jobRole);
      formData.append("requiredSkills", requiredSkills);
      formData.append("jobDescription", jobDescription);
      const response = await fetch(`${API_BASE_URL}/api/preparation/resume`, {
        method: "POST",
        body: formData,
      });
      const data = await response.json();
      if (!data.success) throw new Error(data.message);
      setResult(data.result);
    } catch (error) {
      setResult(`Error: ${error.message || "Failed to analyze resume"}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <AppBar role="Prep · Resume" right={<BackLink />} />

      <div className="container">
        <div className="prep-hero animate-rise">
          <span className="eyebrow">
            <Sparkles size={12} strokeWidth={2.4} />
            Resume Analysis
          </span>
          <h1 className="h-title" style={{ fontSize: 30, marginTop: 10 }}>
            Resume Check
          </h1>
          <p className="lead">
            Enter your target job role and upload your resume to get an ATS analysis, keyword
            gaps, strengths, and personalized improvement suggestions — scored against that
            specific role.
          </p>
        </div>

        <div className="grid-split">
          <div className="stack">
            <motion.div
              className="panel"
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              style={{ padding: 22 }}
            >
              <div className="field-label" style={{ marginBottom: 14 }}>
                Target Job Role
              </div>
              <div className="stack">
                <div className="field">
                  <label className="field-label">Job Role</label>
                  <input
                    className="input"
                    placeholder="e.g. Frontend Developer"
                    value={jobRole}
                    onChange={(e) => setJobRole(e.target.value)}
                  />
                </div>
                <div className="field">
                  <label className="field-label">Required Skills (optional)</label>
                  <input
                    className="input"
                    placeholder="e.g. React, JavaScript, REST APIs, Git"
                    value={requiredSkills}
                    onChange={(e) => setRequiredSkills(e.target.value)}
                  />
                </div>
                <div className="field">
                  <label className="field-label">Job Description (optional)</label>
                  <textarea
                    className="textarea"
                    rows={4}
                    placeholder="Paste the job description for more accurate scoring…"
                    value={jobDescription}
                    onChange={(e) => setJobDescription(e.target.value)}
                  />
                </div>
              </div>
            </motion.div>

            <motion.div
              className="panel"
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.04 }}
              style={{ padding: 22 }}
            >
              <div className="field-label" style={{ marginBottom: 14 }}>
                Upload Resume
              </div>
              <label
                htmlFor="resume-file"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 10,
                  padding: "26px 16px",
                  border: "1.5px dashed var(--border-strong)",
                  borderRadius: 12,
                  background: "var(--surface-2)",
                  cursor: "pointer",
                  transition: "background-color .15s ease",
                }}
              >
                <Upload size={22} color="var(--primary)" />
                <div className="text-sm" style={{ fontWeight: 600 }}>
                  {file ? file.name : "Choose PDF or DOCX"}
                </div>
                <div className="text-xs text-muted">Max 5 MB · PDF, DOC, DOCX</div>
                <input
                  id="resume-file"
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={(e) => setFile(e.target.files[0])}
                  style={{ display: "none" }}
                />
              </label>

              <button
                className="btn btn-indigo btn-lg btn-block"
                onClick={analyzeResume}
                disabled={loading}
                style={{ marginTop: 16 }}
              >
                {loading ? "Analyzing…" : "Check My Resume"}
              </button>
            </motion.div>

            <motion.div
              className="panel"
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              style={{ padding: 22 }}
            >
              <div className="field-label" style={{ marginBottom: 14 }}>
                What You'll Get
              </div>
              <div className="stack" style={{ gap: 10 }}>
                {features.map((f) => (
                  <div key={f} className="row" style={{ gap: 10 }}>
                    <CheckCircle2 size={15} color="var(--primary)" />
                    <span className="text-sm">{f}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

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
                  <FileText size={22} />
                </div>
                <div className="state-title">No resume uploaded</div>
                <div className="state-sub">
                  Enter your target job role and upload your PDF or DOCX resume to receive a
                  role-based ATS and readiness report.
                </div>
              </div>
            )}
            {loading && (
              <div className="state-loading">
                <AppLoader size={44} />
                <div className="text-sm" style={{ color: "var(--primary)", fontWeight: 500 }}>
                  Analyzing your resume…
                </div>
              </div>
            )}
            {!loading && result && (
              <div className="animate-fade">
                <div
                  className="field-label"
                  style={{ paddingBottom: 14, borderBottom: "1px solid var(--border)", marginBottom: 8 }}
                >
                  Resume Analysis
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
//hello
export default ResumeCheck;
