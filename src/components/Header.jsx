export default function Header({ onBack, showBack }) {
  return (
    <header className="header">
      <div className="header-logo">
        SPŌR
        <span>from spore to table</span>
      </div>
      {showBack && (
        <button className="header-back" onClick={onBack} aria-label="Go back">
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M10 3L5 8l5 5" />
          </svg>
          Back
        </button>
      )}
    </header>
  )
}
