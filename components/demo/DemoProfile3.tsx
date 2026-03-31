'use client'

import { useState } from 'react'
import { DemoNav, ProgressDots, ToggleRow } from './shared'

interface Props { onNavigate: (s: number) => void }

const supportNeeds = [
  '😴 Sleep regulation', '🔊 Sensory overload', '📋 Executive function',
  '💬 Social battery', '😰 Anxiety', '💊 Medication timing',
  '📅 Routine building', '🥘 Eating patterns', '🏥 GP communication',
]

const defaultSelected = ['😴 Sleep regulation', '🔊 Sensory overload', '😰 Anxiety']

export default function DemoProfile3({ onNavigate }: Props) {
  const [selected, setSelected] = useState<string[]>(defaultSelected)
  const [crisis, setCrisis] = useState('Yes please')

  const toggle = (opt: string) =>
    setSelected(prev => prev.includes(opt) ? prev.filter(x => x !== opt) : [...prev, opt])

  return (
    <div className="demo-screen">
      <DemoNav title="Support Needs" onBack={() => onNavigate(2)} step="3 of 3" />
      <ProgressDots total={3} current={2} />
      <div className="demo-scroll">
        <h2
          style={{
            fontFamily: 'var(--font-fraunces), serif',
            fontSize: 21,
            fontWeight: 400,
            color: 'var(--text-dark)',
            marginBottom: 8,
          }}
        >
          What does{' '}
          <em style={{ color: 'var(--amber)', fontStyle: 'normal' }}>support</em>
          <br />look like for you?
        </h2>
        <p style={{ fontSize: 14, color: 'var(--text-mid)', lineHeight: 1.75, marginBottom: 20 }}>
          This helps NeuroD adapt every recommendation. No judgement, just understanding.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 20 }}>
          {supportNeeds.map(opt => (
            <span
              key={opt}
              onClick={() => toggle(opt)}
              className={`demo-pill ${selected.includes(opt) ? 'demo-pill-selected' : 'demo-pill-outline'}`}
            >
              {opt}
            </span>
          ))}
        </div>

        <div className="demo-card-soft" style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--text-soft)', marginBottom: 6, letterSpacing: '0.03em', textTransform: 'uppercase' }}>
            Crisis support
          </div>
          <p style={{ fontSize: 12, color: 'var(--text-soft)', marginBottom: 10, lineHeight: 1.6 }}>
            If your wellbeing dips significantly, would you like NeuroD to show support contacts?
          </p>
          <ToggleRow options={['Yes please', 'Ask me then', 'No thanks']} selected={crisis} onSelect={setCrisis} />
        </div>

        <button className="demo-btn-primary" onClick={() => onNavigate(4)}>
          Create my profile ✦
        </button>
        <div style={{ fontSize: 12, color: 'var(--text-muted)', textAlign: 'center', marginTop: 10 }}>
          Encrypted. Stored on your device. Only you can see it.
        </div>
      </div>
    </div>
  )
}
