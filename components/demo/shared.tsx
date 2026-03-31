'use client'

import React from 'react'

// ── Tab bar ────────────────────────────────────────────────
type Tab = 'home' | 'checkin' | 'insights' | 'plan' | 'chat'

interface TabBarProps {
  active: Tab
  onNavigate: (screen: number) => void
}

export function TabBar({ active, onNavigate }: TabBarProps) {
  const tabs: { id: Tab; icon: string; label: string; screen: number }[] = [
    { id: 'home', icon: '🏠', label: 'Home', screen: 5 },
    { id: 'checkin', icon: '📓', label: 'Check-in', screen: 6 },
    { id: 'insights', icon: '📊', label: 'Insights', screen: 8 },
    { id: 'plan', icon: '✦', label: 'Plan', screen: 9 },
    { id: 'chat', icon: '💬', label: 'Chat', screen: 10 },
  ]

  return (
    <div className="demo-tab-bar">
      {tabs.map(t => (
        <button
          key={t.id}
          onClick={() => onNavigate(t.screen)}
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 3,
            padding: '6px 4px',
            cursor: 'pointer',
            border: 'none',
            background: 'none',
            fontFamily: 'var(--font-dm-sans), sans-serif',
          }}
        >
          <span style={{ fontSize: 20 }}>{t.icon}</span>
          <span
            style={{
              fontSize: 9,
              fontWeight: 500,
              letterSpacing: '0.03em',
              color: active === t.id ? 'var(--purple)' : 'var(--text-muted)',
              textTransform: 'uppercase',
            }}
          >
            {t.label}
          </span>
        </button>
      ))}
    </div>
  )
}

// ── Nav bar ────────────────────────────────────────────────
interface NavProps {
  title: string
  onBack: () => void
  step?: string
  action?: React.ReactNode
}

export function DemoNav({ title, onBack, step, action }: NavProps) {
  return (
    <div className="demo-nav">
      <button
        onClick={onBack}
        style={{
          width: 32,
          height: 32,
          borderRadius: '50%',
          background: 'var(--border-soft)',
          border: 'none',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 14,
          color: 'var(--text-mid)',
          flexShrink: 0,
        }}
      >
        ←
      </button>
      <div
        style={{
          fontFamily: 'var(--font-fraunces), serif',
          fontSize: 16,
          fontWeight: 400,
          color: 'var(--text-dark)',
          flex: 1,
        }}
      >
        {title}
      </div>
      {step && <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{step}</span>}
      {action}
    </div>
  )
}

// ── Progress dots ──────────────────────────────────────────
export function ProgressDots({ total, current }: { total: number; current: number }) {
  return (
    <div style={{ display: 'flex', gap: 4, padding: '4px 20px 6px' }}>
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          style={{
            height: 6,
            borderRadius: 3,
            background:
              i < current
                ? 'var(--purple-light)'
                : i === current
                ? 'var(--purple)'
                : 'var(--border)',
            width: i === current ? 20 : 6,
            border: i < current ? '1px solid var(--purple)' : 'none',
            transition: 'all 0.2s',
          }}
        />
      ))}
    </div>
  )
}

// ── Pill toggle ────────────────────────────────────────────
interface PillProps {
  label: string
  selected: boolean
  onToggle: () => void
}

export function Pill({ label, selected, onToggle }: PillProps) {
  return (
    <span
      onClick={onToggle}
      className={`demo-pill ${selected ? 'demo-pill-selected' : 'demo-pill-outline'}`}
    >
      {label}
    </span>
  )
}

// ── Toggle row ─────────────────────────────────────────────
interface ToggleRowProps {
  options: string[]
  selected: string
  onSelect: (opt: string) => void
  color?: 'teal' | 'purple'
}

export function ToggleRow({ options, selected, onSelect, color = 'teal' }: ToggleRowProps) {
  const selBg = color === 'teal' ? 'var(--teal-light)' : 'var(--purple-light)'
  const selColor = color === 'teal' ? 'var(--teal)' : 'var(--purple)'
  const selBorder = color === 'teal' ? 'var(--teal)' : 'var(--purple)'

  return (
    <div style={{ display: 'flex', gap: 6 }}>
      {options.map(opt => (
        <button
          key={opt}
          onClick={() => onSelect(opt)}
          style={{
            flex: 1,
            padding: '9px 8px',
            borderRadius: 'var(--r-sm)',
            border: `1.5px solid ${selected === opt ? selBorder : 'var(--border)'}`,
            background: selected === opt ? selBg : 'white',
            cursor: 'pointer',
            fontSize: 12,
            color: selected === opt ? selColor : 'var(--text-soft)',
            fontWeight: selected === opt ? 500 : 400,
            textAlign: 'center',
            transition: 'all 0.18s',
            fontFamily: 'var(--font-dm-sans), sans-serif',
          }}
        >
          {opt}
        </button>
      ))}
    </div>
  )
}

// ── Signal chip ────────────────────────────────────────────
type ChipType = 'good' | 'watch' | 'act'

export function SignalChip({ type, label }: { type: ChipType; label: string }) {
  const styles: Record<ChipType, { bg: string; color: string }> = {
    good: { bg: 'var(--teal-light)', color: 'var(--teal)' },
    watch: { bg: 'var(--amber-light)', color: 'var(--amber)' },
    act: { bg: '#FFEDD5', color: 'var(--orange)' },
  }
  const s = styles[type]
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 5,
        padding: '4px 10px',
        borderRadius: 99,
        fontSize: 11,
        fontWeight: 500,
        background: s.bg,
        color: s.color,
      }}
    >
      {label}
    </span>
  )
}

// ── Sparkline ──────────────────────────────────────────────
export function Sparkline({ heights, colors }: { heights: number[]; colors: string[] }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 4, height: 44 }}>
      {heights.map((h, i) => (
        <div
          key={i}
          style={{
            flex: 1,
            borderRadius: '3px 3px 0 0',
            background: colors[i] || 'var(--border)',
            height: `${h}%`,
          }}
        />
      ))}
    </div>
  )
}

// ── Strength tag ───────────────────────────────────────────
const tagColors: Record<string, { bg: string; color: string }> = {
  purple: { bg: 'var(--purple-light)', color: 'var(--purple)' },
  teal:   { bg: 'var(--teal-light)',   color: 'var(--teal)' },
  amber:  { bg: 'var(--amber-light)',  color: 'var(--amber)' },
  rose:   { bg: '#FCE7F3',            color: 'var(--rose)' },
}

export function StrengthTag({ label, color }: { label: string; color: keyof typeof tagColors }) {
  const s = tagColors[color]
  return (
    <span
      style={{
        padding: '4px 10px',
        borderRadius: 99,
        fontSize: 11,
        fontWeight: 500,
        background: s.bg,
        color: s.color,
        display: 'inline-flex',
        alignItems: 'center',
        gap: 4,
      }}
    >
      {label}
    </span>
  )
}

// ── Celebration banner ─────────────────────────────────────
export function CelebrationBanner() {
  return (
    <div
      style={{
        background: 'linear-gradient(90deg,#7C3AED11,#0D948811,#D9770611,#E85D2411)',
        borderBottom: '1px solid var(--border-soft)',
        padding: '8px 20px',
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        fontSize: 11,
        color: 'var(--text-mid)',
        flexShrink: 0,
      }}
    >
      <span style={{ fontSize: 16 }}>♾️</span>
      <span>
        <strong style={{ color: 'var(--purple)' }}>Neurodiversity Month</strong>
        {' '}· Your strengths are being celebrated
      </span>
    </div>
  )
}
