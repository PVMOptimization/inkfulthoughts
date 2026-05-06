import { useState } from 'react'

const steps = ['Your Vision', 'Contact', 'Confirm']

const styleOptions = ['Geometric', 'Botanical', 'Traditional', 'Fine Line', 'Neo-Traditional', 'Script', 'Not Sure Yet']
const sizeOptions = ['Tiny (< 2 in)', 'Small (2–4 in)', 'Medium (4–7 in)', 'Large (7+ in)', 'Sleeve / Full Piece']
const placementOptions = ['Forearm', 'Upper Arm', 'Wrist', 'Chest', 'Back', 'Leg', 'Ribs', 'Neck / Behind Ear', 'Other']

export default function Booking() {
  const [step, setStep] = useState(0)
  const [form, setForm] = useState({
    style: '', size: '', placement: '', vision: '',
    name: '', email: '', phone: '', submitted: false,
  })

  const set = (key: string, val: string) => setForm(f => ({ ...f, [key]: val }))

  const canAdvance0 = form.style && form.size && form.placement
  const canAdvance1 = form.name && form.email

  if (form.submitted) {
    return (
      <section id="book" style={{ padding: 'clamp(4rem, 8vw, 8rem) clamp(1.5rem, 5vw, 4rem)' }}>
        <div style={{
          maxWidth: '560px', margin: '0 auto', textAlign: 'center',
          padding: '4rem 2rem',
        }}>
          <div style={{
            width: '64px', height: '64px', borderRadius: '50%',
            border: '1px solid var(--gold)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 2rem',
            color: 'var(--gold)',
          }}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
          </div>
          <h2 style={{
            fontFamily: 'var(--font-display)', fontStyle: 'italic',
            fontSize: '3rem', fontWeight: 300, color: 'var(--cream)',
            marginBottom: '1rem',
          }}>Request Sent</h2>
          <p style={{ color: 'var(--muted)', lineHeight: 1.7, marginBottom: '2rem' }}>
            Your story is ready to be told. We'll be in touch within 24 hours to confirm your appointment.
          </p>
          <a href="tel:5128152522" style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            color: 'var(--gold)', fontSize: '0.85rem', fontWeight: 600,
            letterSpacing: '0.08em',
          }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
            </svg>
            Or call (512) 815-2522 directly
          </a>
        </div>
      </section>
    )
  }

  return (
    <section id="book" style={{ padding: 'clamp(4rem, 8vw, 8rem) clamp(1.5rem, 5vw, 4rem)' }}>
      <div style={{ maxWidth: '760px' }}>
        <p style={{
          fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.15em',
          textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '0.75rem',
        }}>Book an Appointment</p>
        <h2 style={{
          fontFamily: 'var(--font-display)', fontStyle: 'italic',
          fontWeight: 300, fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
          lineHeight: 1, color: 'var(--cream)', marginBottom: '3rem',
        }}>
          Let's Start<br/>Your Story
        </h2>

        <div style={{ display: 'flex', gap: '0', marginBottom: '3rem', position: 'relative' }}>
          <div style={{
            position: 'absolute', top: '18px', left: 0, right: 0, height: '1px',
            background: 'var(--faint)',
          }} />
          <div style={{
            position: 'absolute', top: '18px', left: 0,
            height: '1px',
            background: 'var(--gold)',
            width: step === 0 ? '0%' : step === 1 ? '50%' : '100%',
            transition: 'width 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
          }} />
          {steps.map((s, i) => (
            <div key={s} style={{
              flex: 1, display: 'flex', flexDirection: 'column',
              alignItems: i === 0 ? 'flex-start' : i === steps.length - 1 ? 'flex-end' : 'center',
              gap: '0.75rem', position: 'relative',
            }}>
              <div style={{
                width: '36px', height: '36px', borderRadius: '50%',
                border: `1px solid ${i <= step ? 'var(--gold)' : 'var(--faint)'}`,
                background: i < step ? 'var(--gold)' : i === step ? 'var(--card)' : 'var(--surface)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: i < step ? 'var(--bg)' : i === step ? 'var(--gold)' : 'var(--muted)',
                fontSize: '0.75rem', fontWeight: 700,
                transition: 'all 0.4s ease',
              }}>
                {i < step
                  ? <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                  : i + 1}
              </div>
              <span style={{
                fontSize: '0.65rem', fontWeight: 600, letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: i === step ? 'var(--cream)' : 'var(--muted)',
                transition: 'color 0.3s',
              }}>{s}</span>
            </div>
          ))}
        </div>

        {step === 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <Field label="Style">
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {styleOptions.map(o => (
                  <ChipBtn key={o} active={form.style === o} onClick={() => set('style', o)}>{o}</ChipBtn>
                ))}
              </div>
            </Field>
            <Field label="Size">
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {sizeOptions.map(o => (
                  <ChipBtn key={o} active={form.size === o} onClick={() => set('size', o)}>{o}</ChipBtn>
                ))}
              </div>
            </Field>
            <Field label="Placement">
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {placementOptions.map(o => (
                  <ChipBtn key={o} active={form.placement === o} onClick={() => set('placement', o)}>{o}</ChipBtn>
                ))}
              </div>
            </Field>
            <Field label="Describe your vision (optional)">
              <textarea
                rows={3}
                value={form.vision}
                onChange={e => set('vision', e.target.value)}
                placeholder="Reference ideas, symbols, mood, inspiration..."
                style={textAreaStyle}
              />
            </Field>
            <NextBtn disabled={!canAdvance0} onClick={() => setStep(1)}>
              Continue to Contact →
            </NextBtn>
          </div>
        )}

        {step === 1 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
              <Field label="Full Name *">
                <input type="text" value={form.name} onChange={e => set('name', e.target.value)}
                  placeholder="Your name" style={inputStyle} />
              </Field>
              <Field label="Email *">
                <input type="email" value={form.email} onChange={e => set('email', e.target.value)}
                  placeholder="your@email.com" style={inputStyle} />
              </Field>
            </div>
            <Field label="Phone (optional)">
              <input type="tel" value={form.phone} onChange={e => set('phone', e.target.value)}
                placeholder="(512) 000-0000" style={{ ...inputStyle, maxWidth: '300px' }} />
            </Field>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
              <button onClick={() => setStep(0)} style={{
                background: 'none', border: '1px solid var(--faint)',
                color: 'var(--muted)', padding: '0.85rem 1.5rem',
                borderRadius: '2px', fontSize: '0.78rem', fontWeight: 600,
                letterSpacing: '0.08em', textTransform: 'uppercase',
                cursor: 'pointer', transition: 'border-color 0.2s, color 0.2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--muted)'; e.currentTarget.style.color = 'var(--cream)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--faint)'; e.currentTarget.style.color = 'var(--muted)' }}
              >← Back</button>
              <NextBtn disabled={!canAdvance1} onClick={() => setStep(2)}>
                Review Request →
              </NextBtn>
            </div>
          </div>
        )}

        {step === 2 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div style={{
              background: 'var(--card)', border: '1px solid var(--faint)',
              borderRadius: '2px', padding: '1.5rem 2rem',
              display: 'grid', gap: '1rem',
            }}>
              {[
                ['Style', form.style], ['Size', form.size],
                ['Placement', form.placement], ['Vision', form.vision || '—'],
                ['Name', form.name], ['Email', form.email],
                ['Phone', form.phone || '—'],
              ].map(([k, v]) => (
                <div key={k} style={{ display: 'flex', gap: '1rem', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <span style={{ fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--muted)' }}>{k}</span>
                  <span style={{ fontSize: '0.9rem', color: 'var(--cream)', textAlign: 'right' }}>{v}</span>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <button onClick={() => setStep(1)} style={{
                background: 'none', border: '1px solid var(--faint)',
                color: 'var(--muted)', padding: '0.85rem 1.5rem',
                borderRadius: '2px', fontSize: '0.78rem', fontWeight: 600,
                letterSpacing: '0.08em', textTransform: 'uppercase',
                cursor: 'pointer', transition: 'border-color 0.2s, color 0.2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--muted)'; e.currentTarget.style.color = 'var(--cream)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--faint)'; e.currentTarget.style.color = 'var(--muted)' }}
              >← Edit</button>
              <NextBtn disabled={false} onClick={() => set('submitted', 'true')}>
                Submit Request ✓
              </NextBtn>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
      <label style={{
        fontSize: '0.7rem', fontWeight: 600,
        letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--muted)',
      }}>{label}</label>
      {children}
    </div>
  )
}

function ChipBtn({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: '0.5rem 1rem',
        background: active ? 'var(--gold)' : 'var(--card)',
        border: `1px solid ${active ? 'var(--gold)' : 'var(--faint)'}`,
        borderRadius: '2px',
        color: active ? 'var(--bg)' : 'var(--muted)',
        fontSize: '0.78rem',
        fontWeight: active ? 700 : 500,
        letterSpacing: '0.04em',
        cursor: 'pointer',
        transition: 'all 0.2s',
      }}
      onMouseEnter={e => { if (!active) { e.currentTarget.style.borderColor = 'var(--muted)'; e.currentTarget.style.color = 'var(--cream)' } }}
      onMouseLeave={e => { if (!active) { e.currentTarget.style.borderColor = 'var(--faint)'; e.currentTarget.style.color = 'var(--muted)' } }}
    >{children}</button>
  )
}

function NextBtn({ disabled, onClick, children }: { disabled: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        background: disabled ? 'var(--faint)' : 'var(--gold)',
        border: 'none',
        color: disabled ? 'var(--muted)' : 'var(--bg)',
        padding: '0.85rem 2rem',
        borderRadius: '2px',
        fontSize: '0.78rem',
        fontWeight: 700,
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
        cursor: disabled ? 'not-allowed' : 'pointer',
        transition: 'background 0.2s, transform 0.2s',
      }}
      onMouseEnter={e => { if (!disabled) { e.currentTarget.style.background = 'var(--gold-lt)'; e.currentTarget.style.transform = 'translateY(-1px)' } }}
      onMouseLeave={e => { if (!disabled) { e.currentTarget.style.background = 'var(--gold)'; e.currentTarget.style.transform = 'translateY(0)' } }}
    >{children}</button>
  )
}

const inputStyle: React.CSSProperties = {
  background: 'var(--card)',
  border: '1px solid var(--faint)',
  borderRadius: '2px',
  color: 'var(--cream)',
  padding: '0.75rem 1rem',
  fontSize: '0.9rem',
  fontFamily: 'var(--font-ui)',
  outline: 'none',
  width: '100%',
  transition: 'border-color 0.2s',
}

const textAreaStyle: React.CSSProperties = {
  ...inputStyle,
  resize: 'vertical',
  minHeight: '90px',
}
