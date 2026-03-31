'use client'

import { useEffect, useRef } from 'react'

const principles = [
  {
    num: '1',
    title: 'Strengths first, always',
    body: 'Every plan starts with what you\'re good at.',
    color: 'var(--purple)',
    bg: 'var(--purple-light)',
  },
  {
    num: '2',
    title: 'Honest AI',
    body: 'Not enough data? We say so. No fake insights.',
    color: 'var(--teal)',
    bg: 'var(--teal-light)',
  },
  {
    num: '3',
    title: 'The 3am test',
    body: 'Every feature works when you have nothing left to give.',
    color: 'var(--amber)',
    bg: 'var(--amber-light)',
  },
  {
    num: '4',
    title: 'Your data is yours',
    body: 'Encrypted. Never sold. Delete with one button.',
    color: '#0891B2',
    bg: '#E0F2FE',
  },
  {
    num: '5',
    title: 'No shame mechanics',
    body: 'No streaks. No badges. No guilt.',
    color: 'var(--rose)',
    bg: '#FCE7F3',
  },
]

export default function Principles() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1 }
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
            Built on five promises
          </h2>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: 20,
          }}
        >
          {principles.map((p, i) => (
            <div
              key={p.num}
              className={`reveal reveal-delay-${Math.min(i + 1, 4)}`}
              style={{
                background: 'white',
                borderRadius: 'var(--r)',
                border: '1px solid var(--border)',
                padding: 24,
                boxShadow: 'var(--shadow)',
              }}
            >
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  background: p.bg,
                  color: p.color,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 14,
                  fontWeight: 600,
                  marginBottom: 14,
                  fontFamily: 'var(--font-dm-sans), sans-serif',
                }}
              >
                {p.num}
              </div>
              <div
                style={{
                  fontSize: 15,
                  fontWeight: 500,
                  color: 'var(--text-dark)',
                  marginBottom: 6,
                  fontFamily: 'var(--font-dm-sans), sans-serif',
                }}
              >
                {p.title}
              </div>
              <p style={{ fontSize: 13, color: 'var(--text-soft)', lineHeight: 1.6 }}>
                {p.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
