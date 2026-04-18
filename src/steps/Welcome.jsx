import { useEffect, useRef } from 'react'

const SporeField = () => {
  const spores = Array.from({ length: 8 }, (_, i) => ({
    left: `${10 + i * 11}%`,
    delay: `${i * 0.6}s`,
    duration: `${3.5 + (i % 3)}s`,
    size: i % 2 === 0 ? 3 : 5,
    opacity: 0.3 + (i % 3) * 0.15,
  }))

  return (
    <div className="spore-field" aria-hidden="true">
      {spores.map((s, i) => (
        <div
          key={i}
          className="spore"
          style={{
            left: s.left,
            bottom: '0',
            width: s.size,
            height: s.size,
            animationDelay: s.delay,
            animationDuration: s.duration,
            opacity: s.opacity,
          }}
        />
      ))}
    </div>
  )
}

export default function Welcome({ onChoose }) {
  const ref = useRef(null)
  useEffect(() => { ref.current?.focus() }, [])

  return (
    <div className="step" ref={ref} tabIndex={-1} style={{ outline: 'none' }}>
      <div className="welcome-hero" style={{ position: 'relative' }}>
        <SporeField />
        <div className="welcome-spore" aria-hidden="true">
          <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="40" cy="40" r="38" stroke="#c9953a" strokeWidth="1" strokeDasharray="4 3" opacity="0.4" />
            <circle cx="40" cy="40" r="26" stroke="#c9953a" strokeWidth="1" opacity="0.25" />
            <circle cx="40" cy="40" r="8" fill="#c9953a" opacity="0.7" />
            <circle cx="40" cy="18" r="3" fill="#c9953a" opacity="0.5" />
            <circle cx="58" cy="29" r="2.5" fill="#c9953a" opacity="0.4" />
            <circle cx="58" cy="51" r="3.5" fill="#c9953a" opacity="0.35" />
            <circle cx="40" cy="62" r="2" fill="#c9953a" opacity="0.45" />
            <circle cx="22" cy="51" r="3" fill="#c9953a" opacity="0.3" />
            <circle cx="22" cy="29" r="2" fill="#c9953a" opacity="0.4" />
          </svg>
        </div>
        <h1 className="welcome-tagline">
          Hello,<br /><em>forager.</em>
        </h1>
        <p className="welcome-sub">
          What brings you here today?
        </p>
      </div>

      <div style={{ padding: '0 24px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        <button className="welcome-card" onClick={() => onChoose('cultivation')}>
          <span className="welcome-card-icon">🌱</span>
          <div className="welcome-card-title">Grow my own mushrooms</div>
          <div className="welcome-card-desc">
            Liquid cultures, grow kits, substrate & everything you need to cultivate at home.
          </div>
          <span className="welcome-card-arrow" aria-hidden="true">→</span>
        </button>

        <button className="welcome-card" onClick={() => onChoose('fresh')}>
          <span className="welcome-card-icon">✨</span>
          <div className="welcome-card-title">Order fresh mushrooms</div>
          <div className="welcome-card-desc">
            Curated varieties, harvested within 24 hours and delivered to your door.
          </div>
          <span className="welcome-card-arrow" aria-hidden="true">→</span>
        </button>
      </div>

      <div style={{ padding: '20px 24px 0', textAlign: 'center' }}>
        <p style={{ fontSize: '0.75rem', color: 'var(--text-dim)', lineHeight: 1.5 }}>
          We'll guide you through everything.<br />No mushroom expertise required.
        </p>
      </div>
    </div>
  )
}
