export default function Footer() {
  return (
    <footer
      style={{
        background: 'var(--text-dark)',
        color: 'rgba(255,255,255,0.7)',
        padding: 'clamp(48px, 6vw, 72px) 24px 32px',
      }}
    >
      <div style={{ maxWidth: 1024, margin: '0 auto' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 40,
            marginBottom: 40,
          }}
        >
          {/* Brand */}
          <div>
            <div
              style={{
                fontFamily: 'var(--font-fraunces), serif',
                fontSize: 22,
                color: 'white',
                marginBottom: 6,
              }}
            >
              NeuroD
            </div>
            <p style={{ fontSize: 13, lineHeight: 1.6, color: 'rgba(255,255,255,0.5)' }}>
              Your mind, understood.
            </p>
          </div>

          {/* Links */}
          <div>
            <div
              style={{
                fontSize: 11,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: 'rgba(255,255,255,0.4)',
                marginBottom: 12,
                fontWeight: 500,
              }}
            >
              Site
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {['How it works', 'Principles', 'FAQ'].map(link => (
                <span
                  key={link}
                  style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', cursor: 'pointer' }}
                >
                  {link}
                </span>
              ))}
            </div>
          </div>

          {/* Built */}
          <div>
            <div
              style={{
                fontSize: 11,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: 'rgba(255,255,255,0.4)',
                marginBottom: 12,
                fontWeight: 500,
              }}
            >
              About
            </div>
            <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', lineHeight: 1.6 }}>
              Built during Neurodiversity Month 2026
            </p>
          </div>
        </div>

        <div
          style={{
            borderTop: '1px solid rgba(255,255,255,0.08)',
            paddingTop: 24,
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>
            Made with Claude by Anthropic · Hosted on Vercel
          </div>
          <div
            style={{
              fontSize: 13,
              color: 'rgba(255,255,255,0.5)',
              fontFamily: 'var(--font-fraunces), serif',
            }}
          >
            ♾️ Different minds change everything.
          </div>
        </div>
      </div>
    </footer>
  )
}
