import Nav from './components/Nav'
import Opening from './components/Opening'
import Gallery from './components/Gallery'
import Booking from './components/Booking'
import Reviews from './components/Reviews'
import Location from './components/Location'
import FloatingCTA from './components/FloatingCTA'

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Opening />
        <Gallery />
        <Booking />
        <Reviews />
        <Location />
      </main>
      <footer style={{
        borderTop: '1px solid var(--faint)',
        padding: 'clamp(1.5rem, 3vw, 2.5rem) clamp(1.5rem, 5vw, 4rem)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1rem',
        background: 'var(--surface)',
      }}>
        <span style={{
          fontFamily: 'var(--font-display)',
          fontStyle: 'italic',
          fontSize: '1.1rem',
          color: 'var(--gold)',
        }}>Inkful Thoughts Tattoos</span>
        <span style={{
          fontSize: '0.7rem',
          color: 'var(--muted)',
          letterSpacing: '0.06em',
        }}>
          6351 Oakmont Blvd, Suite 137 · Fort Worth, TX 76132 · Black-owned · LGBTQ+ Friendly
        </span>
        <a href="tel:5128152522" style={{
          fontSize: '0.75rem', fontWeight: 600, color: 'var(--muted)',
          transition: 'color 0.2s',
        }}
        onMouseEnter={e => (e.currentTarget.style.color = 'var(--gold)')}
        onMouseLeave={e => (e.currentTarget.style.color = 'var(--muted)')}
        >(512) 815-2522</a>
      </footer>
      <FloatingCTA />
    </>
  )
}
