import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Logo from "./Logo";

/**
 * Shared top bar. Used on every page for a consistent premium shell.
 */
export function AppBar({ role = "Candidate", right = null }) {
  return (
    <header className="appbar">
      <Link to="/" className="appbar-brand">
        <Logo size={30} />
        <span>
          InterVue <span style={{ color: "var(--primary)" }}>Pro</span>
        </span>
      </Link>
      {right}
      <span className="appbar-role">{role}</span>
    </header>
  );
}

/**
 * Back link used inside prep pages.
 */
export function BackLink({ to = "/career-assistant", children = "Back" }) {
  const navigate = useNavigate();
  return (
    <button className="btn-link" onClick={() => navigate(to)}>
      <ArrowLeft size={14} strokeWidth={2.4} />
      {children}
    </button>
  );
}

export default AppBar;
