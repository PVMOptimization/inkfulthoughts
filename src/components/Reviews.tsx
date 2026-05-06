const reviews = [
  {
    quote: "I walked in with a vague idea and walked out with the most personal piece of art I've ever owned. The conversation before the needle even touched my skin was worth the drive alone.",
    author: 'Jordan M.',
    detail: 'Botanical sleeve · Fort Worth',
    rating: 5,
  },
  {
    quote: "As a trans person, finding a shop where I felt completely safe and seen — not just tolerated — meant everything. The work is exceptional. The energy is better.",
    author: 'Riley T.',
    detail: 'Fine line portrait · Dallas',
    rating: 5,
  },
  {
    quote: "Three tattoos in, and every single one has been a collaboration. My vision, their craft. Nobody else I trust with my skin.",
    author: 'Marcus D.',
    detail: 'Neo-traditional · Fort Worth',
    rating: 5,
  },
]

export default function Reviews() {
  return (
    <section id="reviews" style={{
      padding: 'clamp(4rem, 8vw, 8rem) clamp(1.5rem, 5vw, 4rem)',
      background: 'var(--surface)',
      borderTop: '1px solid var(--faint)',
      borderBottom: '1px solid var(--faint)',
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '4rem',
        flexWrap: 'wrap',
        gap: '1rem',
      }}>
        <div>
          <p style={{
            fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.15em',
            textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '0.75rem',
          }}>What People Say</p>
          <h2 style={{
            fontFamily: 'var(--font-display)', fontStyle: 'italic',
            fontWeight: 300, fontSize: 'clamp(2rem, 4vw, 3.5rem)',
            lineHeight: 1.1, color: 'var(--cream)',
          }}>
            4.9 out of 5.<br/>
            Forty times over.
          </h2>
        </div>
        <a
          href="https://maps.google.com/search/Inkful+Thoughts+Tattoos"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            color: 'var(--gold)',
            border: '1px solid rgba(200,144,42,0.3)',
            padding: '0.7rem 1.2rem',
            borderRadius: '2px',
            fontSize: '0.72rem',
            fontWeight: 600,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            transition: 'background 0.2s, border-color 0.2s',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(200,144,42,0.08)'; e.currentTarget.style.borderColor = 'var(--gold)' }}
          onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'rgba(200,144,42,0.3)' }}
        >
          All Reviews on Google
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/>
            <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
          </svg>
        </a>
      </div>

      <div style={{
        display: 'grid',
        gap: '0',
        borderTop: '1px solid var(--faint)',
      }}>
        {reviews.map((r, i) => (
          <div key={i} style={{
            display: 'grid',
            gridTemplateColumns: 'auto 1fr',
            gap: '2rem',
            padding: '2.5rem 0',
            borderBottom: '1px solid var(--faint)',
            alignItems: 'start',
          }}>
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.3rem',
              paddingTop: '0.5rem',
              minWidth: '140px',
            }}>
              <div style={{ display: 'flex', gap: '2px' }}>
                {Array.from({ length: r.rating }).map((_, j) => (
                  <svg key={j} width="12" height="12" viewBox="0 0 24 24" fill="var(--gold)" stroke="none">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                  </svg>
                ))}
              </div>
              <p style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--cream)' }}>{r.author}</p>
              <p style={{ fontSize: '0.68rem', color: 'var(--muted)', letterSpacing: '0.04em' }}>{r.detail}</p>
            </div>
            <blockquote style={{
              fontFamily: 'var(--font-display)',
              fontStyle: 'italic',
              fontWeight: 300,
              fontSize: 'clamp(1.2rem, 2.5vw, 1.8rem)',
              lineHeight: 1.4,
              color: 'var(--cream)',
              borderLeft: 'none',
            }}>
              "{r.quote}"
            </blockquote>
          </div>
        ))}
      </div>
    </section>
  )
}
