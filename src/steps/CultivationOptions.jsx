import { useState } from 'react'

const CheckIcon = () => (
  <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 6l3 3 5-5" />
  </svg>
)

const experiences = [
  {
    id: 'beginner',
    emoji: '🌱',
    name: 'Just starting out',
    desc: 'First time exploring fungi cultivation. You\'ll guide me through the essentials.',
    tag: 'We\'ve got you',
  },
  {
    id: 'hobbyist',
    emoji: '🧫',
    name: 'Getting the hang of it',
    desc: 'I\'ve had some successful grows. Ready to refine my technique and go deeper.',
    tag: 'Growing nicely',
  },
  {
    id: 'expert',
    emoji: '🔬',
    name: 'Seasoned cultivator',
    desc: 'I know my agar from my rye grain. I\'m here to stock up and experiment.',
    tag: 'Respect',
  },
]

const spaces = [
  {
    id: 'windowsill',
    emoji: '🪟',
    name: 'A windowsill or corner',
    desc: 'Even a few square feet is all you need to get a beautiful first flush.',
    tag: 'Perfectly doable',
  },
  {
    id: 'shelf',
    emoji: '🗄️',
    name: 'A dedicated shelf',
    desc: 'Room to grow and room to experiment. The sweet spot for most home growers.',
    tag: 'Great setup',
  },
  {
    id: 'room',
    emoji: '🏠',
    name: 'A spare room or tent',
    desc: 'Full fruiting room energy. Multiple kits, multiple species, multiple flushes.',
    tag: 'Let\'s go',
  },
]

function ExperienceStep({ selected, onSelect }) {
  return (
    <>
      <p className="step-eyebrow">Liquid Culture</p>
      <h2 className="step-heading">How's your<br /><em>mycelium journey</em><br />so far?</h2>
      <p className="step-sub">No judgment here. This helps us recommend the right add-ons for your level.</p>
      <div className="choice-grid scroll-area">
        {experiences.map(e => (
          <button
            key={e.id}
            className={`choice-card ${selected === e.id ? 'selected' : ''}`}
            onClick={() => onSelect(e.id)}
          >
            <div className="card-check"><CheckIcon /></div>
            <div className="card-tag">{e.tag}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
              <span style={{ fontSize: '1.6rem' }}>{e.emoji}</span>
              <div className="card-name">{e.name}</div>
            </div>
            <div className="card-sub">{e.desc}</div>
          </button>
        ))}
      </div>
    </>
  )
}

function SpaceStep({ selected, onSelect }) {
  return (
    <>
      <p className="step-eyebrow">Grow Kit</p>
      <h2 className="step-heading">How much room<br />are you <em>working with?</em></h2>
      <p className="step-sub">Your space shapes what we recommend. All options are perfectly workable.</p>
      <div className="choice-grid scroll-area">
        {spaces.map(s => (
          <button
            key={s.id}
            className={`choice-card ${selected === s.id ? 'selected' : ''}`}
            onClick={() => onSelect(s.id)}
          >
            <div className="card-check"><CheckIcon /></div>
            <div className="card-tag">{s.tag}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
              <span style={{ fontSize: '1.6rem' }}>{s.emoji}</span>
              <div className="card-name">{s.name}</div>
            </div>
            <div className="card-sub">{s.desc}</div>
          </button>
        ))}
      </div>
    </>
  )
}

function SubstrateQtyStep({ qty, onQtyChange }) {
  const totalPrice = (qty * 4.5).toFixed(2)
  return (
    <>
      <p className="step-eyebrow">Substrate Bags</p>
      <h2 className="step-heading">How many bags<br />do you <em>need?</em></h2>
      <p className="step-sub">
        Each bag yields 200–400g of fresh mushrooms per flush. You'll typically get 2–3 flushes per bag.
      </p>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 24 }}>
        <div className="qty-stepper">
          <button className="qty-btn" onClick={() => onQtyChange(Math.max(1, qty - 1))}>−</button>
          <div>
            <div className="qty-value">{qty}</div>
          </div>
          <span className="qty-unit">bags</span>
          <button className="qty-btn" onClick={() => onQtyChange(Math.min(50, qty + 1))}>+</button>
        </div>

        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Estimated total</div>
          <div style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', color: 'var(--gold)' }}>
            ${totalPrice}
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>
            ~{qty * 300}g–{qty * 1200}g fresh yield potential
          </div>
        </div>

        <div className="fact-box" style={{ width: '100%' }}>
          <div className="fact-box-label">Pro tip</div>
          <div className="fact-box-text">
            Starting with 5 bags gives you room to experiment with different conditions while still having plenty of substrate if some get contaminated.
          </div>
        </div>
      </div>
    </>
  )
}

export default function CultivationOptions({ method, experience, growKitSpace, substrateQty,
  onExperienceSelect, onSpaceSelect, onQtyChange, onNext }) {

  const hasSelection = method === 'liquid-culture' ? !!experience
    : method === 'grow-kit' ? !!growKitSpace
    : true

  return (
    <div className="step">
      {method === 'liquid-culture' && (
        <ExperienceStep selected={experience} onSelect={onExperienceSelect} />
      )}
      {method === 'grow-kit' && (
        <SpaceStep selected={growKitSpace} onSelect={onSpaceSelect} />
      )}
      {method === 'substrate' && (
        <SubstrateQtyStep qty={substrateQty} onQtyChange={onQtyChange} />
      )}

      <div className="cta-wrap">
        <button className="btn-primary" onClick={onNext} disabled={!hasSelection}>
          Continue
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <path d="M3 8h10M9 4l4 4-4 4" />
          </svg>
        </button>
      </div>
    </div>
  )
}
