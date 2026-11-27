/**
 * Legacy QuestionCard component. Kept for compatibility; the Interview page
 * now renders its own inline question card for the premium layout.
 */
function QuestionCard({ index = 1, question = "", total = 1 }) {
  return (
    <div className="panel animate-fade">
      <div className="panel-head">
        <span className="chip chip-primary">Q{String(index).padStart(2, "0")}</span>
        <span className="text-xs text-muted">
          {index} of {total}
        </span>
      </div>
      <div className="panel-body">
        <p style={{ fontSize: 16, fontWeight: 600, lineHeight: 1.6 }}>{question}</p>
      </div>
    </div>
  );
}

export default QuestionCard;
