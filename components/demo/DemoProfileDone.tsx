'use client'

interface Props { onNavigate: (s: number) => void }

export default function DemoProfileDone({ onNavigate }: Props) {
  return (
    <div
      className="demo-screen"
      style={{ justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: '0 24px' }}
    >
      <div style={{ fontSize: 64, marginBottom: 20 }} className="fade-up">♾️</div>
      <h2
        className="fade-up-2"
        style={{
          fontFamily: 'var(--font-fraunces), serif',
          fontSize: 21,
          fontWeight: 400,
          color: 'var(--text-dark)',
          marginBottom: 10,
        }}
      >
        You&apos;re set, Alex.
      </h2>
      <p className="fade-up-3" style={{ fontSize: 14, color: 'var(--text-mid)', maxWidth: 280, marginBottom: 28, lineHeight: 1.75 }}>
        NeuroD now knows your strengths and how to adapt for your mind.
        Let&apos;s start understanding your patterns.
      </p>

      <div
        className="fade-up-4"
        style={{
          background: 'var(--purple-light)',
          borderRadius: 'var(--r)',
          padding: '16px 20px',
          marginBottom: 28,
          maxWidth: 320,
          width: '100%',
        }}
      >
        <div style={{ fontSize: 12, color: 'var(--purple)', fontWeight: 500, marginBottom: 8 }}>Your Profile</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
          {[
            { label: '♾️ AuDHD', bg: 'var(--purple-light)', color: 'var(--purple)' },
            { label: '⚡ Hyperfocus', bg: 'var(--teal-light)', color: 'var(--teal)' },
            { label: '❤️ Empathy', bg: '#FCE7F3', color: 'var(--rose)' },
            { label: '🔍 Patterns', bg: 'var(--amber-light)', color: 'var(--amber)' },
          ].map(t => (
            <span
              key={t.label}
              style={{
                padding: '4px 10px',
                borderRadius: 99,
                fontSize: 11,
                fontWeight: 500,
                background: t.bg,
                color: t.color,
              }}
            >
              {t.label}
            </span>
          ))}
        </div>
      </div>

      <div className="fade-up-5" style={{ width: '100%', maxWidth: 320, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <button className="demo-btn-primary" onClick={() => onNavigate(5)}>
          Go to my dashboard →
        </button>
        <button className="demo-btn-secondary" onClick={() => onNavigate(6)}>
          Do my first check-in
        </button>
      </div>
    </div>
  )
}
