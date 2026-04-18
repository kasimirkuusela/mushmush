import { SPECIES } from '../data'

const CheckIcon = () => (
  <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 6l3 3 5-5" />
  </svg>
)

const DifficultyDots = ({ level }) => {
  const levels = { beginner: 1, intermediate: 2, advanced: 3 }
  const filled = levels[level] || 1
  return (
    <div className="difficulty">
      {[1, 2, 3].map(i => (
        <div key={i} className={`difficulty-dot ${i <= filled ? 'filled' : 'empty'}`} />
      ))}
      <span style={{ marginLeft: 4 }}>{level}</span>
    </div>
  )
}

export default function CultivationSpecies({ method, selected, onSelect, onNext }) {
  const priceKey = method === 'liquid-culture' ? 'liquidCulture'
    : method === 'grow-kit' ? 'growKit'
    : 'substrate'

  const methodLabel = method === 'liquid-culture' ? 'Liquid Culture'
    : method === 'grow-kit' ? 'Grow Kit'
    : 'Substrate'

  const getPriceLabel = (species) => {
    if (method === 'substrate') return `$${species.substrate.pricePerBag}/bag`
    return `$${species[priceKey]?.price}`
  }

  const facts = {
    'lions-mane': 'Supports nerve growth factor (NGF) production — the basis of its cognitive reputation.',
    'pink-oyster': 'Colonizes in as little as 10 days at room temperature. One of the fastest-fruiting species.',
    'shiitake': 'Contains lentinan, a polysaccharide studied for immune modulation since the 1960s.',
    'reishi': 'Revered in Traditional Chinese Medicine for over 2,000 years as "the herb of spiritual potency."',
    'king-trumpet': 'Unlike most oysters, the stem is the prize. Dense, meaty, magnificent.',
    'chestnut': 'Thrives in cooler temperatures where other species struggle. A great autumn companion.',
  }

  return (
    <div className="step">
      <p className="step-eyebrow">{methodLabel}</p>
      <h2 className="step-heading">Which mushroom<br /><em>calls to you?</em></h2>
      <p className="step-sub">Each species has its own character. Choose the one that speaks to yours.</p>

      <div className="choice-grid two-col scroll-area">
        {Object.values(SPECIES).map(s => (
          <button
            key={s.id}
            className={`choice-card ${selected === s.id ? 'selected' : ''}`}
            onClick={() => onSelect(s.id)}
          >
            <div className="card-check"><CheckIcon /></div>
            <span className="card-icon">{s.emoji}</span>
            <div className="card-name">{s.name}</div>
            <div className="card-scientific">{s.scientific}</div>
            <DifficultyDots level={s.difficulty} />
            <div className="card-benefit">
              <span>✦</span> {s.benefit}
            </div>
            <div className="card-price">{getPriceLabel(s)}</div>
          </button>
        ))}
      </div>

      {selected && (
        <div className="fact-box" style={{ margin: '16px 0 24px' }}>
          <div className="fact-box-label">Did you know</div>
          <div className="fact-box-text">{facts[selected]}</div>
        </div>
      )}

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
