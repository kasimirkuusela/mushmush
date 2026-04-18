import { SPECIES, FRESH_SIZES, FRESH_FREQUENCIES, getAddonsByContext } from '../data'

function buildCart(state) {
  const items = []

  if (state.path === 'cultivation' || state.completedPaths.includes('cultivation')) {
    const { cultivationMethod, cultivationSpecies, experience, substrateQty } = state
    if (cultivationSpecies) {
      const s = SPECIES[cultivationSpecies]
      if (cultivationMethod === 'liquid-culture' && s?.liquidCulture) {
        items.push({
          id: `lc-${cultivationSpecies}`,
          name: `${s.name} Liquid Culture`,
          sub: `10ml syringe · ${s.scientific}`,
          price: s.liquidCulture.price,
          category: 'cultivation',
        })
      }
      if (cultivationMethod === 'grow-kit' && s?.growKit) {
        items.push({
          id: `gk-${cultivationSpecies}`,
          name: `${s.name} Grow Kit`,
          sub: `3kg colonized block · ready to fruit`,
          price: s.growKit.price,
          category: 'cultivation',
        })
      }
      if (cultivationMethod === 'substrate' && s?.substrate) {
        const qty = substrateQty || 5
        items.push({
          id: `sub-${cultivationSpecies}`,
          name: `${s.name} Substrate Bags`,
          sub: `${qty} × pre-sterilized bags`,
          price: Math.round(s.substrate.pricePerBag * qty * 100) / 100,
          category: 'cultivation',
        })
      }
    }
  }

  if (state.path === 'fresh' || state.completedPaths.includes('fresh')) {
    const { freshVarieties, freshSize, freshFrequency } = state
    const sizeConfig = FRESH_SIZES[freshSize]
    const freqConfig = FRESH_FREQUENCIES[freshFrequency]
    const multipliers = { small: 1, regular: 1.9, family: 3.3 }
    const mult = multipliers[freshSize] || 1

    freshVarieties.forEach(id => {
      const s = SPECIES[id]
      if (!s?.fresh) return
      const basePrice = Math.round(s.fresh.small * mult)
      const discount = freqConfig?.discount || 0
      const finalPrice = Math.round(basePrice * (1 - discount) * 100) / 100
      items.push({
        id: `fresh-${id}`,
        name: `${s.name}`,
        sub: `${sizeConfig?.label || '500g'} · ${freqConfig?.label || 'one-time'}${discount > 0 ? ` · ${Math.round(discount * 100)}% off` : ''}`,
        price: finalPrice,
        originalPrice: discount > 0 ? basePrice : null,
        category: 'fresh',
      })
    })
  }

  const allAddons = [
    ...getAddonsByContext(state.path, state.cultivationMethod, state.experience),
    ...((state.path === 'cultivation' || state.completedPaths.includes('cultivation')) && state.path === 'fresh'
      ? getAddonsByContext('cultivation', state.completedPaths.includes('cultivation') ? state.savedCultivationMethod : null, null)
      : []),
  ]
  const freshAddons = getAddonsByContext('fresh', null, null)
  const allAddonPool = [...allAddons, ...freshAddons]

  state.selectedAddons.forEach(addonId => {
    const addon = allAddonPool.find(a => a.id === addonId)
    if (addon && !items.find(i => i.id === `addon-${addonId}`)) {
      items.push({
        id: `addon-${addonId}`,
        name: addon.name,
        sub: addon.tag,
        price: addon.price,
        category: 'addon',
      })
    }
  })

  return items
}

