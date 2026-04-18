import { useState, useCallback } from 'react'
import Header from './components/Header'
import ProgressBar from './components/ProgressBar'
import Welcome from './steps/Welcome'
import CultivationMethod from './steps/CultivationMethod'
import CultivationSpecies from './steps/CultivationSpecies'
import CultivationOptions from './steps/CultivationOptions'
import FreshOccasion from './steps/FreshOccasion'
import FreshVarieties from './steps/FreshVarieties'
import FreshSize from './steps/FreshSize'
import FreshFrequency from './steps/FreshFrequency'
import Addons from './steps/Addons'
import Summary from './steps/Summary'

const STEPS = {
  WELCOME: 'welcome',
  CULTIVATION_METHOD: 'cultivation-method',
  CULTIVATION_SPECIES: 'cultivation-species',
  CULTIVATION_OPTIONS: 'cultivation-options',
  FRESH_OCCASION: 'fresh-occasion',
  FRESH_VARIETIES: 'fresh-varieties',
  FRESH_SIZE: 'fresh-size',
  FRESH_FREQUENCY: 'fresh-frequency',
  ADDONS: 'addons',
  SUMMARY: 'summary',
  CONFIRMED: 'confirmed',
}

const CULTIVATION_FLOW = [
  STEPS.CULTIVATION_METHOD,
  STEPS.CULTIVATION_SPECIES,
  STEPS.CULTIVATION_OPTIONS,
  STEPS.ADDONS,
  STEPS.SUMMARY,
]

const FRESH_FLOW = [
  STEPS.FRESH_OCCASION,
  STEPS.FRESH_VARIETIES,
  STEPS.FRESH_SIZE,
  STEPS.FRESH_FREQUENCY,
  STEPS.ADDONS,
  STEPS.SUMMARY,
]

function getProgressInfo(step, path) {
  if (step === STEPS.WELCOME) return null
  const flow = path === 'cultivation' ? CULTIVATION_FLOW : FRESH_FLOW
  const idx = flow.indexOf(step)
  if (idx === -1) return null
  return { current: idx + 1, total: flow.length }
}

function getStepLabel(step) {
  const labels = {
    [STEPS.CULTIVATION_METHOD]: 'Choose method',
    [STEPS.CULTIVATION_SPECIES]: 'Choose species',
    [STEPS.CULTIVATION_OPTIONS]: 'Your setup',
    [STEPS.FRESH_OCCASION]: 'Your purpose',
    [STEPS.FRESH_VARIETIES]: 'Varieties',
    [STEPS.FRESH_SIZE]: 'Quantity',
    [STEPS.FRESH_FREQUENCY]: 'Frequency',
    [STEPS.ADDONS]: 'Add-ons',
    [STEPS.SUMMARY]: 'Review',
  }
  return labels[step] || ''
}

const initialState = {
  path: null,
  cultivationMethod: null,
  cultivationSpecies: null,
  experience: null,
  growKitSpace: null,
  substrateQty: 5,
  freshOccasion: null,
  freshVarieties: [],
  freshSize: null,
  freshFrequency: null,
  selectedAddons: [],
  completedPaths: [],
}

