import { getAddonsByContext } from '../data'

const CheckIcon = () => (
  <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 6l3 3 5-5" />
  </svg>
)

export default function Addons({ path, cultivationMethod, experience, selected, onToggle, onNext }) {
  const addons = getAddonsByContext(path, cultivationMethod, experience)

  const contextLabel = path === 'fresh' ? 'Fresh Mushrooms'
    : cultivationMethod === 'liquid-culture' ? 'Liquid Culture'
    : cultivationMethod === 'grow-kit' ? 'Grow Kit'
    : 'Substrate'

  const headings = {
    fresh: 'Complete your first delivery',
    'liquid-culture': 'Complete your setup',
    'grow-kit': 'Give your kit every advantage',
    substrate: 'Gear up for substrate work',
  }

  const headingKey = path === 'fresh' ? 'fresh' : cultivationMethod
  const heading = headings[headingKey] || 'A few things to complete your kit'

  const addonsTotal = addons
    .filter(a => selected.includes(a.id))
    .reduce((sum, a) => sum + a.price, 0)

  return (
    <div className="step">
      <p className="step-eyebrow">{contextLabel}</p>
      <h2 className="step-heading"><em>{heading}</em></h2>
      <p className="step-sub">
        Our foragers hand-picked these for your setup. Each one makes a genuine difference. Tap to add.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 16 }}>
        {addons.map(addon => {
          const isSelected = selected.includes(addon.id)
          return (
            <button
              key={addon.id}
              className={`addon-card ${isSelected ? 'selected' : ''}`}
              onClick={() => onToggle(addon.id)}
            >
              <div className="addon-check">
                <CheckIcon />
              </div>
              <div className="addon-info">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
                  <div className="addon-name">{addon.name}</div>
                  <span
                    style={{
                      fontSize: '0.62rem',
                      padding: '1px 7px',
                      borderRadius: '100px',
                      border: '1px solid var(--gold-border)',
                      color: 'var(--gold)',
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {addon.tag}
                  </span>
                </div>
                <div className="addon-desc">{addon.description}</div>
              </div>
              <div className="addon-price">${addon.price}</div>
            </button>
          )
        })}
      </div>

      {selected.length > 0 && (
        <div
          style={{
            textAlign: 'center',
            fontSize: '0.82rem',
            color: 'var(--text-muted)',
            padding: '10px 0',
          }}
        >
          {selected.length} add-on{selected.length > 1 ? 's' : ''} added · <span style={{ color: 'var(--gold)' }}>${addonsTotal}</span>
        </div>
      )}

      <div className="cta-wrap">
        <button className="btn-primary" onClick={onNext}>
          {selected.length > 0 ? 'Continue to summary' : 'Skip & see summary'}
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <path d="M3 8h10M9 4l4 4-4 4" />
          </svg>
        </button>
      </div>
    </div>
  )
}
