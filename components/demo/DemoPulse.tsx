'use client'

import { useState } from 'react'
import { TabBar } from './shared'

interface Props { onNavigate: (s: number) => void }

const moods = [
  { emoji: '😶‍🌫️', label: 'foggy', score: 2 },
  { emoji: '😔', label: 'low', score: 2 },
  { emoji: '😰', label: 'anxious', score: 3 },
  { emoji: '😕', label: 'meh', score: 4 },
  { emoji: '😐', label: 'okay', score: 5 },
  { emoji: '🙂', label: 'alright', score: 6 },
  { emoji: '😄', label: 'good', score: 7 },
  { emoji: '⚡', label: 'energised', score: 8 },
  { emoji: '🌊', label: 'flowing', score: 9 },
]

export default function DemoPulse({ onNavigate }: Props) {
  const [tapped, setTapped] = useState<number | null>(null)
  const [saved, setSaved] = useState(false)

  const handleTap = (idx: number, score: number) => {
    setTapped(idx)
    setTimeout(() => {
      setSaved(true)
      if (score <= 3) {
        setTimeout(() => onNavigate(11), 1200)
      }
    }, 400)
  }

  return (
    <div className="demo-screen">
      <div className="demo-nav">
        <button
          onClick={() => onNavigate(5)}
          style={{
            width: 32, height: 32, borderRadius: '50%',
            background: 'var(--border-soft)', border: 'none', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 14, color: 'var(--text-mid)', flexShrink: 0,
          }}
        >
          ←
        </button>
        <div style={{ fontFamily: 'var(--font-fraunces), serif', fontSize: 16, color: 'var(--text-dark)' }}>
          Check-in
        </div>
      </div>

      <div className="demo-scroll" style={{ display: 'flex', flexDirection: 'column' }}>
        <h2 style={{ fontFamily: 'var(--font-fraunces), serif', fontSize: 21, fontWeight: 400, color: 'var(--text-dark)', marginBottom: 6 }}>
          How are you<br />right now?
        </h2>
        <p style={{ fontSize: 14, color: 'var(--text-mid)', lineHeight: 1.75, marginBottom: 24 }}>
          One tap is enough. Or scroll down for more detail.
        </p>

        {!saved && (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3,1fr)',
              gap: 10,
              marginBottom: 24,
            }}
          >
            {moods.map((m, idx) => (
              <button
                key={m.label}
                onClick={() => handleTap(idx, m.score)}
                style={{
                  aspectRatio: '1',
                  borderRadius: 12,
                  border: `1.5px solid ${tapped === idx ? 'var(--teal)' : 'var(--border)'}`,
                  background: tapped === idx ? 'var(--teal-light)' : 'white',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 4,
                  opacity: tapped !== null && tapped !== idx ? 0.4 : 1,
                  transform: tapped === idx ? 'scale(1.08)' : tapped !== null ? 'scale(0.95)' : 'scale(1)',
                  transition: 'all 0.2s',
                  fontSize: 28,
                }}
              >
                {m.emoji}
                <span style={{ fontSize: 11, color: 'var(--text-soft)', fontWeight: 400 }}>
                  {m.label}
                </span>
              </button>
            ))}
          </div>
        )}

        {saved && (
          <div style={{ textAlign: 'center', padding: '20px 0' }}>
            <div style={{ fontSize: 32, marginBottom: 8 }}>✓</div>
            <div style={{ fontSize: 14, color: 'var(--teal)', fontWeight: 500 }}>Saved</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>That&apos;s all you need to do today.</div>
          </div>
        )}

        <div style={{ borderTop: '1px solid var(--border-soft)', marginTop: 'auto', paddingTop: 16 }}>
          <button
            onClick={() => onNavigate(7)}
            style={{
              width: '100%', textAlign: 'center', background: 'none', border: 'none',
              cursor: 'pointer', color: 'var(--purple)', fontSize: 13, padding: '8px 4px',
            }}
          >
            Want to share more detail? →
          </button>
        </div>
      </div>

      <TabBar active="checkin" onNavigate={onNavigate} />
    </div>
  )
}
