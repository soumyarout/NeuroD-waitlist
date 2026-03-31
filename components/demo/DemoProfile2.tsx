'use client'

import { useState } from 'react'
import { DemoNav, ProgressDots } from './shared'

interface Props { onNavigate: (s: number) => void }

const strengths = [
  '⚡ Hyperfocus', '🎨 Creative thinking', '🔍 Pattern recognition',
  '💡 Innovative ideas', '❤️ Deep empathy', '🧩 Systems thinking',
  '🗣 Verbal expression', '🔮 Intuition', '🌱 Sensory awareness',
  '📐 Visual-spatial', '📚 Deep knowledge', '🤸 Adaptability',
]

const defaultSelected = ['⚡ Hyperfocus', '🔍 Pattern recognition', '❤️ Deep empathy', '🌱 Sensory awareness']

export default function DemoProfile2({ onNavigate }: Props) {
  const [selected, setSelected] = useState<string[]>(defaultSelected)

  const toggle = (opt: string) =>
    setSelected(prev => prev.includes(opt) ? prev.filter(x => x !== opt) : [...prev, opt])

  return (
    <div className="demo-screen">
      <DemoNav title="My Strengths" onBack={() => onNavigate(1)} step="2 of 3" />
      <ProgressDots total={3} current={1} />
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
          What are you<br />
          <em style={{ color: 'var(--teal)', fontStyle: 'normal' }}>brilliant</em> at?
        </h2>
        <p style={{ fontSize: 14, color: 'var(--text-mid)', lineHeight: 1.75, marginBottom: 20 }}>
          Tap everything that feels true. Your plan will lead with these.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 24 }}>
          {strengths.map(s => (
            <span
              key={s}
              onClick={() => toggle(s)}
              className={`demo-pill ${selected.includes(s) ? 'demo-pill-selected' : 'demo-pill-outline'}`}
            >
              {s}
            </span>
          ))}
        </div>

        {selected.length > 0 && (
          <div
            className="demo-card"
            style={{
              marginBottom: 20,
              borderLeft: '3px solid var(--teal)',
              borderRadius: '0 var(--r) var(--r) 0',
            }}
          >
            <div style={{ fontSize: 12, color: 'var(--teal)', fontWeight: 500, marginBottom: 6 }}>
              Your strength profile
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {selected.slice(0, 4).map((s, i) => {
                const colors = ['purple', 'teal', 'rose', 'amber'] as const
                const bgs = ['var(--purple-light)', 'var(--teal-light)', '#FCE7F3', 'var(--amber-light)']
                const clrs = ['var(--purple)', 'var(--teal)', 'var(--rose)', 'var(--amber)']
                return (
                  <span
                    key={s}
                    style={{
                      padding: '4px 10px',
                      borderRadius: 99,
                      fontSize: 11,
                      fontWeight: 500,
                      background: bgs[i % 4],
                      color: clrs[i % 4],
                    }}
                  >
                    {s}
                  </span>
                )
              })}
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 8 }}>
              Every recommendation will build on what you&apos;re already good at.
            </div>
          </div>
        )}

        <button className="demo-btn-primary" onClick={() => onNavigate(3)}>
          Next: support needs →
        </button>
      </div>
    </div>
  )
}
