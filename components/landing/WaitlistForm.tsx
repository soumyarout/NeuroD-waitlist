'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'

const neuroOptions = [
  'ADHD', 'Autistic', 'AuDHD', 'Dyslexia', 'Dyspraxia',
  'Tourette\'s', 'Sensory SPD', 'Not sure yet', 'Just exploring',
  'Supporting someone', 'Professional/clinician',
]

const siteUrl = 'https://neurod.app'

const twitterText = encodeURIComponent(
  `I just joined the waitlist for @NeuroD_app — an AI-powered mental health companion that actually understands neurodiverse brains.\n\nIt spots patterns before you notice them, finds the real causes behind hard days, and builds a plan that fits your brain.\n\nJoin the waitlist: ${siteUrl}?utm_source=twitter\n\n#Neurodiversity #MentalHealth #AI`
)

const linkedinText = encodeURIComponent(
  `Mental illness affects 1 in 8 people globally. For neurodiverse individuals, the gap between need and care is even wider.\n\nI just joined the waitlist for NeuroD — a new kind of mental health app that uses three types of AI (pattern recognition, causal analysis, and generative AI) to understand your mind, find the real causes behind hard days, and build a care plan that fits your brain.\n\nNo streaks. No shame. No generic advice. Strengths first.\n\nJoin the waitlist: ${siteUrl}?utm_source=linkedin`
)

