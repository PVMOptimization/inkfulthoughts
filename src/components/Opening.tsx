import { useEffect, useRef } from 'react'

export default function Opening() {
  const headRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    const el = headRef.current
    if (!el) return
    el.style.opacity = '0'
    el.style.transform = 'translateY(40px)'
    setTimeout(() => {
      el.style.transition = 'opacity 1.2s ease, transform 1.2s ease'
      el.style.opacity = '1'
      el.style.transform = 'translateY(0)'
    }, 200)
  }, [])

  return (
    <section id="top" style={{
      minHeight: '100svh',
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gridTemplateRows: '1fr auto',
      padding: '0',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', inset: 0,
        background: `radial-gradient(ellipse 60% 50% at 70% 50%, rgba(200,144,42,0.07) 0%, transparent 70%)`,
        pointerEvents: 'none',
      }} />

      <div style={{
        gridColumn: '1 / 3',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        padding: 'clamp(1.5rem, 5vw, 4rem)',
        paddingTop: '120px',
        paddingBottom: '4rem',
        position: 'relative',
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'flex-start',
          gap: 'clamp(1rem, 3vw, 4rem)',
          flexWrap: 'wrap',
        }}>
          <h1 ref={headRef} style={{
            fontFamily: 'var(--font-display)',
            fontStyle: 'italic',
            fontWeight: 300,
            fontSize: 'clamp(4.5rem, 13vw, 14rem)',
            lineHeight: 0.88,
            color: 'var(--cream)',
            letterSpacing: '-0.02em',
            flex: '0 0 auto',
            maxWidth: '65vw',
          }}>
            Stories<br/>Written<br/>in Skin
          </h1>

          <div style={{
            flex: '1 1 260px',
            paddingTop: '0.5rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            gap: '1.5rem',
            alignSelf: 'flex-end',
            paddingBottom: '1rem',
          }}>
            <div style={{
              width: '40px', height: '1px',
              background: 'var(--gold)',
            }} />
            <p style={{
              fontSize: 'clamp(0.9rem, 1.5vw, 1.05rem)',
              lineHeight: 1.7,
              color: 'var(--muted)',
              fontWeight: 400,
              maxWidth: '320px',
            }}>
              Custom tattoo art in Fort Worth, TX. Every piece is designed around <em style={{ color: 'var(--cream)', fontStyle: 'italic' }}>your</em> vision — not a flash sheet.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <span style={{
                fontSize: '0.65rem', fontWeight: 600,
                letterSpacing: '0.12em', textTransform: 'uppercase',
                color: 'var(--gold)',
                border: '1px solid rgba(200,144,42,0.3)',
                padding: '0.35rem 0.8rem',
                borderRadius: '1px',
              }}>Black-owned</span>
              <span style={{
                fontSize: '0.65rem', fontWeight: 600,
                letterSpacing: '0.12em', textTransform: 'uppercase',
                color: 'var(--gold)',
                border: '1px solid rgba(200,144,42,0.3)',
                padding: '0.35rem 0.8rem',
                borderRadius: '1px',
              }}>LGBTQ+ Friendly</span>
              <span style={{
                fontSize: '0.65rem', fontWeight: 600,
                letterSpacing: '0.12em', textTransform: 'uppercase',
                color: 'var(--gold)',
                border: '1px solid rgba(200,144,42,0.3)',
                padding: '0.35rem 0.8rem',
                borderRadius: '1px',
              }}>4.9 ★ on Google</span>
            </div>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <a href="#book" style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.6rem',
                background: 'var(--gold)',
                color: 'var(--bg)',
                padding: '0.85rem 1.8rem',
                borderRadius: '2px',
                fontSize: '0.78rem',
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                transition: 'background 0.2s, transform 0.2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = 'var(--gold-lt)'; e.currentTarget.style.transform = 'translateY(-1px)' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'var(--gold)'; e.currentTarget.style.transform = 'translateY(0)' }}
              >
                Book Appointment
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </a>
              <a href="#work" style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.6rem',
                color: 'var(--muted)',
                padding: '0.85rem 0',
                fontSize: '0.78rem',
                fontWeight: 600,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                transition: 'color 0.2s',
                borderBottom: '1px solid rgba(107,85,53,0.4)',
              }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--cream)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--muted)')}
              >
                View Work ↓
              </a>
            </div>
          </div>
        </div>
      </div>

      <div style={{
        gridColumn: '1 / 3',
        padding: 'clamp(1.5rem, 5vw, 4rem)',
        paddingTop: 0,
        display: 'flex',
        alignItems: 'center',
        gap: '3rem',
        borderTop: '1px solid var(--faint)',
      }}>
        {[
          { num: '40+', label: 'Five-star reviews' },
          { num: '∞', label: 'Custom designs' },
          { num: '100%', label: 'Your vision' },
        ].map(stat => (
          <div key={stat.num}>
            <div style={{
              fontFamily: 'var(--font-display)',
              fontStyle: 'italic',
              fontSize: 'clamp(1.8rem, 4vw, 3rem)',
              fontWeight: 300,
              color: 'var(--gold)',
              lineHeight: 1,
            }}>{stat.num}</div>
            <div style={{
              fontSize: '0.7rem',
              fontWeight: 500,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: 'var(--muted)',
              marginTop: '0.4rem',
            }}>{stat.label}</div>
          </div>
        ))}
      </div>

      <style>{`
        @media (max-width: 640px) {
          #top h1 { max-width: 95vw !important; font-size: clamp(3.5rem, 15vw, 6rem) !important; }
        }
      `}</style>
    </section>
  )
}
