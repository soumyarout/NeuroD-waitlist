'use client'

import { useState } from 'react'
import { ToggleRow } from './shared'

interface Props { onNavigate: (s: number) => void }

const sleepOptions = ['< 5h', '5–6h', '6–7h', '7–8h', '8h+']
const energyOptions = [
  { emoji: '🪫', label: 'empty' },
  { emoji: '😮‍💨', label: 'low' },
  { emoji: '😐', label: 'mid' },
  { emoji: '🙂', label: 'good' },
  { emoji: '⚡', label: 'high' },
]

export default function DemoDetailedCheckin({ onNavigate }: Props) {
  const [sleep, setSleep] = useState('6–7h')
  const [energy, setEnergy] = useState('mid')
  const [social, setSocial] = useState('A little')

  return (
    <div className="demo-screen">
      <div className="demo-nav">
        <button
          onClick={() => onNavigate(6)}
          style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--border-soft)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, color: 'var(--text-mid)' }}
        >←</button>
        <div style={{ fontFamily: 'var(--font-fraunces), serif', fontSize: 16, color: 'var(--text-dark)' }}>Detailed Check-in</div>
      </div>

      <div className="demo-scroll">
        {/* Sleep */}
        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--text-soft)', marginBottom: 8, letterSpacing: '0.03em', textTransform: 'uppercase' }}>Sleep last night</div>
          <div style={{ display: 'flex', gap: 6, justifyContent: 'space-between' }}>
            {sleepOptions.map(opt => (
              <button
                key={opt}
                onClick={() => setSleep(opt)}
                style={{
                  flex: 1,
                  padding: '9px 2px',
                  borderRadius: 'var(--r-sm)',
                  border: `1.5px solid ${sleep === opt ? 'var(--teal)' : 'var(--border)'}`,
                  background: sleep === opt ? 'var(--teal-light)' : 'white',
                  cursor: 'pointer',
                  fontSize: 12,
                  color: sleep === opt ? 'var(--teal)' : 'var(--text-soft)',
                  textAlign: 'center',
                  transition: 'all 0.18s',
                  fontFamily: 'var(--font-dm-sans), sans-serif',
                }}
              >{opt}</button>
            ))}
          </div>
        </div>

        {/* Energy */}
        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--text-soft)', marginBottom: 8, letterSpacing: '0.03em', textTransform: 'uppercase' }}>Energy today</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 8 }}>
            {energyOptions.map(opt => (
              <button
                key={opt.label}
                onClick={() => setEnergy(opt.label)}
                style={{
                  aspectRatio: '1',
                  borderRadius: 'var(--r-sm)',
                  border: `1.5px solid ${energy === opt.label ? 'var(--purple)' : 'var(--border)'}`,
                  background: energy === opt.label ? 'var(--purple-light)' : 'white',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 3,
                  transition: 'all 0.18s',
                  fontSize: 20,
                }}
              >
                {opt.emoji}
                <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>{opt.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Social */}
        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--text-soft)', marginBottom: 8, letterSpacing: '0.03em', textTransform: 'uppercase' }}>Social contact today</div>
          <ToggleRow options={['None', 'A little', 'Plenty']} selected={social} onSelect={setSocial} />
        </div>

        {/* Notes */}
        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--text-soft)', marginBottom: 8, letterSpacing: '0.03em', textTransform: 'uppercase' }}>
            Anything on your mind? <span style={{ fontWeight: 400, color: 'var(--text-muted)' }}>(optional)</span>
          </div>
          <textarea
            rows={3}
            placeholder="Write anything — or leave blank. Both are fine."
            style={{
              width: '100%',
              border: '1.5px solid var(--border)',
              borderRadius: 'var(--r-sm)',
              padding: 12,
              fontFamily: 'var(--font-dm-sans), sans-serif',
              fontSize: 13,
              lineHeight: 1.65,
              color: 'var(--text-dark)',
              background: 'white',
              resize: 'none',
            }}
          />
        </div>

        <button className="demo-btn-primary" onClick={() => onNavigate(5)}>Save check-in</button>
        <div style={{ fontSize: 12, color: 'var(--text-muted)', textAlign: 'center', marginTop: 10 }}>
          NeuroD analyses your patterns in the background. No extra effort needed.
        </div>
      </div>
    </div>
  )
}
