import { FRESH_FREQUENCIES } from '../data'

const CheckIcon = () => (
  <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 6l3 3 5-5" />
  </svg>
)

export default function FreshFrequency({ selected, onSelect, onNext }) {
  return (
    <div className="step">
      <p className="step-eyebrow">Delivery</p>
      <h2 className="step-heading">How <em>often?</em></h2>
      <p className="step-sub">Subscriptions save you money and guarantee your weekly fungi fix. Cancel any time, no friction.</p>

      <div className="choice-grid scroll-area">
        {Object.values(FRESH_FREQUENCIES).map(f => (
          <button
            key={f.id}
            className={`choice-card ${selected === f.id ? 'selected' : ''}`}
            onClick={() => onSelect(f.id)}
          >
            <div className="card-check"><CheckIcon /></div>
            {f.discount > 0 && (
              <div className="card-tag sage">Save {Math.round(f.discount * 100)}%</div>
            )}
            <div className="card-name" style={{ marginTop: f.discount > 0 ? 0 : 4 }}>{f.label}</div>
            <div className="card-sub" style={{ marginTop: 4 }}>{f.sublabel}</div>
            <div className="card-sub" style={{ marginTop: 6 }}>{f.description}</div>
          </button>
        ))}
      </div>

      <div className="fact-box" style={{ marginTop: 20 }}>
        <div className="fact-box-label">Freshness guarantee</div>
        <div className="fact-box-text">
          Every order is harvested to order. If you're not completely satisfied with the freshness, we'll replace it or refund you — full stop.
        </div>
      </div>

      <div className="cta-wrap">
        <button className="btn-primary" onClick={onNext} disabled={!selected}>
          Continue
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <path d="M3 8h10M9 4l4 4-4 4" />
          </svg>
        </button>
      </div>
    </div>
  )
}