export default function App() {
  const [step, setStep] = useState(STEPS.WELCOME)
  const [direction, setDirection] = useState(1)
  const [animKey, setAnimKey] = useState(0)
  const [s, setS] = useState(initialState)

  const navigate = useCallback((nextStep, dir = 1, updates = {}) => {
    setDirection(dir)
    setAnimKey(k => k + 1)
    setS(prev => ({ ...prev, ...updates }))
    setStep(nextStep)
    window.scrollTo({ top: 0 })
  }, [])

  const handleBack = () => {
    if (step === STEPS.WELCOME) return
    const flow = s.path === 'cultivation' ? CULTIVATION_FLOW : FRESH_FLOW
    const idx = flow.indexOf(step)
    if (idx <= 0) {
      navigate(STEPS.WELCOME, -1)
      return
    }
    navigate(flow[idx - 1], -1)
  }

  // ── Welcome ──────────────────────────────────────
  const handleWelcomeChoose = (path) => {
    navigate(path === 'cultivation' ? STEPS.CULTIVATION_METHOD : STEPS.FRESH_OCCASION, 1, { path })
  }

  // ── Cultivation ───────────────────────────────────
  const handleMethodSelect = (m) => setS(p => ({ ...p, cultivationMethod: m }))
  const handleSpeciesSelect = (id) => setS(p => ({ ...p, cultivationSpecies: id }))
  const handleExperienceSelect = (e) => setS(p => ({ ...p, experience: e }))
  const handleSpaceSelect = (sp) => setS(p => ({ ...p, growKitSpace: sp }))
  const handleQtyChange = (q) => setS(p => ({ ...p, substrateQty: q }))

  // ── Fresh ─────────────────────────────────────────
  const handleOccasionSelect = (o) => setS(p => ({ ...p, freshOccasion: o }))
  const handleVarietyToggle = (id) => {
    setS(p => ({
      ...p,
      freshVarieties: p.freshVarieties.includes(id)
        ? p.freshVarieties.filter(v => v !== id)
        : [...p.freshVarieties, id],
    }))
  }
  const handleSizeSelect = (sz) => setS(p => ({ ...p, freshSize: sz }))
  const handleFrequencySelect = (f) => setS(p => ({ ...p, freshFrequency: f }))

  // ── Add-ons ───────────────────────────────────────
  const handleAddonToggle = (id) => {
    setS(p => ({
      ...p,
      selectedAddons: p.selectedAddons.includes(id)
        ? p.selectedAddons.filter(a => a !== id)
        : [...p.selectedAddons, id],
    }))
  }

  // ── Explore other path from summary ───────────────
  const handleExplorePath = (newPath) => {
    const completedPaths = [...s.completedPaths, s.path]
    navigate(
      newPath === 'cultivation' ? STEPS.CULTIVATION_METHOD : STEPS.FRESH_OCCASION,
      1,
      { path: newPath, completedPaths },
    )
  }

  // ── Checkout ──────────────────────────────────────
  const handleCheckout = () => {
    setDirection(1)
    setAnimKey(k => k + 1)
    setStep(STEPS.CONFIRMED)
    window.scrollTo({ top: 0 })
  }

  const handleRestart = () => {
    setS(initialState)
    setDirection(1)
    setAnimKey(k => k + 1)
    setStep(STEPS.WELCOME)
    window.scrollTo({ top: 0 })
  }

  // ── Generic next ──────────────────────────────────
  const goNext = () => {
    const flow = s.path === 'cultivation' ? CULTIVATION_FLOW : FRESH_FLOW
    const idx = flow.indexOf(step)
    if (idx < flow.length - 1) navigate(flow[idx + 1])
  }

  // ── Render ────────────────────────────────────────
  const progress = getProgressInfo(step, s.path)
  const showBack = step !== STEPS.WELCOME && step !== STEPS.CONFIRMED
  const animClass = direction >= 0 ? 'step-enter-forward' : 'step-enter-backward'

  if (step === STEPS.CONFIRMED) {
    return (
      <div className="app">
        <div className="order-confirmed">
          <div className="confirmed-icon">🍄</div>
          <h1 className="confirmed-title">Order placed.</h1>
          <p className="confirmed-sub">
            Your mycelium is already looking forward to meeting you. You'll receive a confirmation
            email with tracking shortly.
          </p>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 32 }}>
            Average delivery: 1–3 business days
          </p>
          <button className="btn-restart" onClick={handleRestart}>
            Start a new order
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="app">
      <Header onBack={handleBack} showBack={showBack} />

      {progress && (
        <ProgressBar
          current={progress.current}
          total={progress.total}
          label={getStepLabel(step)}
        />
      )}

      <div className="step-area">
        <div key={animKey} className={step !== STEPS.WELCOME ? animClass : ''}>
          {step === STEPS.WELCOME && (
            <Welcome onChoose={handleWelcomeChoose} />
          )}

          {step === STEPS.CULTIVATION_METHOD && (
            <CultivationMethod
              selected={s.cultivationMethod}
              onSelect={handleMethodSelect}
              onNext={goNext}
            />
          )}

          {step === STEPS.CULTIVATION_SPECIES && (
            <CultivationSpecies
              method={s.cultivationMethod}
              selected={s.cultivationSpecies}
              onSelect={handleSpeciesSelect}
              onNext={goNext}
            />
          )}

          {step === STEPS.CULTIVATION_OPTIONS && (
            <CultivationOptions
              method={s.cultivationMethod}
              experience={s.experience}
              growKitSpace={s.growKitSpace}
              substrateQty={s.substrateQty}
              onExperienceSelect={handleExperienceSelect}
              onSpaceSelect={handleSpaceSelect}
              onQtyChange={handleQtyChange}
              onNext={goNext}
            />
          )}

          {step === STEPS.FRESH_OCCASION && (
            <FreshOccasion
              selected={s.freshOccasion}
              onSelect={handleOccasionSelect}
              onNext={goNext}
            />
          )}

          {step === STEPS.FRESH_VARIETIES && (
            <FreshVarieties
              occasion={s.freshOccasion}
              selected={s.freshVarieties}
              onToggle={handleVarietyToggle}
              onNext={goNext}
            />
          )}

          {step === STEPS.FRESH_SIZE && (
            <FreshSize
              varieties={s.freshVarieties}
              selected={s.freshSize}
              onSelect={handleSizeSelect}
              onNext={goNext}
            />
          )}

          {step === STEPS.FRESH_FREQUENCY && (
            <FreshFrequency
              selected={s.freshFrequency}
              onSelect={handleFrequencySelect}
              onNext={goNext}
            />
          )}

          {step === STEPS.ADDONS && (
            <Addons
              path={s.path}
              cultivationMethod={s.cultivationMethod}
              experience={s.experience}
              selected={s.selectedAddons}
              onToggle={handleAddonToggle}
              onNext={goNext}
            />
          )}

          {step === STEPS.SUMMARY && (
            <Summary
              state={s}
              onExplorePath={handleExplorePath}
              onCheckout={handleCheckout}
            />
          )}
        </div>
      </div>
    </div>
  )
}
