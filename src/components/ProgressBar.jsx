export default function ProgressBar({ current, total, label }) {
  const pct = Math.min(100, Math.round((current / total) * 100))
  const dots = Array.from({ length: total })

  return (
    <div className="progress-wrap">
      <div className="progress-label">
        <span>{label}</span>
        <span>{current} of {total}</span>
      </div>
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${pct}%` }} />
      </div>
      <div className="progress-dots" role="list" aria-hidden="true">
        {dots.map((_, i) => (
          <div
            key={i}
            className={`progress-dot ${i < current - 1 ? 'done' : i === current - 1 ? 'active' : ''}`}
          />
        ))}
      </div>
    </div>
  )
}
