'use client'

interface Props { onNavigate: (s: number) => void }

export default function DemoCrisis({ onNavigate }: Props) {
  return (
    <div
      className="demo-screen"
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        background: '#1C1917',
        padding: '32px 24px',
        position: 'relative',
      }}
    >
      <button
        onClick={() => onNavigate(5)}
        style={{
          position: 'absolute',
          top: 20,
          right: 20,
          background: 'rgba(255,255,255,0.1)',
          border: 'none',
          color: 'rgba(255,255,255,0.5)',
          width: 36,
          height: 36,
          borderRadius: '50%',
          cursor: 'pointer',
          fontSize: 16,
        }}
      >
        ×
      </button>

      {/* Breathing circle */}
      <div
        style={{
          width: 160,
          height: 160,
          borderRadius: '50%',
          background: 'radial-gradient(circle, var(--teal-light) 0%, var(--teal) 100%)',
          animation: 'breathe 8s ease-in-out infinite',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'var(--font-fraunces), serif',
          fontSize: 15,
          color: 'white',
          fontWeight: 300,
          marginBottom: 32,
        }}
      >
        breathe
      </div>

      <p
        style={{
          color: 'rgba(255,255,255,0.7)',
          fontFamily: 'var(--font-fraunces), serif',
          fontSize: 18,
          marginBottom: 32,
          lineHeight: 1.5,
        }}
      >
        Right now, you&apos;re here.<br />That&apos;s enough.
      </p>

      <div style={{ width: '100%', maxWidth: 300, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <a
          href="tel:116123"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: 16,
            background: 'rgba(255,255,255,0.08)',
            borderRadius: 12,
            textDecoration: 'none',
            border: '1px solid rgba(255,255,255,0.1)',
          }}
        >
          <div style={{ width: 40, height: 40, borderRadius: 10, background: 'rgba(13,148,136,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>📞</div>
          <div style={{ textAlign: 'left' }}>
            <div style={{ color: 'white', fontSize: 14, fontWeight: 500 }}>Samaritans: 116 123</div>
            <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>Free · 24 hours · No judgement</div>
          </div>
        </a>

        <a
          href="sms:85258"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: 16,
            background: 'rgba(255,255,255,0.08)',
            borderRadius: 12,
            textDecoration: 'none',
            border: '1px solid rgba(255,255,255,0.1)',
          }}
        >
          <div style={{ width: 40, height: 40, borderRadius: 10, background: 'rgba(139,92,246,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>💬</div>
          <div style={{ textAlign: 'left' }}>
            <div style={{ color: 'white', fontSize: 14, fontWeight: 500 }}>Text SHOUT to 85258</div>
            <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>Free crisis text line</div>
          </div>
        </a>
      </div>
    </div>
  )
}
