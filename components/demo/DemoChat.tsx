'use client'

import { useState, useRef, useEffect } from 'react'
import { TabBar } from './shared'

interface Props { onNavigate: (s: number) => void }

interface Message {
  role: 'ai' | 'user'
  text: string
  html?: boolean
}

const chatResponses: Record<string, string> = {
  'Why is sleep harder for AuDHD brains?': `AuDHD brains have a few specific reasons sleep is harder:\n\n<strong>Sensory hypersensitivity</strong> — sounds, light, temperature, textures that others filter out stay distracting for you.\n\n<strong>Delayed circadian rhythm</strong> — many ADHD brains naturally run 1–2 hours later than average.\n\n<strong>Hyperarousal</strong> — the brain struggles to switch off the day's thoughts.\n\nFor your profile specifically, the sensory wind-down in your plan targets the first one — which your check-in data suggests is the biggest factor right now.`,
  'Help me talk to my GP about this': `Here's what tends to work:\n\n<strong>Bring numbers, not feelings.</strong> "My sleep has averaged under 6 hours for 5 nights" lands differently to "I haven't been sleeping well."\n\n<strong>Lead with impact.</strong> "It's affecting my ability to work and my social life" gets more attention.\n\n<strong>Name your neurodivergence early.</strong> "As someone with ADHD and Autism, sleep dysregulation affects me differently…" signals you understand your own profile.\n\nWould you like me to draft a brief note you could show your GP?`,
  'I feel overwhelmed right now': `I hear you. Your nervous system is at capacity right now — that's not failure, that's information.\n\nTry this:\n\n<strong>Box breathing — 4 counts each:</strong>\nIn... 2... 3... 4\nHold... 2... 3... 4\nOut... 2... 3... 4\nHold... 2... 3... 4\n\nThis activates your parasympathetic system — it works regardless of brain type.\n\nIf you're in distress, please reach out:\n<strong>Samaritans: 116 123</strong> (free, 24/7)\n\nWhen you're ready, tell me what's piling up and we can look at it together.`,
  'Explain my plan simply': `Your plan has 3 things. Here they are, as simple as possible:\n\n<strong>1. Dim lights before bed.</strong> Your brain is extra sensitive to light. Dimming it an hour before bed helps it wind down. Try it once this week.\n\n<strong>2. Text one person.</strong> Send a message — a meme counts. Your data shows even tiny social contact helps your mood within 2 days.\n\n<strong>3. Block 2 hours for deep work.</strong> Your hyperfocus is a superpower that hasn't been used recently. One session can shift your energy for the next day.\n\nThat's it. One of these, once. Not all three every day.`,
}

const fallback = `I'm here to help. Based on your profile and recent check-ins, I can explain your patterns, help you talk to your GP, or just think out loud with you. What's on your mind?`

const chips = [
  'Why is sleep harder for AuDHD brains?',
  'Help me talk to my GP about this',
  'I feel overwhelmed right now',
  'Explain my plan simply',
]

function renderHtml(text: string) {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br />')
}

export default function DemoChat({ onNavigate }: Props) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'ai',
      text: "Hi Alex. I know your profile, your recent check-ins, and what's been showing up in your patterns. Ask me anything — explain your plan, talk through what's hard, or think out loud.",
    },
  ])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [chipsVisible, setChipsVisible] = useState(true)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, typing])

  const sendMessage = (text: string) => {
    if (!text.trim()) return
    setChipsVisible(false)
    setMessages(prev => [...prev, { role: 'user', text }])
    setInput('')
    setTyping(true)

    setTimeout(() => {
      setTyping(false)
      const response = chatResponses[text] || fallback
      setMessages(prev => [...prev, { role: 'ai', text: response, html: true }])
    }, 1400)
  }

  return (
    <div className="demo-screen" style={{ display: 'flex', flexDirection: 'column' }}>
      {/* Nav */}
      <div className="demo-nav" style={{ flexShrink: 0 }}>
        <button
          onClick={() => onNavigate(5)}
          style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--border-soft)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, color: 'var(--text-mid)' }}
        >←</button>
        <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'var(--teal-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, marginRight: 6 }}>✦</div>
        <div>
          <div style={{ fontFamily: 'var(--font-fraunces), serif', fontSize: 14, color: 'var(--text-dark)' }}>NeuroD</div>
          <div style={{ fontSize: 10, color: 'var(--teal)' }}>Knows your profile · AuDHD adapted</div>
        </div>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflowY: 'auto', padding: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
        {messages.map((m, i) => (
          <div
            key={i}
            style={{ maxWidth: m.role === 'user' ? '80%' : '88%', alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start' }}
          >
            {m.role === 'ai' ? (
              <div
                style={{
                  background: 'white',
                  border: '1px solid var(--border)',
                  borderRadius: '16px 16px 16px 4px',
                  padding: '12px 14px',
                  fontSize: 13,
                  lineHeight: 1.65,
                  color: 'var(--text-mid)',
                }}
                dangerouslySetInnerHTML={m.html ? { __html: renderHtml(m.text) } : undefined}
              >
                {!m.html ? m.text : undefined}
              </div>
            ) : (
              <div
                style={{
                  background: 'var(--purple)',
                  borderRadius: '16px 16px 4px 16px',
                  padding: '10px 14px',
                  fontSize: 13,
                  lineHeight: 1.55,
                  color: 'white',
                }}
              >
                {m.text}
              </div>
            )}
          </div>
        ))}

        {chipsVisible && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.04em' }}>Based on your data:</div>
            {chips.map(chip => (
              <button
                key={chip}
                onClick={() => sendMessage(chip)}
                style={{
                  textAlign: 'left',
                  padding: '5px 12px',
                  borderRadius: 99,
                  fontSize: 12,
                  fontWeight: 500,
                  cursor: 'pointer',
                  border: '1.5px solid var(--border)',
                  color: 'var(--text-mid)',
                  background: 'white',
                  fontFamily: 'var(--font-dm-sans), sans-serif',
                  transition: 'all 0.18s',
                }}
              >
                {chip}
              </button>
            ))}
          </div>
        )}

        {typing && (
          <div style={{ background: 'white', border: '1px solid var(--border)', borderRadius: '16px 16px 16px 4px', padding: '12px 14px', alignSelf: 'flex-start' }}>
            <div style={{ display: 'flex', gap: 4 }}>
              <div className="typing-dot" />
              <div className="typing-dot" />
              <div className="typing-dot" />
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div
        style={{
          padding: '12px 16px',
          borderTop: '1px solid var(--border)',
          background: 'var(--cream)',
          flexShrink: 0,
          display: 'flex',
          gap: 8,
          alignItems: 'flex-end',
        }}
      >
        <textarea
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Ask anything…"
          rows={1}
          style={{
            flex: 1,
            resize: 'none',
            maxHeight: 80,
            border: '1.5px solid var(--border)',
            borderRadius: 'var(--r-sm)',
            padding: 10,
            fontFamily: 'var(--font-dm-sans), sans-serif',
            fontSize: 13,
            color: 'var(--text-dark)',
            background: 'white',
            outline: 'none',
          }}
          onKeyDown={e => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault()
              sendMessage(input)
            }
          }}
        />
        <button
          onClick={() => sendMessage(input)}
          style={{
            width: 36,
            height: 36,
            borderRadius: '50%',
            background: 'var(--purple)',
            border: 'none',
            color: 'white',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 16,
            flexShrink: 0,
          }}
        >
          ↑
        </button>
      </div>

      <TabBar active="chat" onNavigate={onNavigate} />
    </div>
  )
}
