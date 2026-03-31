'use client'

import { useState } from 'react'
import { DemoNav, ProgressDots, ToggleRow } from './shared'

interface Props { onNavigate: (s: number) => void }

const neuroOptions = [
  '🧠 ADHD', '✦ Autistic', '📖 Dyslexia', '🎯 Dyspraxia',
  '🔢 Dyscalculia', '⚡ Tourette\'s', '🌊 Sensory SPD', '♾️ AuDHD',
  '🤷 Not sure yet', '💡 Just exploring',
]

export default function DemoProfile1({ onNavigate }: Props) {
  const [selected, setSelected] = useState<string[]>([])
  const [pronouns, setPronouns] = useState('they/them')
  const [tone, setTone] = useState('Friendly')

  const toggle = (opt: string) =>
    setSelected(prev => prev.includes(opt) ? prev.filter(x => x !== opt) : [...prev, opt])

  return (
    <div className="demo-screen">
      <DemoNav title="Your Profile" onBack={() => onNavigate(0)} step="1 of 3" />
      <ProgressDots total={3} current={0} />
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
          How does your<br />mind work?
        </h2>
        <p style={{ fontSize: 14, color: 'var(--text-mid)', lineHeight: 1.75, marginBottom: 20 }}>
          Select everything that resonates. No diagnosis needed — you can always change this later.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 24 }}>
          {neuroOptions.map(opt => (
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
            Your pronouns
          </div>
          <ToggleRow options={['they/them', 'she/her', 'he/him', 'other']} selected={pronouns} onSelect={setPronouns} />
        </div>

        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--text-soft)', marginBottom: 8, letterSpacing: '0.03em', textTransform: 'uppercase' }}>
            How would you like NeuroD to talk to you?
          </div>
          <ToggleRow options={['Simple & clear', 'Friendly', 'Clinical']} selected={tone} onSelect={setTone} />
        </div>

        <button className="demo-btn-primary" onClick={() => onNavigate(2)}>
          Next: my strengths →
        </button>
        <div style={{ textAlign: 'center', marginTop: 10 }}>
          <button
            onClick={() => onNavigate(2)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 14, color: 'var(--text-soft)', padding: '8px 4px' }}
          >
            Skip for now
          </button>
        </div>
      </div>
    </div>
  )
}
