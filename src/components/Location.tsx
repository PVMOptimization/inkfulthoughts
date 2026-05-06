export default function Location() {
  const hours = [
    { day: 'Monday', time: 'By Appointment' },
    { day: 'Tuesday', time: 'By Appointment' },
    { day: 'Wednesday', time: 'By Appointment' },
    { day: 'Thursday', time: 'By Appointment' },
    { day: 'Friday', time: 'By Appointment' },
    { day: 'Saturday', time: 'By Appointment' },
    { day: 'Sunday', time: 'Closed' },
  ]

  return (
    <section id="find-us" style={{
      padding: 'clamp(4rem, 8vw, 8rem) clamp(1.5rem, 5vw, 4rem)',
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
      gap: 'clamp(3rem, 6vw, 6rem)',
    }}>
      <div>
        <p style={{
          fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.15em',
          textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '0.75rem',
        }}>Find Us</p>
        <h2 style={{
          fontFamily: 'var(--font-display)', fontStyle: 'italic',
          fontWeight: 300, fontSize: 'clamp(2rem, 4vw, 3.5rem)',
          lineHeight: 1.1, color: 'var(--cream)', marginBottom: '2rem',
        }}>
          Fort Worth,<br/>Texas
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div>
            <p style={{ fontSize: '0.65rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '0.4rem' }}>Address</p>
            <a
              href="https://maps.google.com/?q=6351+Oakmont+Blvd+Suite+137+Fort+Worth+TX+76132"
              target="_blank" rel="noopener noreferrer"
              style={{
                fontSize: '1rem', color: 'var(--cream)', lineHeight: 1.6,
                transition: 'color 0.2s',
              }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--gold)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--cream)')}
            >
              6351 Oakmont Blvd, Suite 137<br/>
              Fort Worth, TX 76132
            </a>
          </div>

          <div>
            <p style={{ fontSize: '0.65rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '0.4rem' }}>Phone</p>
            <a href="tel:5128152522" style={{
              fontSize: '1.1rem', fontWeight: 600, color: 'var(--cream)',
              transition: 'color 0.2s',
            }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--gold)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--cream)')}
            >
              (512) 815-2522
            </a>
          </div>

          <div>
            <p style={{ fontSize: '0.65rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '0.4rem' }}>Website</p>
            <a href="https://inkfulthoughts.jimdo.com" target="_blank" rel="noopener noreferrer"
              style={{ fontSize: '0.9rem', color: 'var(--muted)', transition: 'color 0.2s' }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--cream)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--muted)')}
            >
              inkfulthoughts.jimdo.com ↗
            </a>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', paddingTop: '0.5rem' }}>
            <a href="tel:5128152522" style={{
              display: 'flex', alignItems: 'center', gap: '0.5rem',
              background: 'var(--gold)', color: 'var(--bg)',
              padding: '0.75rem 1.4rem', borderRadius: '2px',
              fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase',
              transition: 'background 0.2s',
            }}
            onMouseEnter={e => (e.currentTarget.style.background = 'var(--gold-lt)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'var(--gold)')}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
              </svg>
              Call Now
            </a>
            <a href="#book" style={{
              display: 'flex', alignItems: 'center', gap: '0.5rem',
              border: '1px solid var(--faint)', color: 'var(--muted)',
              padding: '0.75rem 1.4rem', borderRadius: '2px',
              fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase',
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--muted)'; e.currentTarget.style.color = 'var(--cream)' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--faint)'; e.currentTarget.style.color = 'var(--muted)' }}
            >
              Book Online
            </a>
          </div>
        </div>
      </div>

      <div>
        <p style={{
          fontSize: '0.65rem', fontWeight: 600, letterSpacing: '0.12em',
          textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '1.2rem',
        }}>Hours</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
          {hours.map(h => (
            <div key={h.day} style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
              padding: '0.75rem 0',
              borderBottom: '1px solid var(--faint)',
            }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>{h.day}</span>
              <span style={{
                fontSize: '0.85rem',
                color: h.time === 'Closed' ? 'var(--wine)' : 'var(--cream)',
                fontWeight: h.time === 'Closed' ? 400 : 500,
              }}>{h.time}</span>
            </div>
          ))}
        </div>

        <div style={{
          marginTop: '2rem',
          padding: '1.2rem 1.5rem',
          background: 'var(--card)',
          border: '1px solid var(--faint)',
          borderRadius: '2px',
        }}>
          <p style={{
            fontFamily: 'var(--font-display)', fontStyle: 'italic',
            fontSize: '1.1rem', color: 'var(--cream)', lineHeight: 1.5,
            marginBottom: '0.5rem',
          }}>
            "Every tattoo tells a story, and at Inkful Thoughts Tattoos, I ensure yours is unforgettable."
          </p>
          <p style={{ fontSize: '0.7rem', color: 'var(--muted)', letterSpacing: '0.06em' }}>— The Artist</p>
        </div>
      </div>
    </section>
  )
}
