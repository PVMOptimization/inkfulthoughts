import { useState, useEffect } from 'react'

export default function FloatingCTA() {
  const [visible, setVisible] = useState(false)
  const [pulse, setPulse] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400)
    window.addEventListener('scroll', onScroll)
    const interval = setInterval(() => {
      setPulse(true)
      setTimeout(() => setPulse(false), 600)
    }, 5000)
    return () => { window.removeEventListener('scroll', onScroll); clearInterval(interval) }
  }, [])

  return (
    <a
      href="tel:5128152522"
      style={{
        position: 'fixed',
        bottom: '2rem', right: '2rem',
        zIndex: 200,
        display: 'flex', alignItems: 'center', gap: '0.6rem',
        background: 'var(--gold)',
        color: 'var(--bg)',
        padding: '0.85rem 1.4rem',
        borderRadius: '2px',
        fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.08em',
        textTransform: 'uppercase',
        boxShadow: '0 8px 32px rgba(200,144,42,0.25)',
        transform: visible ? 'translateY(0) scale(1)' : 'translateY(100px) scale(0.9)',
        opacity: visible ? 1 : 0,
        transition: 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.3s ease, background 0.2s',
        pointerEvents: visible ? 'auto' : 'none',
      }}
      onMouseEnter={e => (e.currentTarget.style.background = 'var(--gold-lt)')}
      onMouseLeave={e => (e.currentTarget.style.background = 'var(--gold)')}
    >
      <svg
        width="16" height="16" viewBox="0 0 24 24"
        fill="none" stroke="currentColor" strokeWidth="2.5"
        style={{
          transform: pulse ? 'rotate(-15deg) scale(1.15)' : 'rotate(0deg) scale(1)',
          transition: 'transform 0.3s ease',
        }}
      >
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
      </svg>
      Call Now
    </a>
  )
}
