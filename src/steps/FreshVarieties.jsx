import { SPECIES } from '../data'

const CheckIcon = () => (
  <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 6l3 3 5-5" />
  </svg>
)

const occasionRecommend = {
  everyday: ['pink-oyster', 'shiitake', 'chestnut'],
  special:  ['lions-mane', 'king-trumpet', 'shiitake'],
  wellness: ['lions-mane', 'reishi', 'shiitake'],
}

export default function FreshVarieties({ occasion, selected, onToggle, onNext }) {
  const recommended = occasionRecommend[occasion] || []
  const freshSpecies = Object.values(SPECIES).filter(s => s.availableFresh)

  return (
    <div className="step">
      <p className="step-eyebrow">Fresh Varieties</p>
      <h2 className="step-heading">Which varieties<br /><em>speak to you?</em></h2>
      <p className="step-sub">Pick as many as you like. Our recommended picks for your occasion are highlighted.</p>

      <div className="choice-grid two-col scroll-area">
        {freshSpecies.map(s => {
          const isSelected = selected.includes(s.id)
          const isRecommended = recommended.includes(s.id)
          return (
            <button
              key={s.id}
              className={`choice-card ${isSelected ? 'multi-selected' : ''}`}
              onClick={() => onToggle(s.id)}
            >
              <div className="card-check"><CheckIcon /></div>
              {isRecommended && (
                <div className="card-tag sage">For you</div>
              )}
              <span className="card-icon">{s.emoji}</span>
              <div className="card-name">{s.name}</div>
              <div className="card-scientific">{s.scientific}</div>
              <div className="card-benefit">
                <span>✦</span> {s.benefit}
              </div>
              <div className="card-price">from ${s.fresh.small}</div>
            </button>
          )
        })}
      </div>

      {selected.length > 0 && (
        <div className="fact-box" style={{ margin: '16px 0 24px' }}>
          <div className="fact-box-label">Your selection</div>
          <div className="fact-box-text">
            {selected.length === 1
              ? `${SPECIES[selected[0]]?.name} — ${SPECIES[selected[0]]?.tagline}`
              : `${selected.map(id => SPECIES[id]?.name).join(', ')} — a beautiful combination.`
            }
          </div>
        </div>
      )}

      <div className="cta-wrap">
        <button className="btn-primary" onClick={onNext} disabled={selected.length === 0}>
          {selected.length === 0 ? 'Choose at least one' : `Continue with ${selected.length} variet${selected.length === 1 ? 'y' : 'ies'}`}
          {selected.length > 0 && (
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          )}
        </button>
      </div>
    </div>
  )
}
