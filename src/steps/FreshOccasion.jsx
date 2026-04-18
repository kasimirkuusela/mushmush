const CheckIcon = () => (
  <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 6l3 3 5-5" />
  </svg>
)

const occasions = [
  {
    id: 'everyday',
    emoji: '🍳',
    name: 'Everyday cooking',
    desc: 'Upgrading weeknight dinners. Mushrooms as the star, not a side thought.',
    tag: 'Most popular',
  },
  {
    id: 'special',
    emoji: '🕯️',
    name: 'A special dinner',
    desc: 'Hosting something memorable? These will be the conversation piece on the table.',
    tag: 'Impressive',
  },
  {
    id: 'wellness',
    emoji: '🌿',
    name: 'Health & wellness',
    desc: 'Functional fungi to support your body and mind. Food as medicine.',
    tag: 'Nourishing',
  },
]

export default function FreshOccasion({ selected, onSelect, onNext }) {
  return (
    <div className="step">
      <p className="step-eyebrow">Fresh Mushrooms</p>
      <h2 className="step-heading">What's the<br /><em>mushroom for?</em></h2>
      <p className="step-sub">This helps us suggest the best varieties for your purpose.</p>

      <div className="choice-grid scroll-area">
        {occasions.map(o => (
          <button
            key={o.id}
            className={`choice-card ${selected === o.id ? 'selected' : ''}`}
            onClick={() => onSelect(o.id)}
          >
            <div className="card-check"><CheckIcon /></div>
            <div className="card-tag">{o.tag}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
              <span style={{ fontSize: '1.8rem' }}>{o.emoji}</span>
              <div className="card-name">{o.name}</div>
            </div>
            <div className="card-sub">{o.desc}</div>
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
