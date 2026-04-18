import { FRESH_SIZES, SPECIES } from '../data'

const CheckIcon = () => (
  <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 6l3 3 5-5" />
  </svg>
)

export default function FreshSize({ varieties, selected, onSelect, onNext }) {
  const basePrice = varieties.length > 0
    ? Math.min(...varieties.map(id => SPECIES[id]?.fresh?.small || 0))
    : 0

  const getPriceFor = (sizeId) => {
    if (varieties.length === 0) return '—'
    const total = varieties.reduce((sum, id) => {
      const s = SPECIES[id]
      if (!s?.fresh) return sum
      const multipliers = { small: 1, regular: 1.9, family: 3.3 }
      return sum + Math.round(s.fresh.small * (multipliers[sizeId] || 1))
    }, 0)
    return `$${total}`
  }

  return (
    <div className="step">
      <p className="step-eyebrow">Quantity</p>
      <h2 className="step-heading">How much<br />would you like?</h2>

      <div
        style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border-mid)',
          borderLeft: '3px solid var(--gold)',
          borderRadius: 'var(--radius-sm)',
          padding: '12px 16px',
          marginBottom: 24,
          fontSize: '0.8rem',
          color: 'var(--text-muted)',
        }}
      >
        ✦ Harvested within 24 hours of your order and packed the same day.
      </div>

      <div className="choice-grid scroll-area">
        {Object.values(FRESH_SIZES).map(size => (
          <button
            key={size.id}
            className={`choice-card ${selected === size.id ? 'selected' : ''}`}
            onClick={() => onSelect(size.id)}
          >
            <div className="card-check"><CheckIcon /></div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 4 }}>
              <div className="card-name" style={{ fontSize: '1.4rem' }}>{size.label}</div>
              <div className="card-sub">{size.sublabel}</div>
            </div>
            <div className="card-sub">{size.description}</div>
            <div className="card-price">{getPriceFor(size.id)} total</div>
          </button>
        ))}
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
