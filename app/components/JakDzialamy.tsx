'use client'

import { useEffect, useRef, useState } from 'react'

const steps = [
  { number: '01', title: 'Konsultacja i wycena', description: 'Omawiamy zakres prac, doradzamy rozwiązania, przygotowujemy szczegółową ofertę.' },
  { number: '02', title: 'Ustalenie harmonogramu', description: 'Planujemy przebieg prac, dostosowując się do Twojego terminu.' },
  { number: '03', title: 'Realizacja', description: 'Wykonujemy wszystkie prace zgodnie z ustaleniami, z dbałością o jakość i termin.' },
  { number: '04', title: 'Odbiór i gwarancja', description: 'Wspólnie sprawdzamy efekt końcowy, a na wykonane prace udzielamy gwarancji.' },
]

export default function JakDzialamy() {
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={ref} id="jak-dzialamy" style={{
      backgroundColor: 'var(--dark-blue)',
      padding: 'clamp(60px, 10vw, 120px) clamp(20px, 5vw, 60px)',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <p style={{ color: 'var(--accent-blue)', fontSize: '14px', fontWeight: 600, letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '16px' }}>
          05 — Jak Działamy?
        </p>
        <h2 style={{ fontSize: 'clamp(26px, 4vw, 48px)', fontWeight: 700, lineHeight: 1.15, letterSpacing: '-1px', color: 'white', marginBottom: '64px', maxWidth: '500px' }}>
          Prosty proces, świetny efekt
        </h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '32px',
        }}>
          {steps.map((step, i) => (
            <div key={i} style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(40px)',
              transition: `all 0.6s ease ${i * 0.2}s`,
            }}>
              <div style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                border: '2px solid var(--accent-blue)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '28px',
                backgroundColor: 'var(--dark-blue)',
              }}>
                <span style={{ color: 'var(--accent-blue)', fontSize: '20px', fontWeight: 700, fontFamily: 'Outfit' }}>
                  {step.number}
                </span>
              </div>
              <h3 style={{ color: 'white', fontSize: 'clamp(17px, 2vw, 20px)', fontWeight: 600, marginBottom: '12px', lineHeight: 1.3 }}>
                {step.title}
              </h3>
              <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '15px', lineHeight: 1.7 }}>
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}