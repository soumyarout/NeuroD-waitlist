'use client'

interface Props { onNavigate: (s: number) => void }

export default function DemoLanding({ onNavigate }: Props) {
  return (
    <div
      className="demo-screen fade-up"
      style={{ justifyContent: 'center', minHeight: '100%' }}
    >
      <div style={{ padding: '28px 24px', display: 'flex', flexDirection: 'column', justifyContent: 'center', flex: 1 }}>
        <div className="fade-up" style={{ marginBottom: 24 }}>
          <div
            style={{
              fontSize: 11,
              letterSpacing: '0.12em',
              color: 'var(--text-muted)',
              textTransform: 'uppercase',
              marginBottom: 16,
            }}
          >
            For the 1 in 8
          </div>
          <h1
            style={{
              fontFamily: 'var(--font-fraunces), serif',
              fontSize: 30,
              fontWeight: 400,
              lineHeight: 1.2,
              color: 'var(--text-dark)',
              marginBottom: 12,
            }}
          >
            Your mind,{' '}
            <em style={{ color: 'var(--purple)', fontStyle: 'normal' }}>understood.</em>
          </h1>
          <p style={{ fontSize: 15, lineHeight: 1.7, color: 'var(--text-mid)', maxWidth: 320 }}>
            Mental illness affects 1 in 8 people. Care is reactive, generic, and scarce.
            NeuroD learns your patterns, finds the real causes, and builds a plan that
            fits your brain.
          </p>
        </div>

        <div className="fade-up-2" style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 28 }}>
          {[
            {
              icon: (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--purple)" strokeWidth="2">
                  <path d="M2 12h4l3-9 4 18 3-9h6" />
                </svg>
              ),
              bg: 'var(--purple-light)',
              title: 'Spots what you can\'t see yet',
              body: 'Watches patterns in your mood, sleep, and energy — notices shifts before they become problems.',
            },
            {
              icon: (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="2">
                  <circle cx="6" cy="6" r="3" />
                  <circle cx="18" cy="18" r="3" />
                  <path d="M8.6 8.6L15.4 15.4" />
                  <circle cx="18" cy="6" r="3" />
                  <path d="M15.4 8.6L8.6 15.4" />
                </svg>
              ),
              bg: 'var(--teal-light)',
              title: 'Finds the real why',
              body: 'Not just "you feel low" — traces the chain. Office noise → poor sleep → social withdrawal → mood crash.',
            },
            {
              icon: (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--amber)" strokeWidth="2">
                  <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="12" y1="18" x2="12" y2="12" />
                  <line x1="9" y1="15" x2="15" y2="15" />
                </svg>
              ),
              bg: 'var(--amber-light)',
              title: 'Builds a plan that fits your brain',
              body: 'Every recommendation adapts to your neuro profile, your energy today, and what works for people like you.',
            },
          ].map(item => (
            <div
              key={item.title}
              className="demo-card"
              style={{ display: 'flex', gap: 14, alignItems: 'flex-start', padding: 16 }}
            >
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  background: item.bg,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                {item.icon}
              </div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--text-dark)', marginBottom: 2 }}>
                  {item.title}
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-soft)', lineHeight: 1.6 }}>
                  {item.body}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="fade-up-3" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <button className="demo-btn-primary" onClick={() => onNavigate(1)}>
            Try the demo →
          </button>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', textAlign: 'center', paddingTop: 4 }}>
            Free forever · No ads · Your data stays on your device
          </div>
        </div>
      </div>
    </div>
  )
}
