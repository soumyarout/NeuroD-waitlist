'use client'

import { useEffect, useRef, useState } from 'react'

const cards = [
  {
    title: 'Pattern Recognition AI',
    subtitle: 'Powers "Early Signals"',
    subtitleColor: 'var(--purple)',
    borderColor: 'var(--purple)',
    bg: 'var(--purple-light)',
    stroke: 'var(--purple)',
    body: 'Every check-in feeds into pattern detection — trend analysis across 7, 14, or 30 days. It spots your sleep drifting or social contact dropping before you\'re consciously aware.',
    badge: 'Runs on your device · Works offline · Data never leaves your phone',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--purple)" strokeWidth="2">
        <path d="M2 12h4l3-9 4 18 3-9h6" />
      </svg>
    ),
    extra: null,
  },
  {
    title: 'Causal Analysis AI',
    subtitle: 'Powers "Root Causes"',
    subtitleColor: 'var(--teal)',
    borderColor: 'var(--teal)',
    bg: 'var(--teal-light)',
    stroke: 'var(--teal)',
    body: 'Most apps tell you what happened. NeuroD tells you why. It analyses temporal sequences — what changes first, what follows, with what delay — to find genuine causes, not just correlations.',
    badge: 'Progressive · Honest · No fake insights',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="2">
        <circle cx="6" cy="6" r="3" />
        <circle cx="18" cy="18" r="3" />
        <path d="M8.6 8.6L15.4 15.4" />
      </svg>
    ),
    extra: (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 12 }}>
        {[
          { dot: 'var(--border)', text: 'Days 1–14: Building baseline' },
          { dot: 'var(--amber)', text: 'Days 14–30: Correlations found' },
          { dot: 'var(--purple-mid)', text: 'Days 30–60: Early causal links' },
          { dot: 'var(--teal)', text: 'Days 60+: Confident personal causal model' },
        ].map(item => (
          <div key={item.text} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: item.dot, flexShrink: 0 }} />
            <span style={{ fontSize: 13, color: 'var(--text-soft)' }}>{item.text}</span>
          </div>
        ))}
      </div>
    ),
  },
  {
    title: 'Generative AI',
    subtitle: 'Powers "Your Plan" & Chat',
    subtitleColor: 'var(--amber)',
    borderColor: 'var(--amber)',
    bg: 'var(--amber-light)',
    stroke: 'var(--amber)',
    body: 'Translates signals and causes into a plan you can act on — in your language, at your energy level, for your brain type. Adapts to your neuro profile, strengths, and reading preference.',
    badge: 'Powered by Claude (Anthropic)',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--amber)" strokeWidth="2">
        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
        <polyline points="14 2 14 8 20 8" />
      </svg>
    ),
    extra: null,
  },
]

export default function HowItWorks() {
  const [open, setOpen] = useState<number>(0)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.12 }
    )
    ref.current?.querySelectorAll('.reveal').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <section
      ref={ref}
      style={{ background: 'white', padding: 'clamp(64px, 8vw, 96px) 24px' }}
    >
      <div style={{ maxWidth: 720, margin: '0 auto' }}>
        <div className="reveal text-center" style={{ marginBottom: 48 }}>
          <h2
            style={{
              fontFamily: 'var(--font-fraunces), serif',
              fontSize: 'clamp(24px, 4vw, 36px)',
              fontWeight: 400,
              color: 'var(--text-dark)',
              marginBottom: 8,
            }}
          >
            Three kinds of AI.{' '}
            <em style={{ color: 'var(--purple)', fontStyle: 'normal' }}>One goal: understanding you.</em>
          </h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {cards.map((card, i) => (
            <div
              key={card.title}
              className={`reveal reveal-delay-${i + 1}`}
              style={{
                background: 'white',
                borderRadius: '0 var(--r) var(--r) 0',
                border: '1px solid var(--border)',
                borderLeft: `3px solid ${card.borderColor}`,
                overflow: 'hidden',
                boxShadow: 'var(--shadow)',
              }}
            >
              {/* Header */}
              <button
                onClick={() => setOpen(open === i ? -1 : i)}
                style={{
                  width: '100%',
                  padding: '18px 20px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  textAlign: 'left',
                }}
              >
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 10,
                    background: card.bg,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  {card.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontSize: 15,
                      fontWeight: 600,
                      color: 'var(--text-dark)',
                      fontFamily: 'var(--font-dm-sans), sans-serif',
                    }}
                  >
                    {card.title}
                  </div>
                  <div style={{ fontSize: 12, color: card.subtitleColor }}>{card.subtitle}</div>
                </div>
                <span
                  style={{
                    fontSize: 18,
                    color: 'var(--text-muted)',
                    transform: open === i ? 'rotate(90deg)' : '',
                    transition: 'transform 0.2s',
                    display: 'block',
                    flexShrink: 0,
                  }}
                >
                  ›
                </span>
              </button>

              {/* Body */}
              {open === i && (
                <div style={{ padding: '0 20px 18px' }}>
                  <p style={{ fontSize: 14, color: 'var(--text-mid)', lineHeight: 1.75, marginBottom: 12 }}>
                    {card.body}
                  </p>
                  {card.extra}
                  <div
                    style={{
                      background: 'var(--border-soft)',
                      borderRadius: 'var(--r-sm)',
                      padding: '10px 12px',
                    }}
                  >
                    <span style={{ fontSize: 12, fontWeight: 500, color: 'var(--teal)' }}>
                      ✓ {card.badge}
                    </span>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div
          className="reveal reveal-delay-3"
          style={{
            background: 'var(--border-soft)',
            borderRadius: 'var(--r)',
            padding: '24px',
            textAlign: 'center',
            marginTop: 24,
          }}
        >
          <div style={{ fontSize: 20, marginBottom: 8 }}>✦</div>
          <p
            style={{
              fontSize: 15,
              fontWeight: 500,
              color: 'var(--text-dark)',
              marginBottom: 6,
              fontFamily: 'var(--font-dm-sans), sans-serif',
            }}
          >
            Together, these three do something none can do alone.
          </p>
          <p style={{ fontSize: 13, color: 'var(--text-mid)', lineHeight: 1.65 }}>
            Pattern recognition spots the signal. Causal analysis finds the lever.
            Generative AI puts it in your hands.
          </p>
        </div>
      </div>
    </section>
  )
}
