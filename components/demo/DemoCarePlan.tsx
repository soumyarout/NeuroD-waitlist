'use client'

import { useState } from 'react'
import { TabBar } from './shared'

interface Props { onNavigate: (s: number) => void }

const interventions = [
  {
    icon: '😴',
    iconBg: 'var(--amber-light)',
    title: 'Sensory wind-down routine',
    effort: 'low effort',
    effortBg: 'var(--teal-light)',
    effortColor: 'var(--teal)',
    body: 'Start a 15-minute sensory de-escalation 60 minutes before bed. Dim lights to warm tones, reduce sound, avoid screens. For AuDHD brains, this helps the nervous system shift out of hyperarousal — the reason sleep feels impossible even when you\'re exhausted.',
    when: 'every evening · Takes: 15 min',
    tags: [
      { label: 'AuDHD-adapted', bg: 'var(--teal-light)', color: 'var(--teal)', border: 'var(--teal)' },
      { label: 'Based on: CBT-I', bg: 'var(--amber-light)', color: 'var(--amber)', border: 'transparent' },
    ],
  },
  {
    icon: '💙',
    iconBg: '#FCE7F3',
    title: 'Low-stakes social micro-dose',
    effort: 'low effort',
    effortBg: 'var(--teal-light)',
    effortColor: 'var(--teal)',
    body: 'Send one text, voice note, or meme to someone you trust. No obligation to continue the conversation. Your data shows social contact — even minimal — tends to break the withdrawal pattern within 48 hours.',
    when: 'any time this week · Takes: 2 min',
    tags: [
      { label: 'Autism-adapted', bg: 'var(--teal-light)', color: 'var(--teal)', border: 'var(--teal)' },
      { label: 'Based on: ACT', bg: 'var(--purple-light)', color: 'var(--purple)', border: 'transparent' },
    ],
  },
  {
    icon: '⚡',
    iconBg: 'var(--purple-light)',
    title: 'Protect one hyperfocus block',
    effort: 'medium',
    effortBg: 'var(--amber-light)',
    effortColor: 'var(--amber)',
    body: 'Schedule one 2-hour deep work block this week and protect it like a meeting. Hyperfocus is your most underused strength right now — reactivating it builds momentum and improves next-day energy. Shut notifications, use noise-cancelling if you have them.',
    when: 'pick one day · Takes: 2 hours',
    tags: [
      { label: 'ADHD-adapted', bg: 'var(--teal-light)', color: 'var(--teal)', border: 'var(--teal)' },
      { label: 'Based on: DBT', bg: 'var(--teal-light)', color: 'var(--teal)', border: 'transparent' },
    ],
  },
]

export default function DemoCarePlan({ onNavigate }: Props) {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <div className="demo-screen">
      <div className="demo-nav">
        <button
          onClick={() => onNavigate(5)}
          style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--border-soft)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, color: 'var(--text-mid)' }}
        >←</button>
        <div style={{ fontFamily: 'var(--font-fraunces), serif', fontSize: 16, color: 'var(--text-dark)' }}>Your Plan</div>
        <button style={{ marginLeft: 'auto', background: 'none', border: 'none', cursor: 'pointer', fontSize: 12, color: 'var(--purple)', fontFamily: 'var(--font-dm-sans), sans-serif' }}>Refresh</button>
      </div>

      <div className="demo-scroll">
        {/* Strengths banner */}
        <div
          className="fade-up"
          style={{ background: 'linear-gradient(135deg,#EDE9FE 0%,#CCFBF1 100%)', borderRadius: 'var(--r)', padding: 16, marginBottom: 14 }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 8 }}>
            {[
              { label: '⚡ Hyperfocus', bg: 'var(--purple-light)', color: 'var(--purple)' },
              { label: '🔍 Patterns', bg: 'var(--teal-light)', color: 'var(--teal)' },
              { label: '❤️ Empathy', bg: '#FCE7F3', color: 'var(--rose)' },
            ].map(t => (
              <span key={t.label} style={{ padding: '4px 10px', borderRadius: 99, fontSize: 11, fontWeight: 500, background: t.bg, color: t.color }}>{t.label}</span>
            ))}
          </div>
          <h3 style={{ fontFamily: 'var(--font-fraunces), serif', fontSize: 15, fontWeight: 400, color: 'var(--text-dark)', marginBottom: 4 }}>Your strengths are leading this plan.</h3>
          <p style={{ fontSize: 12, color: 'var(--text-mid)', lineHeight: 1.65 }}>Your ability to spot patterns in your own experience is your biggest asset here. This plan builds on that.</p>
        </div>

        {/* Weekly focus */}
        <div className="demo-card-soft fade-up-2" style={{ marginBottom: 14, display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ fontSize: 28 }}>🎯</div>
          <div>
            <div style={{ fontSize: 11, color: 'var(--teal)', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: 2 }}>This week&apos;s single focus</div>
            <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--text-dark)' }}>Dim lights 1 hour before bed, just once</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Smallest action · highest expected impact</div>
          </div>
        </div>

        <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--text-soft)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: 10 }}>Your 3 personalised actions</div>

        {interventions.map((item, i) => (
          <div key={i} style={{ border: '1px solid var(--border)', borderRadius: 'var(--r)', overflow: 'hidden', background: 'white', marginBottom: 10 }}>
            <div
              onClick={() => setOpen(open === i ? null : i)}
              style={{ padding: '13px 15px', display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}
            >
              <div style={{ width: 32, height: 32, borderRadius: 8, background: item.iconBg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15, flexShrink: 0 }}>{item.icon}</div>
              <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-dark)', flex: 1 }}>{item.title}</div>
              <span style={{ fontSize: 10, padding: '2px 7px', borderRadius: 99, background: item.effortBg, color: item.effortColor }}>{item.effort}</span>
              <span style={{ fontSize: 14, color: 'var(--text-muted)', transform: open === i ? 'rotate(90deg)' : '', transition: 'transform 0.2s' }}>›</span>
            </div>
            {open === i && (
              <div style={{ padding: '0 15px 13px', fontSize: 12, color: 'var(--text-soft)', lineHeight: 1.65 }}>
                <p style={{ marginBottom: 8 }}>{item.body}</p>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 6 }}>When: {item.when}</div>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  {item.tags.map(tag => (
                    <span key={tag.label} style={{ padding: '3px 8px', borderRadius: 99, fontSize: 10, background: tag.bg, color: tag.color, border: `1.5px solid ${tag.border}` }}>{tag.label}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}

        <div className="demo-card-soft" style={{ margin: '16px 0', textAlign: 'center' }}>
          <div style={{ fontSize: 20, marginBottom: 6 }}>✦</div>
          <p style={{ fontSize: 12, color: 'var(--purple)', fontWeight: 500, marginBottom: 4 }}>Your brain isn&apos;t broken.</p>
          <p style={{ fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.65 }}>It processes the world more intensely than most. These changes reduce unnecessary load so your actual strengths can show up.</p>
        </div>

        <button className="demo-btn-secondary" style={{ marginBottom: 16 }} onClick={() => onNavigate(10)}>
          💬 Ask NeuroD to explain any of this
        </button>

        <div style={{ borderTop: '1px solid var(--border-soft)', paddingTop: 12 }}>
          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>AI-generated plan · Not clinical advice · Talk to your GP about changes you&apos;d like to make</div>
        </div>
      </div>

      <TabBar active="plan" onNavigate={onNavigate} />
    </div>
  )
}
