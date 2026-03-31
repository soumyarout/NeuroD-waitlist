'use client'

import { useEffect, useRef } from 'react'

const stats = [
  {
    figure: '1 in 8',
    description: 'people globally have a mental health condition',
    source: 'WHO, 2022',
    color: 'var(--purple)',
    bg: 'var(--purple-light)',
  },
  {
    figure: '75%',
    description: 'receive no treatment at all',
    source: 'The Lancet Commission',
    color: 'var(--teal)',
    bg: 'var(--teal-light)',
  },
  {
    figure: '92%',
    description: 'of mental health apps are abandoned within 2 weeks',
    source: 'ORCHA / Lancet Digital Health',
    color: 'var(--amber)',
    bg: 'var(--amber-light)',
  },
]

export default function Problem() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.15 }
    )
    ref.current?.querySelectorAll('.reveal').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <section
      ref={ref}
      style={{ background: 'white', padding: 'clamp(64px, 8vw, 96px) 24px' }}
    >
      <div style={{ maxWidth: 1024, margin: '0 auto' }}>
        <div className="reveal text-center" style={{ marginBottom: 48 }}>
          <div
            style={{
              fontSize: 11,
              letterSpacing: '0.1em',
              color: 'var(--text-muted)',
              textTransform: 'uppercase',
              marginBottom: 12,
              fontFamily: 'var(--font-dm-sans), sans-serif',
            }}
          >
            The problem
          </div>
          <h2
            style={{
              fontFamily: 'var(--font-fraunces), serif',
              fontSize: 'clamp(24px, 4vw, 36px)',
              fontWeight: 400,
              color: 'var(--text-dark)',
            }}
          >
            The scale is staggering.
          </h2>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: 24,
            marginBottom: 48,
          }}
        >
          {stats.map((s, i) => (
            <div
              key={s.figure}
              className={`reveal reveal-delay-${i + 1}`}
              style={{
                background: 'white',
                borderRadius: 'var(--r)',
                border: '1px solid var(--border)',
                padding: 28,
                boxShadow: 'var(--shadow)',
                textAlign: 'center',
              }}
            >
              <div
                style={{
                  fontSize: 48,
                  fontFamily: 'var(--font-fraunces), serif',
                  fontWeight: 400,
                  color: s.color,
                  marginBottom: 10,
                  lineHeight: 1,
                }}
              >
                {s.figure}
              </div>
              <p
                style={{
                  fontSize: 15,
                  color: 'var(--text-mid)',
                  lineHeight: 1.5,
                  marginBottom: 10,
                }}
              >
                {s.description}
              </p>
              <div
                style={{
                  display: 'inline-block',
                  background: s.bg,
                  color: s.color,
                  fontSize: 11,
                  padding: '3px 10px',
                  borderRadius: 99,
                  fontWeight: 500,
                }}
              >
                {s.source}
              </div>
            </div>
          ))}
        </div>

        <div className="reveal reveal-delay-3 text-center">
          <p
            style={{
              fontSize: 18,
              fontFamily: 'var(--font-fraunces), serif',
              fontWeight: 400,
              color: 'var(--text-dark)',
            }}
          >
            NeuroD is built differently.{' '}
            <em style={{ color: 'var(--purple)', fontStyle: 'normal' }}>
              Here&apos;s why people stay.
            </em>
          </p>
        </div>
      </div>
    </section>
  )
}
