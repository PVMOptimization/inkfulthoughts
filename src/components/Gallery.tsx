import { useState } from 'react'

interface Style {
  id: string
  title: string
  tagline: string
  story: string
  accent: string
  svg: string
}

const styles: Style[] = [
  {
    id: 'geometric',
    title: 'Geometric',
    tagline: 'Sacred structure',
    story: 'Precision-built patterns that carry meaning in every angle. Perfect for those drawn to symmetry, mathematics, and the hidden order of the universe.',
    accent: '#3b6ea8',
    svg: `<svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="100" cy="100" r="70" stroke="#3b6ea8" strokeWidth="0.8" opacity="0.5"/>
      <circle cx="100" cy="100" r="50" stroke="#3b6ea8" strokeWidth="0.8" opacity="0.5"/>
      <circle cx="100" cy="100" r="30" stroke="#3b6ea8" strokeWidth="0.8" opacity="0.5"/>
      <polygon points="100,30 163,65 163,135 100,170 37,135 37,65" stroke="#3b6ea8" strokeWidth="1" opacity="0.7" fill="none"/>
      <polygon points="100,55 145,80 145,125 100,150 55,125 55,80" stroke="#5a8fc8" strokeWidth="0.8" opacity="0.5" fill="none"/>
      <line x1="100" y1="30" x2="100" y2="170" stroke="#3b6ea8" strokeWidth="0.5" opacity="0.4"/>
      <line x1="37" y1="65" x2="163" y2="135" stroke="#3b6ea8" strokeWidth="0.5" opacity="0.4"/>
      <line x1="163" y1="65" x2="37" y2="135" stroke="#3b6ea8" strokeWidth="0.5" opacity="0.4"/>
      <circle cx="100" cy="100" r="6" fill="#3b6ea8" opacity="0.8"/>
      <circle cx="100" cy="100" r="3" fill="#7ab0e0" opacity="0.9"/>
    </svg>`
  },
  {
    id: 'botanical',
    title: 'Botanical',
    tagline: 'Organic & alive',
    story: 'Flowing flora and fauna drawn from the natural world. Each piece breathes with life — vines, petals, roots — worn like a second skin that grows with you.',
    accent: '#4a7c59',
    svg: `<svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M100 170 Q100 120 100 80" stroke="#4a7c59" strokeWidth="1.5" opacity="0.8"/>
      <path d="M100 140 Q80 120 60 115 Q80 118 100 140" stroke="#4a7c59" strokeWidth="1" opacity="0.7" fill="rgba(74,124,89,0.15)"/>
      <path d="M100 120 Q125 95 145 88 Q125 98 100 120" stroke="#4a7c59" strokeWidth="1" opacity="0.7" fill="rgba(74,124,89,0.15)"/>
      <path d="M100 100 Q78 75 68 58 Q83 72 100 100" stroke="#5a9c69" strokeWidth="1" opacity="0.6" fill="rgba(74,124,89,0.1)"/>
      <path d="M100 90 Q122 68 132 52 Q120 70 100 90" stroke="#5a9c69" strokeWidth="1" opacity="0.6" fill="rgba(74,124,89,0.1)"/>
      <circle cx="100" cy="72" r="12" stroke="#4a7c59" strokeWidth="1" opacity="0.7" fill="rgba(74,124,89,0.1)"/>
      <circle cx="86" cy="62" r="7" stroke="#5a9c69" strokeWidth="0.8" opacity="0.5" fill="rgba(90,156,105,0.1)"/>
      <circle cx="114" cy="62" r="7" stroke="#5a9c69" strokeWidth="0.8" opacity="0.5" fill="rgba(90,156,105,0.1)"/>
      <path d="M100 72 Q95 65 90 60 M100 72 Q105 65 110 60 M100 72 Q100 63 100 56" stroke="#4a7c59" strokeWidth="0.7" opacity="0.6"/>
    </svg>`
  },
  {
    id: 'traditional',
    title: 'Traditional',
    tagline: 'Bold & timeless',
    story: 'American traditional lineage — bold outlines, iconic imagery, the kind of piece that still looks crisp at eighty. Roots without apology.',
    accent: '#b83a3a',
    svg: `<svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M100 160 C80 145 55 130 50 108 C45 86 60 72 75 74 C85 75 95 85 100 92 C105 85 115 75 125 74 C140 72 155 86 150 108 C145 130 120 145 100 160Z" stroke="#b83a3a" strokeWidth="2" fill="rgba(184,58,58,0.12)"/>
      <path d="M100 80 C97 68 85 58 88 48 C91 38 100 35 100 35 C100 35 109 38 112 48 C115 58 103 68 100 80Z" stroke="#b83a3a" strokeWidth="1.5" fill="rgba(184,58,58,0.1)"/>
      <path d="M73 90 C63 88 53 78 50 68 C48 58 54 52 60 56 C66 60 68 74 73 90Z" stroke="#b83a3a" strokeWidth="1.2" fill="rgba(184,58,58,0.08)" opacity="0.8"/>
      <path d="M127 90 C137 88 147 78 150 68 C152 58 146 52 140 56 C134 60 132 74 127 90Z" stroke="#b83a3a" strokeWidth="1.2" fill="rgba(184,58,58,0.08)" opacity="0.8"/>
      <line x1="85" y1="120" x2="115" y2="120" stroke="#b83a3a" strokeWidth="1" opacity="0.5"/>
      <line x1="80" y1="128" x2="120" y2="128" stroke="#b83a3a" strokeWidth="0.8" opacity="0.4"/>
    </svg>`
  },
  {
    id: 'fineline',
    title: 'Fine Line',
    tagline: 'Delicate precision',
    story: 'Hair-thin strokes that capture what heavier lines cannot. Intimate, detailed, and quietly unforgettable — like a secret only visible up close.',
    accent: '#c8c0a8',
    svg: `<svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="100" cy="100" r="55" stroke="#c8c0a8" strokeWidth="0.5" opacity="0.6"/>
      <path d="M100 45 C114 55 128 70 130 85 C132 100 126 112 120 118 C110 128 100 130 90 126 C76 120 70 106 72 92 C74 78 84 65 100 45Z" stroke="#c8c0a8" strokeWidth="0.6" opacity="0.7" fill="none"/>
      <path d="M100 65 C108 72 116 82 116 93 C116 104 110 112 103 116 C96 120 88 116 83 108 C78 100 80 88 86 80 C90 74 95 69 100 65Z" stroke="#c8c0a8" strokeWidth="0.5" opacity="0.6" fill="none"/>
      <path d="M100 82 C104 86 107 92 105 98 C103 104 97 107 92 104 C87 101 86 95 89 90 C92 85 96 82 100 82Z" stroke="#d8d0b8" strokeWidth="0.5" opacity="0.5" fill="none"/>
      <line x1="100" y1="45" x2="100" y2="38" stroke="#c8c0a8" strokeWidth="0.5" opacity="0.5"/>
      <line x1="130" y1="85" x2="137" y2="82" stroke="#c8c0a8" strokeWidth="0.5" opacity="0.5"/>
      <line x1="72" y1="92" x2="65" y2="89" stroke="#c8c0a8" strokeWidth="0.5" opacity="0.5"/>
      <circle cx="100" cy="100" r="3" stroke="#c8c0a8" strokeWidth="0.5" fill="none" opacity="0.6"/>
    </svg>`
  },
  {
    id: 'neotrad',
    title: 'Neo-Traditional',
    tagline: 'Illustrated & rich',
    story: 'Traditional roots, illustrative soul. Rich in color and depth, with the craft of a fine art print. Portraits, animals, scenes — painted permanently.',
    accent: '#a06020',
    svg: `<svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="100" cy="90" r="42" stroke="#a06020" strokeWidth="1.5" fill="rgba(160,96,32,0.06)" opacity="0.9"/>
      <path d="M82 78 C82 68 90 60 100 60 C110 60 118 68 118 78 C118 88 110 92 100 95 C90 92 82 88 82 78Z" stroke="#c08030" strokeWidth="1.2" fill="rgba(192,128,48,0.1)"/>
      <circle cx="92" cy="76" r="5" stroke="#a06020" strokeWidth="1" fill="rgba(160,96,32,0.15)" opacity="0.8"/>
      <circle cx="108" cy="76" r="5" stroke="#a06020" strokeWidth="1" fill="rgba(160,96,32,0.15)" opacity="0.8"/>
      <path d="M93 88 Q100 93 107 88" stroke="#a06020" strokeWidth="1" opacity="0.7"/>
      <path d="M75 72 Q70 66 65 68" stroke="#a06020" strokeWidth="1" opacity="0.5"/>
      <path d="M125 72 Q130 66 135 68" stroke="#a06020" strokeWidth="1" opacity="0.5"/>
      <path d="M85 112 Q100 125 115 112" stroke="#a06020" strokeWidth="1.5" opacity="0.7" fill="rgba(160,96,32,0.1)"/>
      <path d="M70 140 Q100 155 130 140" stroke="#8a5018" strokeWidth="1" opacity="0.5"/>
    </svg>`
  },
  {
    id: 'script',
    title: 'Script & Lettering',
    tagline: 'Words that last',
    story: 'Names. Dates. Phrases that anchor you. When the right words find the right form, typography becomes something deeper — a permanent declaration.',
    accent: '#c8902a',
    svg: `<svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M45 80 C55 70 70 68 80 75 C90 82 88 95 78 100 C70 104 62 100 65 92 C68 84 78 85 82 92" stroke="#c8902a" strokeWidth="1.5" opacity="0.85" strokeLinecap="round"/>
      <path d="M82 92 C86 99 92 110 100 115 C108 120 118 118 125 110 C132 102 130 88 120 82 C110 76 98 82 95 92 C92 102 98 115 110 118" stroke="#c8902a" strokeWidth="1.5" opacity="0.85" strokeLinecap="round"/>
      <path d="M110 118 C118 121 128 118 133 110 C138 102 136 90 130 85" stroke="#c8902a" strokeWidth="1.5" opacity="0.85" strokeLinecap="round"/>
      <path d="M45 80 Q42 75 48 70" stroke="#c8902a" strokeWidth="1" opacity="0.5" strokeLinecap="round"/>
      <path d="M40 120 C55 115 75 118 85 125 C95 132 95 140 88 143 C81 146 72 140 75 132 C78 124 90 124 96 130" stroke="#e8a840" strokeWidth="1.2" opacity="0.6" strokeLinecap="round"/>
      <line x1="38" y1="150" x2="162" y2="150" stroke="#c8902a" strokeWidth="0.5" opacity="0.3"/>
    </svg>`
  }
]

