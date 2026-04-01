import "./QuestionCard.css";

export default function QuestionCard({ q, index, isActive, isSolved, diffColor, onToggle, onSolve }) {
  const QComponent = q.component;
  return (
    <div
      className={`question-card ${isActive ? "active" : ""} ${isSolved ? "solved" : ""}`}
      style={{ animationDelay: `${index * 0.07}s` }}
    >
      {/* Card header */}
      <div className="qcard-header" onClick={onToggle}>
        <div className="qcard-meta">
          <span className="qcard-num">Q{q.id.toString().padStart(2, "0")}</span>
          {isSolved && <span className="solved-badge">✓ Solved</span>}
        </div>
        <div className="qcard-tags">
          <span className={`tag ${diffColor}`}>{q.difficulty}</span>
          <span className="tag tag-purple">{q.tag}</span>
        </div>
        <h3 className="qcard-title">{q.title}</h3>
        <p className="qcard-sub">{q.subtitle}</p>
        <div className="qcard-toggle">
          <span>{isActive ? "▲ Collapse" : "▼ Try it"}</span>
        </div>
      </div>

      {/* Card body - accordion */}
      {isActive && (
        <div className="qcard-body">
          <div className="qcard-divider" />
          <QComponent onSolve={onSolve} />
        </div>
      )}
    </div>
  );
}
