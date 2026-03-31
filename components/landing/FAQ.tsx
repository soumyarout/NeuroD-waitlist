'use client'

import { useEffect, useRef, useState } from 'react'

const faqs = [
  {
    q: 'Do I need a diagnosis to use NeuroD?',
    a: 'No. "Not sure yet" and "Just exploring" are valid options. Full access from day one.',
  },
  {
    q: 'Is this a replacement for therapy?',
    a: 'No. NeuroD is the layer between you and your next appointment — it watches patterns, finds causes, and helps you prepare for conversations with your care team.',
  },
  {
    q: 'How is this different from a mood tracker?',
    a: 'Mood trackers show what happened. NeuroD shows why — and where to intervene. That\'s the difference between "your mood is low" and "sensory overload 2 days ago is why your mood dropped today."',
  },
  {
    q: 'Is my data safe?',
    a: 'Encrypted on your device. Never sold. Never used to train AI. Delete everything with one button. UK GDPR compliant.',
  },
  {
    q: 'When does it launch?',
    a: '2026. Join the waitlist and we\'ll email you when it\'s ready.',
  },
  {
    q: 'Will it be free?',
    a: 'The core experience will be free forever. No ads.',
  },
]

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null)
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
      <div style={{ maxWidth: 720, margin: '0 auto' }}>
        <div className="reveal text-center" style={{ marginBottom: 48 }}>
          <h2
            style={{
              fontFamily: 'var(--font-fraunces), serif',
              fontSize: 'clamp(24px, 4vw, 36px)',
              fontWeight: 400,
              color: 'var(--text-dark)',
            }}
          >
            Questions you might have
          </h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {faqs.map((faq, i) => (
            <div
              key={faq.q}
              className={`reveal reveal-delay-${Math.min(i + 1, 4)}`}
              style={{
                background: 'white',
                borderRadius: 'var(--r)',
                border: '1px solid var(--border)',
                overflow: 'hidden',
                boxShadow: 'var(--shadow)',
              }}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                style={{
                  width: '100%',
                  padding: '18px 20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 12,
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  textAlign: 'left',
                }}
              >
                <span
                  style={{
                    fontSize: 15,
                    fontWeight: 500,
                    color: 'var(--text-dark)',
                    fontFamily: 'var(--font-dm-sans), sans-serif',
                  }}
                >
                  {faq.q}
                </span>
                <span
                  style={{
                    fontSize: 18,
                    color: 'var(--text-muted)',
                    transform: open === i ? 'rotate(90deg)' : '',
                    transition: 'transform 0.2s',
                    flexShrink: 0,
                  }}
                >
                  ›
                </span>
              </button>

              {open === i && (
                <div style={{ padding: '0 20px 18px' }}>
                  <p style={{ fontSize: 14, color: 'var(--text-mid)', lineHeight: 1.75 }}>
                    {faq.a}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
