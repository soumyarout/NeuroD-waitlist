'use client'

import { useEffect, useRef } from 'react'

const capabilities = [
  {
    title: 'Spots what you can\'t see yet',
    body: 'NeuroD watches patterns in your mood, sleep, and energy — and notices when something shifts before it becomes a problem.',
    tag1: 'Works offline',
    tag2: 'Runs on your device',
    color: 'var(--purple)',
    bg: 'var(--purple-light)',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--purple)" strokeWidth="2">
        <path d="M2 12h4l3-9 4 18 3-9h6" />
      </svg>
    ),
  },
  {
    title: 'Finds the real why',
    body: 'Not just "you feel low" — traces the chain. Office noise → poor sleep → social withdrawal → mood crash. NeuroD finds the first domino.',
    tag1: 'Gets smarter over time',
    tag2: 'Honest about uncertainty',
    color: 'var(--teal)',
    bg: 'var(--teal-light)',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="2">
        <circle cx="6" cy="6" r="3" />
        <circle cx="18" cy="18" r="3" />
        <path d="M8.6 8.6L15.4 15.4" />
        <circle cx="18" cy="6" r="3" />
        <path d="M15.4 8.6L8.6 15.4" />
      </svg>
    ),
  },
  {
    title: 'Builds a plan that fits your brain',
    body: 'Every recommendation adapts to your neuro profile, your energy today, and what actually works for people like you. Not generic advice — yours.',
    tag1: 'Strength-first',
    tag2: 'Never pathologising',
    color: 'var(--amber)',
    bg: 'var(--amber-light)',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--amber)" strokeWidth="2">
        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="12" y1="18" x2="12" y2="12" />
        <line x1="9" y1="15" x2="15" y2="15" />
      </svg>
    ),
  },
]

export default function ThreeCapabilities() {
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
      style={{ background: 'var(--cream)', padding: 'clamp(64px, 8vw, 96px) 24px' }}
    >
      <div style={{ maxWidth: 1024, margin: '0 auto' }}>
        <div className="reveal text-center" style={{ marginBottom: 48 }}>
          <h2
            style={{
              fontFamily: 'var(--font-fraunces), serif',
              fontSize: 'clamp(24px, 4vw, 36px)',
              fontWeight: 400,
              color: 'var(--text-dark)',
            }}
          >
            Three things no other app does
          </h2>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 24,
          }}
        >
          {capabilities.map((c, i) => (
            <div
              key={c.title}
              className={`reveal reveal-delay-${i + 1}`}
              style={{
                background: 'white',
                borderRadius: 'var(--r)',
                border: '1px solid var(--border)',
                padding: 28,
                boxShadow: 'var(--shadow)',
              }}
            >
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 14,
                  background: c.bg,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 16,
                }}
              >
                {c.icon}
              </div>

              <h3
                style={{
                  fontFamily: 'var(--font-fraunces), serif',
                  fontSize: 18,
                  fontWeight: 400,
                  color: 'var(--text-dark)',
                  marginBottom: 10,
                  lineHeight: 1.3,
                }}
              >
                {c.title}
              </h3>

              <p style={{ fontSize: 14, color: 'var(--text-mid)', lineHeight: 1.75, marginBottom: 16 }}>
                {c.body}
              </p>

              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {[c.tag1, c.tag2].map(tag => (
                  <span
                    key={tag}
                    style={{
                      padding: '3px 10px',
                      borderRadius: 99,
                      background: c.bg,
                      color: c.color,
                      fontSize: 11,
                      fontWeight: 500,
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
