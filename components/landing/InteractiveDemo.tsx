'use client'

import { useState, useRef, useEffect } from 'react'
import DemoLanding from '@/components/demo/DemoLanding'
import DemoProfile1 from '@/components/demo/DemoProfile1'
import DemoProfile2 from '@/components/demo/DemoProfile2'
import DemoProfile3 from '@/components/demo/DemoProfile3'
import DemoProfileDone from '@/components/demo/DemoProfileDone'
import DemoDashboard from '@/components/demo/DemoDashboard'
import DemoPulse from '@/components/demo/DemoPulse'
import DemoDetailedCheckin from '@/components/demo/DemoDetailedCheckin'
import DemoInsights from '@/components/demo/DemoInsights'
import DemoCarePlan from '@/components/demo/DemoCarePlan'
import DemoChat from '@/components/demo/DemoChat'
import DemoCrisis from '@/components/demo/DemoCrisis'
import DemoSettings from '@/components/demo/DemoSettings'
import DemoHowItWorks from '@/components/demo/DemoHowItWorks'

const screens: Record<number, (props: { onNavigate: (s: number) => void }) => React.ReactNode> = {
  0:  (p) => <DemoLanding {...p} />,
  1:  (p) => <DemoProfile1 {...p} />,
  2:  (p) => <DemoProfile2 {...p} />,
  3:  (p) => <DemoProfile3 {...p} />,
  4:  (p) => <DemoProfileDone {...p} />,
  5:  (p) => <DemoDashboard {...p} />,
  6:  (p) => <DemoPulse {...p} />,
  7:  (p) => <DemoDetailedCheckin {...p} />,
  8:  (p) => <DemoInsights {...p} />,
  9:  (p) => <DemoCarePlan {...p} />,
  10: (p) => <DemoChat {...p} />,
  11: (p) => <DemoCrisis {...p} />,
  12: (p) => <DemoSettings {...p} />,
  13: (p) => <DemoHowItWorks {...p} />,
}

export default function InteractiveDemo() {
  const [current, setCurrent] = useState(0)
  const [prev, setPrev] = useState<number | null>(null)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1 }
    )
    ref.current?.querySelectorAll('.reveal').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  const navigate = (next: number) => {
    setPrev(current)
    setCurrent(next)
  }

  const screenIds = Object.keys(screens).map(Number)

  return (
    <section
      id="demo"
      ref={ref}
      style={{ background: 'var(--cream)', padding: 'clamp(64px, 8vw, 96px) 24px' }}
    >
      <div style={{ maxWidth: 1024, margin: '0 auto' }}>
        {/* Heading */}
        <div className="reveal text-center" style={{ marginBottom: 48 }}>
          <h2
            style={{
              fontFamily: 'var(--font-fraunces), serif',
              fontSize: 'clamp(24px, 4vw, 36px)',
              fontWeight: 400,
              color: 'var(--text-dark)',
              marginBottom: 10,
            }}
          >
            Try it yourself
          </h2>
          <p style={{ fontSize: 16, color: 'var(--text-mid)', lineHeight: 1.6, maxWidth: 480, margin: '0 auto' }}>
            This is a working prototype. Tap through Alex&apos;s experience —
            from check-in to insights to care plan.
          </p>
        </div>

        {/* Phone frame */}
        <div className="reveal reveal-delay-2" style={{ display: 'flex', justifyContent: 'center', marginBottom: 20 }}>
          <div
            style={{
              width: '100%',
              maxWidth: 380,
              aspectRatio: '9/18',
              borderRadius: 36,
              background: '#1a1614',
              padding: 12,
              boxShadow: '0 20px 80px rgba(0,0,0,0.3)',
              position: 'relative',
            }}
          >
            {/* Screen area — position: absolute so height resolves correctly */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                borderRadius: 24,
                overflow: 'hidden',
                background: 'var(--cream)',
              }}
            >
              {screenIds.map(id => {
                const isActive = id === current
                const isPrev = id === prev && id !== current
                return (
                  <div
                    key={id}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      display: 'flex',
                      flexDirection: 'column',
                      overflow: 'hidden',
                      background: 'var(--cream)',
                      transition: 'transform 0.35s cubic-bezier(0.4,0,0.2,1), opacity 0.3s ease',
                      transform: isActive
                        ? 'translateX(0)'
                        : isPrev
                        ? 'translateX(-40%)'
                        : 'translateX(100%)',
                      opacity: isActive ? 1 : 0,
                      pointerEvents: isActive ? 'auto' : 'none',
                      zIndex: isActive ? 2 : 1,
                    }}
                  >
                    {screens[id]({ onNavigate: navigate })}
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Caption */}
        <div className="reveal reveal-delay-3 text-center" style={{ marginBottom: 32 }}>
          <span
            style={{
              fontSize: 12,
              color: 'var(--text-muted)',
              background: 'var(--border-soft)',
              padding: '4px 12px',
              borderRadius: 99,
              border: '1px solid var(--border)',
            }}
          >
            This is a prototype. The real app launches in 2026.
          </span>
        </div>

        {/* CTA after demo */}
        <div className="reveal reveal-delay-4 text-center">
          <button
            onClick={() => document.getElementById('waitlist')?.scrollIntoView({ behavior: 'smooth' })}
            style={{
              padding: '16px 36px',
              borderRadius: 'var(--r)',
              background: 'var(--purple)',
              color: 'white',
              border: 'none',
              fontSize: 16,
              fontWeight: 500,
              cursor: 'pointer',
              fontFamily: 'var(--font-dm-sans), sans-serif',
              transition: 'all 0.2s',
            }}
          >
            I want this → Join the waitlist
          </button>
        </div>
      </div>
    </section>
  )
}
