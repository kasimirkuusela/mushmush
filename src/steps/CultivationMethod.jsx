const CheckIcon = () => (
  <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 6l3 3 5-5" />
  </svg>
)

const methods = [
  {
    id: 'liquid-culture',
    emoji: '🧪',
    name: 'Liquid Culture',
    sub: 'Syringe of living mycelium',
    desc: 'Pure genetics, maximum control. Inoculate your own grain or agar. For the devoted grower who wants to understand the full cycle.',
    price: 'from $10',
    tag: 'Most versatile',
  },
  {
    id: 'grow-kit',
    emoji: '📦',
    name: 'Grow Kits',
    sub: 'Colonized block, ready to fruit',
    desc: 'Everything you need in one box. Just open, mist, and watch them grow. Your first flush in as little as 7 days.',
    price: 'from $28',
    tag: 'Best for beginners',
  },
  {
    id: 'substrate',
    emoji: '🌾',
    name: 'Substrate Bags',
    sub: 'Pre-sterilized bulk substrate',
    desc: 'Sterilized hardwood, Masters Mix or coco coir. Ready to inoculate. Scale up your operation without the prep work.',
    price: 'from $3.50/bag',
    tag: 'Best value at scale',
  },
]

export default function CultivationMethod({ selected, onSelect, onNext }) {
  return (
    <div className="step">
      <p className="step-eyebrow">Cultivation</p>
      <h2 className="step-heading">How do you want<br />to <em>begin?</em></h2>
      <p className="step-sub">Each method suits a different level of involvement. There's no wrong answer.</p>

      <div className="choice-grid scroll-area">
        {methods.map(m => (
          <button
            key={m.id}
            className={`choice-card ${selected === m.id ? 'selected' : ''}`}
            onClick={() => onSelect(m.id)}
          >
            <div className="card-check"><CheckIcon /></div>
            <div className="card-tag">{m.tag}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
              <span style={{ fontSize: '1.6rem' }}>{m.emoji}</span>
              <div>
                <div className="card-name">{m.name}</div>
                <div className="card-scientific">{m.sub}</div>
              </div>
            </div>
            <div className="card-sub">{m.desc}</div>
            <div className="card-price">{m.price}</div>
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
