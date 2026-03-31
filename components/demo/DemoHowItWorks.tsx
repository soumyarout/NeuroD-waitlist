'use client'

interface Props { onNavigate: (s: number) => void }

export default function DemoHowItWorks({ onNavigate }: Props) {
  return (
    <div className="demo-screen">
      <div className="demo-nav">
        <button
          onClick={() => onNavigate(12)}
          style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--border-soft)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, color: 'var(--text-mid)' }}
        >←</button>
        <div style={{ fontFamily: 'var(--font-fraunces), serif', fontSize: 16, color: 'var(--text-dark)' }}>How NeuroD Works</div>
      </div>

      <div className="demo-scroll">
        <h2 className="fade-up" style={{ fontFamily: 'var(--font-fraunces), serif', fontSize: 21, fontWeight: 400, color: 'var(--text-dark)', marginBottom: 4 }}>
          Three kinds of AI.<br />
          <em style={{ color: 'var(--purple)', fontStyle: 'normal' }}>One goal.</em>
        </h2>
        <p className="fade-up" style={{ fontSize: 14, color: 'var(--text-mid)', lineHeight: 1.75, marginBottom: 24 }}>
          Here&apos;s what&apos;s actually happening behind the scenes.
        </p>

        {/* Pattern Recognition */}
        <div className="demo-card fade-up-2" style={{ marginBottom: 14, borderLeft: '3px solid var(--purple)', borderRadius: '0 var(--r) var(--r) 0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: 'var(--purple-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--purple)" strokeWidth="2"><path d="M2 12h4l3-9 4 18 3-9h6" /></svg>
            </div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-dark)' }}>Pattern Recognition AI</div>
              <div style={{ fontSize: 11, color: 'var(--purple)' }}>Powers &ldquo;Early Signals&rdquo;</div>
            </div>
          </div>
          <p style={{ fontSize: 12, color: 'var(--text-mid)', lineHeight: 1.75, marginBottom: 10 }}>
            Every check-in feeds into pattern detection — trend analysis across 7, 14, or 30 days. It spots your sleep drifting or social contact dropping before you&apos;re consciously aware.
          </p>
          <div className="demo-card-soft" style={{ padding: '10px 12px' }}>
            <div style={{ fontSize: 11, fontWeight: 500, color: 'var(--teal)' }}>✓ Runs on your device · Works offline · Data never leaves your phone</div>
          </div>
        </div>

        {/* Causal Analysis */}
        <div className="demo-card fade-up-3" style={{ marginBottom: 14, borderLeft: '3px solid var(--teal)', borderRadius: '0 var(--r) var(--r) 0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: 'var(--teal-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="2"><circle cx="6" cy="6" r="3"/><circle cx="18" cy="18" r="3"/><path d="M8.6 8.6L15.4 15.4"/></svg>
            </div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-dark)' }}>Causal Analysis AI</div>
              <div style={{ fontSize: 11, color: 'var(--teal)' }}>Powers &ldquo;Root Causes&rdquo;</div>
            </div>
          </div>
          <p style={{ fontSize: 12, color: 'var(--text-mid)', lineHeight: 1.75, marginBottom: 10 }}>
            Most apps tell you what happened. NeuroD tells you <em>why</em>. It analyses temporal sequences — what changes first, what follows, with what delay — to find genuine causes, not just correlations.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4, marginBottom: 10 }}>
            {[
              { dot: 'var(--border)', text: 'Days 1–14: Building baseline' },
              { dot: 'var(--amber)', text: 'Days 14–30: Correlations found' },
              { dot: 'var(--purple-mid)', text: 'Days 30–60: Early causal links' },
              { dot: 'var(--teal)', text: 'Days 60+: Confident personal causal model' },
            ].map(item => (
              <div key={item.text} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: item.dot }} />
                <span style={{ fontSize: 12, color: 'var(--text-soft)' }}>{item.text}</span>
              </div>
            ))}
          </div>
          <div className="demo-card-soft" style={{ padding: '10px 12px' }}>
            <div style={{ fontSize: 11, fontWeight: 500, color: 'var(--teal)' }}>✓ Progressive · Honest · No fake insights to fill a screen</div>
          </div>
        </div>

        {/* Generative AI */}
        <div className="demo-card fade-up-4" style={{ marginBottom: 14, borderLeft: '3px solid var(--amber)', borderRadius: '0 var(--r) var(--r) 0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: 'var(--amber-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--amber)" strokeWidth="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
            </div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-dark)' }}>Generative AI</div>
              <div style={{ fontSize: 11, color: 'var(--amber)' }}>Powers &ldquo;Your Plan&rdquo; &amp; Chat</div>
            </div>
          </div>
          <p style={{ fontSize: 12, color: 'var(--text-mid)', lineHeight: 1.75, marginBottom: 10 }}>
            Translates signals and causes into a plan you can act on — in your language, at your energy level, for your brain type. Adapts to your neuro profile, strengths, and reading preference.
          </p>
          <div className="demo-card-soft" style={{ padding: '10px 12px' }}>
            <div style={{ fontSize: 11, fontWeight: 500, color: 'var(--teal)' }}>✓ Every output labelled AI-generated · Not a therapist</div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Powered by Claude (Anthropic). Data never used for AI training.</div>
          </div>
        </div>

        <div className="demo-card-soft fade-up-5" style={{ textAlign: 'center', padding: 20 }}>
          <div style={{ fontSize: 20, marginBottom: 8 }}>✦</div>
          <p style={{ fontSize: 13, color: 'var(--text-dark)', fontWeight: 500, marginBottom: 4 }}>Together, these three do something none can do alone.</p>
          <p style={{ fontSize: 12, color: 'var(--text-mid)', lineHeight: 1.65 }}>Pattern recognition spots the signal. Causal analysis finds the lever. Generative AI puts it in your hands.</p>
        </div>
      </div>
    </div>
  )
}
