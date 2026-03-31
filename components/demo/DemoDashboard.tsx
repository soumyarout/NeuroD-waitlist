'use client'

import { CelebrationBanner, TabBar, Sparkline } from './shared'

interface Props { onNavigate: (s: number) => void }

export default function DemoDashboard({ onNavigate }: Props) {
  return (
    <div className="demo-screen">
      <CelebrationBanner />

      <div style={{ padding: '16px 20px 8px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Good morning</div>
          <div
            style={{
              fontFamily: 'var(--font-fraunces), serif',
              fontSize: 18,
              color: 'var(--text-dark)',
              fontWeight: 400,
            }}
          >
            Alex 👋
          </div>
        </div>
        <button
          onClick={() => onNavigate(12)}
          style={{
            width: 38,
            height: 38,
            borderRadius: '50%',
            background: 'var(--purple-light)',
            border: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 15,
            fontWeight: 500,
            color: 'var(--purple)',
            cursor: 'pointer',
          }}
        >
          A
        </button>
      </div>

      <div className="demo-scroll" style={{ paddingTop: 4 }}>
        {/* Wellbeing snapshot */}
        <div
          className="demo-card fade-up"
          style={{ marginBottom: 12, cursor: 'pointer' }}
          onClick={() => onNavigate(8)}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ width: 56, height: 56, borderRadius: 14, background: 'var(--amber-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--amber)" strokeWidth="2">
                <path d="M2 12h4l3-9 4 18 3-9h6" />
              </svg>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-dark)' }}>What we&apos;re noticing</div>
                <span style={{ display: 'inline-flex', alignItems: 'center', padding: '4px 10px', borderRadius: 99, fontSize: 11, fontWeight: 500, background: 'var(--amber-light)', color: 'var(--amber)' }}>Watch</span>
              </div>
              <p style={{ fontSize: 12, color: 'var(--text-soft)', lineHeight: 1.6, marginBottom: 4 }}>
                Sleep has been shorter than your usual this week. That&apos;s the main signal right now.
              </p>
              <div style={{ fontSize: 11, color: 'var(--purple)', fontWeight: 500 }}>See full insights →</div>
            </div>
          </div>
        </div>

        {/* Weekly focus */}
        <div
          className="demo-card fade-up-2"
          style={{ marginBottom: 12, borderLeft: '3px solid var(--teal)', borderRadius: '0 var(--r) var(--r) 0', cursor: 'pointer' }}
          onClick={() => onNavigate(9)}
        >
          <div style={{ fontSize: 11, color: 'var(--teal)', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 6 }}>This week&apos;s focus</div>
          <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--text-dark)', marginBottom: 4 }}>Try dimming lights 1 hour before bed</div>
          <p style={{ fontSize: 12, color: 'var(--text-soft)', lineHeight: 1.6 }}>Based on your patterns, this one change has the highest chance of improving your sleep and mood this week.</p>
          <div style={{ marginTop: 8, fontSize: 11, color: 'var(--purple)' }}>See full plan →</div>
        </div>

        {/* Check-in button */}
        <button
          className="demo-btn-secondary fade-up-3"
          style={{ marginBottom: 12 }}
          onClick={() => onNavigate(6)}
        >
          📓 How are you today?
        </button>

        {/* Sparkline */}
        <div className="demo-card-soft fade-up-4" style={{ marginBottom: 12 }}>
          <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--text-soft)', marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            Your mood · last 7 days
          </div>
          <Sparkline
            heights={[60, 75, 55, 45, 50, 65, 70]}
            colors={['var(--border)', 'var(--teal)', 'var(--amber)', 'var(--amber)', 'var(--amber)', 'var(--teal)', 'var(--teal)']}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6 }}>
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => (
              <span key={d} style={{ fontSize: 11, color: 'var(--text-muted)' }}>{d}</span>
            ))}
          </div>
        </div>

        {/* Progress */}
        <div className="demo-card-soft fade-up-5" style={{ marginBottom: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--text-soft)' }}>Your data is building</div>
            <div style={{ fontSize: 11, color: 'var(--purple)', fontWeight: 500 }}>18 of 30 days</div>
          </div>
          <div style={{ height: 6, borderRadius: 3, background: 'var(--border)', overflow: 'hidden' }}>
            <div style={{ width: '60%', height: '100%', background: 'var(--purple)', borderRadius: 3 }} />
          </div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 6 }}>
            At 30 days, NeuroD can start finding deeper causes behind your patterns.
          </div>
        </div>
      </div>

      <TabBar active="home" onNavigate={onNavigate} />
    </div>
  )
}
