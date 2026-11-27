import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  MessageSquare,
  FileText,
  Code2,
  Compass,
  Users,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { AppBar, BackLink } from "../components/AppBar";

const tools = [
  {
    title: "Mock Interview",
    description:
      "Practice technical interviews with AI-generated questions and detailed feedback.",
    path: "/prep/mock-interview",
    Icon: MessageSquare,
  },
  {
    title: "Resume Check",
    description: "Get ATS score, keyword analysis, and actionable resume improvements.",
    path: "/prep/resume-check",
    Icon: FileText,
  },
  {
    title: "Project Viva",
    description: "Prepare for project discussions and deep-dive architecture questions.",
    path: "/prep/project-viva",
    Icon: Code2,
  },
  {
    title: "Career Roadmap",
    description: "Generate a personalized learning roadmap aligned to your target role.",
    path: "/prep/career-roadmap",
    Icon: Compass,
  },
  {
    title: "HR Round",
    description:
      "Practice behavioral and situational interview questions with AI evaluation.",
    path: "/prep/hr-round",
    Icon: Users,
  },
];

function CareerAssistant() {
  const navigate = useNavigate();

  return (
    <div className="page">
      <AppBar
        role="Candidate"
        right={<BackLink to="/">Back to home</BackLink>}
      />

      <div className="container">
        <div className="prep-hero animate-rise">
          <span className="eyebrow">
            <Sparkles size={12} strokeWidth={2.4} />
            AI Career Assistant
          </span>
          <h1 className="h-title" style={{ fontSize: 36, marginTop: 12 }}>
            Interview Preparation Hub
          </h1>
          <p className="lead" style={{ maxWidth: 640 }}>
            Everything you need to crack interviews — resume optimization, project viva, HR
            preparation, career planning, and AI-powered mock interviews.
          </p>
        </div>

        <div className="grid-hub stagger">
          {tools.map((tool, idx) => {
            const { Icon } = tool;
            return (
              <motion.div
                key={tool.title}
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 320, damping: 24 }}
                className="panel panel-hover"
                onClick={() => navigate(tool.path)}
                style={{ padding: 26, cursor: "pointer", position: "relative" }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 20,
                    right: 20,
                    height: 2,
                    background: "var(--primary)",
                    opacity: 0.9,
                    borderRadius: "0 0 4px 4px",
                  }}
                />
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 12,
                    background: "var(--primary-soft)",
                    color: "var(--primary)",
                    display: "grid",
                    placeItems: "center",
                    marginBottom: 20,
                  }}
                >
                  <Icon size={20} strokeWidth={2} />
                </div>
                <h3 className="h-section" style={{ fontSize: 16 }}>
                  {tool.title}
                </h3>
                <p className="text-sm text-muted" style={{ marginTop: 8, lineHeight: 1.65 }}>
                  {tool.description}
                </p>
                <div
                  style={{
                    marginTop: 22,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 4,
                    color: "var(--primary)",
                    fontSize: 13,
                    fontWeight: 600,
                  }}
                >
                  Open
                  <ArrowRight size={14} />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default CareerAssistant;
