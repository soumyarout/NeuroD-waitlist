'use client'

import { Sparkline, SignalChip, TabBar } from './shared'

interface Props { onNavigate: (s: number) => void }

export default function DemoInsights({ onNavigate }: Props) {
  return (
    <div className="demo-screen">
      <div className="demo-nav">
        <button
          onClick={() => onNavigate(5)}
          style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--border-soft)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, color: 'var(--text-mid)' }}
        >←</button>
        <div style={{ fontFamily: 'var(--font-fraunces), serif', fontSize: 16, color: 'var(--text-dark)' }}>Insights</div>
      </div>

      <div className="demo-scroll">
        {/* Early Signals */}
        <div style={{ marginBottom: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
            <div style={{ width: 28, height: 28, borderRadius: 8, background: 'var(--purple-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--purple)" strokeWidth="2"><path d="M2 12h4l3-9 4 18 3-9h6"/></svg>
            </div>
            <h3 style={{ fontFamily: 'var(--font-fraunces), serif', fontSize: 17, fontWeight: 400, color: 'var(--text-dark)' }}>What we&apos;re noticing</h3>
          </div>

          <div className="demo-card fade-up" style={{ marginBottom: 10 }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 10 }}>
              <span style={{ fontSize: 18 }}>😴</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-dark)', marginBottom: 2 }}>Your sleep dropped about 1.5 hours below your usual</div>
                <SignalChip type="watch" label="Watch · 5 nights running" />
              </div>
            </div>
            <Sparkline
              heights={[85, 80, 60, 50, 45, 50, 55]}
              colors={['var(--teal)', 'var(--teal)', 'var(--amber)', 'var(--amber)', 'var(--orange)', 'var(--amber)', 'var(--amber)']}
            />
          </div>

          <div className="demo-card fade-up-2" style={{ marginBottom: 10 }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
              <span style={{ fontSize: 18 }}>💙</span>
              <div>
                <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-dark)', marginBottom: 2 }}>4 days without social contact</div>
                <SignalChip type="watch" label="Watch" />
              </div>
            </div>
          </div>

          <div className="demo-card fade-up-3" style={{ marginBottom: 10 }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
              <span style={{ fontSize: 18 }}>📉</span>
              <div>
                <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-dark)', marginBottom: 2 }}>Mood has been gradually dipping this week</div>
                <SignalChip type="watch" label="Watch · 7-day trend" />
              </div>
            </div>
          </div>

          <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 6 }}>Based on your last 7 days of check-ins.</div>
        </div>

        {/* Root Causes */}
        <div style={{ marginBottom: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
            <div style={{ width: 28, height: 28, borderRadius: 8, background: 'var(--teal-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="2"><circle cx="6" cy="6" r="3"/><circle cx="18" cy="18" r="3"/><path d="M8.6 8.6L15.4 15.4"/></svg>
            </div>
            <h3 style={{ fontFamily: 'var(--font-fraunces), serif', fontSize: 17, fontWeight: 400, color: 'var(--text-dark)' }}>What&apos;s behind it</h3>
            <span style={{ fontSize: 10, color: 'var(--teal)', background: 'var(--teal-light)', padding: '2px 8px', borderRadius: 4, marginLeft: 'auto' }}>Early pattern</span>
          </div>

          <div className="demo-card fade-up-4">
            <div style={{ fontSize: 12, color: 'var(--teal)', fontWeight: 500, marginBottom: 12 }}>The chain your data suggests:</div>

            {/* Causal chain */}
            {[
              { node: '🔊', nodeBg: 'var(--amber-light)', label: 'Sensory load has been high (noisy environments)', lag: '~2 days later' },
              { node: '😴', nodeBg: '#FEF3C7', label: 'Sleep quality drops (duration may stay similar)', lag: 'next day' },
              { node: '💙', nodeBg: '#FCE7F3', label: 'Social energy drains — harder to initiate contact', lag: '~2 days later' },
              { node: '📉', nodeBg: 'var(--purple-light)', label: 'Mood dips — but this is the outcome, not the cause', lag: null, highlight: true },
            ].map((step, i) => (
              <div key={i}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 0' }}>
                  <div style={{ width: 32, height: 32, borderRadius: 8, background: step.nodeBg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, flexShrink: 0 }}>
                    {step.node}
                  </div>
                  <div style={{ fontSize: 12, color: step.highlight ? 'var(--purple)' : 'var(--text-mid)', fontWeight: step.highlight ? 500 : 400, flex: 1 }}>
                    {step.label}
                  </div>
                </div>
                {step.lag && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '2px 0 2px 10px' }}>
                    <span style={{ fontSize: 16, color: 'var(--text-muted)', lineHeight: 1 }}>↓</span>
                    <span style={{ fontSize: 10, color: 'var(--teal)', fontWeight: 500, background: 'var(--teal-light)', padding: '2px 6px', borderRadius: 4 }}>{step.lag}</span>
                  </div>
                )}
              </div>
            ))}

            <div style={{ background: 'var(--border-soft)', borderRadius: '0 8px 8px 0', padding: '12px', borderLeft: '3px solid var(--teal)', marginTop: 14 }}>
              <div style={{ fontSize: 11, color: 'var(--teal)', fontWeight: 500, marginBottom: 3 }}>The insight</div>
              <p style={{ fontSize: 12, color: 'var(--text-mid)', lineHeight: 1.65 }}>
                The sleep isn&apos;t the root cause — the sensory overload is. Your plan now targets that first, rather than just telling you to &ldquo;sleep more.&rdquo;
              </p>
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 10 }}>Early pattern · grows more accurate with more check-ins</div>
          </div>
        </div>

        {/* What this means */}
        <div style={{ marginBottom: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
            <div style={{ width: 28, height: 28, borderRadius: 8, background: 'var(--amber-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13 }}>✦</div>
            <h3 style={{ fontFamily: 'var(--font-fraunces), serif', fontSize: 17, fontWeight: 400, color: 'var(--text-dark)' }}>What this means for you</h3>
          </div>
          <div
            style={{
              background: 'white',
              border: '1px solid var(--border)',
              borderRadius: '16px 16px 16px 4px',
              padding: '12px 14px',
              fontSize: 13,
              lineHeight: 1.65,
              color: 'var(--text-mid)',
              marginBottom: 12,
            }}
          >
            The data points to <strong>sensory load as your entry point</strong> — not because your mood is &ldquo;bad&rdquo; but because your brain processes sensory input more intensely than most. That&apos;s not a flaw, it&apos;s how AuDHD brains work.
            <br /><br />
            Your plan has been updated with one small change to try this week. It targets the top of the chain, not the bottom.
          </div>
          <button className="demo-btn-primary" onClick={() => onNavigate(9)}>See your updated plan →</button>
        </div>

        <div style={{ borderTop: '1px solid var(--border-soft)', paddingTop: 12, marginTop: 16 }}>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 4 }}>AI-generated insight · Not clinical advice</div>
          <div style={{ fontSize: 12, color: 'var(--teal)' }}>Talk to your GP about patterns you notice. Need support now? <strong>Samaritans 116 123</strong></div>
        </div>
      </div>

      <TabBar active="insights" onNavigate={onNavigate} />
    </div>
  )
}