export default function Gallery() {
  const [activeId, setActiveId] = useState<string | null>(null)

  return (
    <section id="work" style={{
      padding: 'clamp(4rem, 8vw, 8rem) clamp(1.5rem, 5vw, 4rem)',
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        marginBottom: '3rem',
        gap: '2rem',
        flexWrap: 'wrap',
      }}>
        <div>
          <p style={{
            fontSize: '0.7rem',
            fontWeight: 600,
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: 'var(--gold)',
            marginBottom: '0.75rem',
          }}>The Work</p>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontStyle: 'italic',
            fontWeight: 300,
            fontSize: 'clamp(2.5rem, 6vw, 5rem)',
            lineHeight: 1,
            color: 'var(--cream)',
          }}>Six Ways<br/>to Tell<br/>Your Story</h2>
        </div>
        <p style={{
          maxWidth: '320px',
          fontSize: '0.9rem',
          lineHeight: 1.7,
          color: 'var(--muted)',
        }}>
          Every style is a different language. Hover each to understand what it's saying — and decide which language is yours.
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '1px',
        background: 'var(--faint)',
      }}>
        {styles.map(style => (
          <div
            key={style.id}
            onMouseEnter={() => setActiveId(style.id)}
            onMouseLeave={() => setActiveId(null)}
            style={{
              position: 'relative',
              background: activeId === style.id ? 'var(--card-hov)' : 'var(--surface)',
              overflow: 'hidden',
              transition: 'background 0.3s ease',
              cursor: 'pointer',
              minHeight: '320px',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <div style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '3rem',
              transition: 'transform 0.4s ease',
              transform: activeId === style.id ? 'scale(0.92) translateY(-8px)' : 'scale(1) translateY(0)',
            }}>
              <div
                style={{ width: '140px', height: '140px' }}
                dangerouslySetInnerHTML={{ __html: style.svg }}
              />
            </div>

            <div style={{
              padding: '1.5rem',
              borderTop: `1px solid ${activeId === style.id ? style.accent + '40' : 'var(--faint)'}`,
              transition: 'border-color 0.3s ease',
            }}>
              <p style={{
                fontSize: '0.65rem',
                fontWeight: 600,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: style.accent,
                marginBottom: '0.3rem',
              }}>{style.tagline}</p>
              <h3 style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.6rem',
                fontWeight: 400,
                fontStyle: 'italic',
                color: 'var(--cream)',
              }}>{style.title}</h3>
            </div>

            <div style={{
              position: 'absolute',
              bottom: 0, left: 0, right: 0,
              background: `linear-gradient(to top, var(--card-hov) 0%, rgba(30,20,9,0.95) 100%)`,
              padding: '2rem 1.5rem 1.5rem',
              transform: activeId === style.id ? 'translateY(0)' : 'translateY(100%)',
              transition: 'transform 0.4s cubic-bezier(0.32, 0, 0.1, 1)',
            }}>
              <p style={{
                fontSize: '0.85rem',
                lineHeight: 1.7,
                color: 'var(--muted)',
                marginBottom: '1rem',
              }}>{style.story}</p>
              <a href="#book" style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontSize: '0.7rem',
                fontWeight: 700,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: style.accent,
              }}>
                Book this style
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