export default function WaitlistForm() {
  const searchParams = useSearchParams()
  const source = searchParams.get('utm_source') || 'website'

  const [email, setEmail] = useState('')
  const [neuroType, setNeuroType] = useState<string[]>([])
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')
  const [count, setCount] = useState<number | null>(null)
  const [copied, setCopied] = useState(false)

  const toggleNeuro = (opt: string) => {
    setNeuroType(prev =>
      prev.includes(opt) ? prev.filter(n => n !== opt) : [...prev, opt]
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    setStatus('loading')
    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          source,
          neuroType: neuroType.join(', ') || null,
        }),
      })
      const data = await res.json()
      if (data.success) {
        setStatus('success')
        setMessage(data.message)
        if (data.count) setCount(data.count)
      } else {
        setStatus('error')
        setMessage(data.error || 'Something went wrong.')
      }
    } catch {
      setStatus('error')
      setMessage('Something went wrong. Please try again.')
    }
  }

  const copyLink = async () => {
    await navigator.clipboard.writeText(`${siteUrl}?utm_source=share`)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section
      id="waitlist"
      style={{ background: 'white', padding: 'clamp(64px, 8vw, 96px) 24px' }}
    >
      <div style={{ maxWidth: 600, margin: '0 auto' }}>
        <div className="text-center" style={{ marginBottom: 36 }}>
          {count && count > 10 && (
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                background: 'var(--purple-light)',
                color: 'var(--purple)',
                padding: '6px 14px',
                borderRadius: 99,
                fontSize: 13,
                fontWeight: 500,
                marginBottom: 20,
              }}
            >
              🎉 {count} people have joined so far
            </div>
          )}

          <h2
            style={{
              fontFamily: 'var(--font-fraunces), serif',
              fontSize: 'clamp(24px, 4vw, 36px)',
              fontWeight: 400,
              color: 'var(--text-dark)',
              marginBottom: 10,
            }}
          >
            Be the first to try NeuroD
          </h2>
          <p style={{ fontSize: 16, color: 'var(--text-mid)', lineHeight: 1.6 }}>
            Join the waitlist. We&apos;ll let you know when it&apos;s ready.
            <br />
            No spam — just one email when we launch.
          </p>
        </div>

        {status === 'success' ? (
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>✓</div>
            <h3
              style={{
                fontFamily: 'var(--font-fraunces), serif',
                fontSize: 24,
                fontWeight: 400,
                color: 'var(--teal)',
                marginBottom: 8,
              }}
            >
              You&apos;re on the list.
            </h3>
            <p style={{ fontSize: 15, color: 'var(--text-mid)', marginBottom: 28, lineHeight: 1.6 }}>
              We&apos;ll email you when NeuroD launches. Thank you for caring
              about better mental health support.
            </p>

            <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
              <a
                href={`https://twitter.com/intent/tweet?text=${twitterText}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  padding: '10px 18px',
                  borderRadius: 'var(--r-sm)',
                  background: '#000',
                  color: 'white',
                  fontSize: 13,
                  fontWeight: 500,
                  textDecoration: 'none',
                  fontFamily: 'var(--font-dm-sans), sans-serif',
                }}
              >
                Share on X
              </a>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`${siteUrl}?utm_source=linkedin`)}&summary=${linkedinText}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  padding: '10px 18px',
                  borderRadius: 'var(--r-sm)',
                  background: '#0A66C2',
                  color: 'white',
                  fontSize: 13,
                  fontWeight: 500,
                  textDecoration: 'none',
                  fontFamily: 'var(--font-dm-sans), sans-serif',
                }}
              >
                Share on LinkedIn
              </a>
              <button
                onClick={copyLink}
                style={{
                  padding: '10px 18px',
                  borderRadius: 'var(--r-sm)',
                  background: 'var(--border-soft)',
                  color: 'var(--text-dark)',
                  fontSize: 13,
                  fontWeight: 500,
                  border: '1px solid var(--border)',
                  cursor: 'pointer',
                  fontFamily: 'var(--font-dm-sans), sans-serif',
                }}
              >
                {copied ? '✓ Copied' : 'Copy link'}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            {/* Email row */}
            <div
              style={{
                display: 'flex',
                gap: 10,
                marginBottom: 20,
                flexWrap: 'wrap',
              }}
            >
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                style={{
                  flex: 1,
                  minWidth: 200,
                  padding: '14px 16px',
                  borderRadius: 'var(--r)',
                  border: '1.5px solid var(--border)',
                  fontSize: 15,
                  fontFamily: 'var(--font-dm-sans), sans-serif',
                  color: 'var(--text-dark)',
                  background: 'white',
                  outline: 'none',
                }}
                onFocus={e => ((e.target as HTMLInputElement).style.borderColor = 'var(--purple-mid)')}
                onBlur={e => ((e.target as HTMLInputElement).style.borderColor = 'var(--border)')}
              />
              <button
                type="submit"
                disabled={status === 'loading'}
                style={{
                  padding: '14px 24px',
                  borderRadius: 'var(--r)',
                  background: status === 'loading' ? 'var(--purple-mid)' : 'var(--purple)',
                  color: 'white',
                  border: 'none',
                  fontSize: 15,
                  fontWeight: 500,
                  cursor: status === 'loading' ? 'default' : 'pointer',
                  fontFamily: 'var(--font-dm-sans), sans-serif',
                  whiteSpace: 'nowrap',
                  transition: 'background 0.2s',
                }}
              >
                {status === 'loading' ? 'Joining…' : 'Join the waitlist →'}
              </button>
            </div>

            {status === 'error' && (
              <div
                style={{
                  padding: '10px 14px',
                  borderRadius: 'var(--r-sm)',
                  background: '#FEE2E2',
                  color: '#DC2626',
                  fontSize: 13,
                  marginBottom: 16,
                }}
              >
                {message}
              </div>
            )}

            {/* Optional neuro type */}
            <div style={{ marginBottom: 8 }}>
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 500,
                  color: 'var(--text-soft)',
                  marginBottom: 10,
                  letterSpacing: '0.04em',
                  textTransform: 'uppercase',
                }}
              >
                I identify as: <span style={{ fontWeight: 400, color: 'var(--text-muted)' }}>(optional)</span>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {neuroOptions.map(opt => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => toggleNeuro(opt)}
                    style={{
                      padding: '5px 12px',
                      borderRadius: 99,
                      fontSize: 12,
                      fontWeight: 500,
                      cursor: 'pointer',
                      border: '1.5px solid',
                      borderColor: neuroType.includes(opt) ? 'var(--purple)' : 'var(--border)',
                      background: neuroType.includes(opt) ? 'var(--purple-light)' : 'white',
                      color: neuroType.includes(opt) ? 'var(--purple)' : 'var(--text-mid)',
                      transition: 'all 0.18s',
                      fontFamily: 'var(--font-dm-sans), sans-serif',
                    }}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          </form>
        )}
      </div>
    </section>
  )
}
