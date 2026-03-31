'use client'

export default function Hero() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      style={{ minHeight: '100vh', background: 'var(--cream)' }}
      className="flex flex-col items-center justify-center px-6 py-16 text-center relative"
    >
      {/* Celebration banner */}
      <div
        style={{
          background: 'linear-gradient(90deg,#7C3AED11,#0D948811,#D9770611)',
          borderBottom: '1px solid var(--border-soft)',
        }}
        className="absolute top-0 left-0 right-0 flex items-center justify-center gap-2 px-5 py-2"
      >
        <span style={{ fontSize: 16 }}>♾️</span>
        <span style={{ fontSize: 11, color: 'var(--text-mid)' }}>
          <strong style={{ color: 'var(--purple)' }}>Neurodiversity Month</strong>
          {' '}· Celebrating different minds
        </span>
      </div>

      <div className="max-w-2xl mx-auto animate-slide-in" style={{ marginTop: '2rem' }}>
        <div
          style={{ fontSize: 11, letterSpacing: '0.12em', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: 20 }}
        >
          For the 1 in 8
        </div>

        <h1
          style={{
            fontFamily: 'var(--font-fraunces), Fraunces, serif',
            fontSize: 'clamp(32px, 6vw, 56px)',
            fontWeight: 400,
            lineHeight: 1.15,
            color: 'var(--text-dark)',
            marginBottom: 20,
          }}
        >
          Your mind,{' '}
          <em style={{ color: 'var(--purple)', fontStyle: 'normal' }}>understood.</em>
          <br />
          Not fixed — supported.
        </h1>

        <p
          style={{
            fontSize: 18,
            lineHeight: 1.7,
            color: 'var(--text-mid)',
            maxWidth: 560,
            margin: '0 auto 36px',
          }}
          className="animate-slide-in-2"
        >
          Mental illness affects 1 in 8 people globally. Care is reactive, generic,
          and scarce. NeuroD learns your patterns, finds the real causes, and builds
          a plan that fits your brain.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center animate-slide-in-3">
          <button
            onClick={() => scrollTo('waitlist')}
            style={{
              padding: '16px 32px',
              borderRadius: 'var(--r)',
              background: 'var(--purple)',
              color: 'white',
              border: 'none',
              fontSize: 16,
              fontWeight: 500,
              cursor: 'pointer',
              fontFamily: 'var(--font-dm-sans), sans-serif',
              transition: 'all 0.2s',
            }}
            onMouseOver={e => {
              ;(e.target as HTMLButtonElement).style.background = 'var(--purple-deep)'
              ;(e.target as HTMLButtonElement).style.transform = 'translateY(-1px)'
            }}
            onMouseOut={e => {
              ;(e.target as HTMLButtonElement).style.background = 'var(--purple)'
              ;(e.target as HTMLButtonElement).style.transform = 'translateY(0)'
            }}
          >
            Join the waitlist — it&apos;s free
          </button>
          <button
            onClick={() => scrollTo('demo')}
            style={{
              padding: '16px 32px',
              borderRadius: 'var(--r)',
              background: 'transparent',
              color: 'var(--purple)',
              border: '1.5px solid var(--purple-mid)',
              fontSize: 16,
              fontWeight: 500,
              cursor: 'pointer',
              fontFamily: 'var(--font-dm-sans), sans-serif',
              transition: 'all 0.2s',
            }}
          >
            See how it works ↓
          </button>
        </div>

        <p className="animate-slide-in-4" style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 24 }}>
          Launching 2026 · Free forever · No ads · Your data stays yours
        </p>
      </div>
    </section>
  )
}
