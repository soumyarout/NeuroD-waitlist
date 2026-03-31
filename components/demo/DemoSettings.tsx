'use client'

interface Props { onNavigate: (s: number) => void }

export default function DemoSettings({ onNavigate }: Props) {
  return (
    <div className="demo-screen">
      <div className="demo-nav">
        <button
          onClick={() => onNavigate(5)}
          style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--border-soft)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, color: 'var(--text-mid)' }}
        >←</button>
        <div style={{ fontFamily: 'var(--font-fraunces), serif', fontSize: 16, color: 'var(--text-dark)' }}>Settings</div>
      </div>

      <div className="demo-scroll">
        {/* Profile card */}
        <div className="demo-card fade-up" style={{ marginBottom: 16, textAlign: 'center' }}>
          <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'var(--purple-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, fontWeight: 500, color: 'var(--purple)', margin: '0 auto 10px' }}>A</div>
          <div style={{ fontSize: 16, fontWeight: 500, color: 'var(--text-dark)', marginBottom: 4 }}>Alex</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, justifyContent: 'center', marginBottom: 6 }}>
            {[
              { label: '♾️ AuDHD', bg: 'var(--purple-light)', color: 'var(--purple)' },
              { label: '⚡ Hyperfocus', bg: 'var(--teal-light)', color: 'var(--teal)' },
              { label: '❤️ Empathy', bg: '#FCE7F3', color: 'var(--rose)' },
            ].map(t => (
              <span key={t.label} style={{ padding: '3px 8px', borderRadius: 99, fontSize: 10, fontWeight: 500, background: t.bg, color: t.color }}>{t.label}</span>
            ))}
          </div>
          <button style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 12, color: 'var(--purple)', fontFamily: 'var(--font-dm-sans), sans-serif' }}>Edit profile</button>
        </div>

        {/* Preferences */}
        <SectionLabel label="Preferences" />
        <SettingsList items={[
          { label: 'Reading level', value: 'Friendly ›', color: 'var(--purple)' },
          { label: 'Crisis support', value: 'Enabled ›', color: 'var(--teal)' },
          { label: 'Dark mode', value: 'Auto ›', color: 'var(--text-soft)' },
          { label: 'Notifications', value: 'On ›', color: 'var(--text-soft)' },
        ]} />

        {/* About */}
        <SectionLabel label="About NeuroD" />
        <div className="demo-card" style={{ padding: 0, overflow: 'hidden', marginBottom: 20 }}>
          {[
            { label: 'How NeuroD works', action: () => onNavigate(13) },
            { label: 'About NeuroD', action: () => {} },
            { label: 'Privacy & your data', action: () => {} },
            { label: 'Help & FAQ', action: () => {} },
          ].map((item, i, arr) => (
            <div
              key={item.label}
              onClick={item.action}
              style={{
                padding: '14px 16px',
                borderBottom: i < arr.length - 1 ? '1px solid var(--border-soft)' : 'none',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                cursor: 'pointer',
              }}
            >
              <span style={{ fontSize: 13, color: 'var(--text-dark)' }}>{item.label}</span>
              <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>›</span>
            </div>
          ))}
        </div>

        {/* Data */}
        <SectionLabel label="Your data" />
        <div className="demo-card" style={{ padding: 0, overflow: 'hidden', marginBottom: 20 }}>
          {[
            { label: 'Export my data', value: 'JSON ↓', color: 'var(--teal)', danger: false },
            { label: 'Delete all my data', value: '›', color: 'var(--text-muted)', danger: true },
            { label: 'Sign out', value: '›', color: 'var(--text-muted)', danger: false, soft: true },
          ].map((item, i, arr) => (
            <div
              key={item.label}
              style={{
                padding: '14px 16px',
                borderBottom: i < arr.length - 1 ? '1px solid var(--border-soft)' : 'none',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <span style={{ fontSize: 13, color: item.danger ? '#DC2626' : item.soft ? 'var(--text-soft)' : 'var(--text-dark)' }}>{item.label}</span>
              <span style={{ fontSize: 12, color: item.color }}>{item.value}</span>
            </div>
          ))}
        </div>

        <div style={{ fontSize: 12, color: 'var(--text-muted)', textAlign: 'center' }}>NeuroD v1.0 · Neurodiversity Month 2026</div>
      </div>
    </div>
  )
}

function SectionLabel({ label }: { label: string }) {
  return (
    <div style={{ fontSize: 11, fontWeight: 500, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 8, paddingLeft: 4 }}>
      {label}
    </div>
  )
}

function SettingsList({ items }: { items: { label: string; value: string; color: string }[] }) {
  return (
    <div className="demo-card" style={{ padding: 0, overflow: 'hidden', marginBottom: 20 }}>
      {items.map((item, i) => (
        <div key={item.label} style={{ padding: '14px 16px', borderBottom: i < items.length - 1 ? '1px solid var(--border-soft)' : 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 13, color: 'var(--text-dark)' }}>{item.label}</span>
          <span style={{ fontSize: 12, color: item.color }}>{item.value}</span>
        </div>
      ))}
    </div>
  )
}