export default function Summary({ state, onExplorePath, onCheckout }) {
  const cart = buildCart(state)
  const total = cart.reduce((sum, item) => sum + item.price, 0)

  const cultivationItems = cart.filter(i => i.category === 'cultivation')
  const freshItems = cart.filter(i => i.category === 'fresh')
  const addonItems = cart.filter(i => i.category === 'addon')

  const hasCultivation = cultivationItems.length > 0
  const hasFresh = freshItems.length > 0
  const hasExploredBoth = state.completedPaths.length >= 2 || (hasCultivation && hasFresh)

  const altPath = state.path === 'cultivation' ? 'fresh' : 'cultivation'
  const altPathLabel = altPath === 'fresh' ? 'fresh mushrooms' : 'growing your own'
  const altPathIcon = altPath === 'fresh' ? '✨' : '🌱'
  const altPathDesc = altPath === 'fresh'
    ? 'While you wait for your cultures to colonize, why not enjoy some fresh mushrooms too?'
    : 'Curious about cultivation? Add a starter kit or liquid culture to your order.'

  const freqConfig = FRESH_FREQUENCIES[state.freshFrequency]
  const isSubscription = state.freshFrequency && state.freshFrequency !== 'once'

  return (
    <div className="step" style={{ paddingBottom: 0 }}>
      <p className="step-eyebrow">Summary</p>
      <h2 className="step-heading">Your mushroom<br /><em>journey begins here.</em></h2>
      <p className="step-sub">Everything selected and ready. Review before checkout.</p>

      <div className="scroll-area" style={{ paddingBottom: 140 }}>
        {/* Total card */}
        <div className="summary-hero">
          <div className="summary-total-label">Order total</div>
          <div className="summary-total">${total.toFixed(2)}</div>
          {isSubscription && (
            <div className="summary-total-sub">
              per {freqConfig?.id === 'weekly' ? 'week' : '2 weeks'} · cancel any time
            </div>
          )}
          {!isSubscription && (
            <div className="summary-total-sub">one-time · free shipping over $60</div>
          )}
        </div>

        {/* Cultivation items */}
        {hasCultivation && (
          <div className="summary-section">
            <div className="summary-section-title">🌱 Cultivation</div>
            {cultivationItems.map(item => (
              <div key={item.id} className="summary-line">
                <div>
                  <div className="summary-line-name">{item.name}</div>
                  <div className="summary-line-sub">{item.sub}</div>
                </div>
                <div className="summary-line-price">${item.price.toFixed(2)}</div>
              </div>
            ))}
          </div>
        )}

        {/* Fresh items */}
        {hasFresh && (
          <div className="summary-section">
            <div className="summary-section-title">✨ Fresh Mushrooms</div>
            {freshItems.map(item => (
              <div key={item.id} className="summary-line">
                <div>
                  <div className="summary-line-name">{item.name}</div>
                  <div className="summary-line-sub">{item.sub}</div>
                </div>
                <div>
                  {item.originalPrice && (
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textDecoration: 'line-through', textAlign: 'right' }}>
                      ${item.originalPrice}
                    </div>
                  )}
                  <div className={`summary-line-price ${item.originalPrice ? 'discount' : ''}`}>
                    ${item.price.toFixed(2)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Add-ons */}
        {addonItems.length > 0 && (
          <div className="summary-section">
            <div className="summary-section-title">✦ Add-ons</div>
            {addonItems.map(item => (
              <div key={item.id} className="summary-line">
                <div>
                  <div className="summary-line-name">{item.name}</div>
                  <div className="summary-line-sub">{item.sub}</div>
                </div>
                <div className="summary-line-price">${item.price.toFixed(2)}</div>
              </div>
            ))}
          </div>
        )}

        {/* Explore other path */}
        {!hasExploredBoth && (
          <div className="alt-path-banner">
            <div className="alt-path-banner-icon">{altPathIcon}</div>
            <div className="alt-path-banner-title">
              Before you go — want to also add {altPathLabel}?
            </div>
            <div className="alt-path-banner-sub">{altPathDesc}</div>
            <button className="btn-explore" onClick={() => onExplorePath(altPath)}>
              Explore {altPathLabel}
              <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" width="12" height="12">
                <path d="M2.5 6h7M6 2.5l3.5 3.5L6 9.5" />
              </svg>
            </button>
          </div>
        )}

        {hasExploredBoth && (
          <div
            style={{
              textAlign: 'center',
              padding: '16px',
              fontSize: '0.8rem',
              color: 'var(--text-muted)',
              borderTop: '1px solid var(--border)',
              marginTop: 4,
            }}
          >
            ✦ You've explored both paths. Beautiful.
          </div>
        )}
      </div>

      {/* Fixed CTA */}
      <div className="cta-wrap">
        <button className="btn-primary" onClick={onCheckout}>
          Proceed to Checkout
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <path d="M3 8h10M9 4l4 4-4 4" />
          </svg>
        </button>
        <div className="checkout-banner">
          Secure checkout · 30-day freshness guarantee · Free returns
        </div>
      </div>
    </div>
  )
}
