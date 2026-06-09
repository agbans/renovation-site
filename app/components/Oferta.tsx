'use client'

import { useEffect, useRef, useState } from 'react'

const services = [
  { number: '01', title: 'Kompleksowe remonty mieszkań i domów', description: 'Od demontażu po wykończenie – realizujemy cały zakres prac remontowych, w tym instalacje, tynki, gładzie, malowanie i montaż wyposażenia.' },
  { number: '02', title: 'Wykończenia wnętrz', description: 'Nowe podłogi, płytki, zabudowy z płyt g-k, gładzie, sufity podwieszane, oświetlenie – wykonujemy wnętrza gotowe do zamieszkania.' },
  { number: '03', title: 'Remonty łazienek i kuchni', description: 'Specjalizujemy się w pracach wymagających precyzji i doświadczenia. Zapewniamy doradztwo materiałowe i techniczne na każdym etapie.' },
  { number: '04', title: 'Prace częściowe i naprawcze', description: 'Realizujemy także mniejsze zlecenia: malowanie, wymiana podłóg, montaż drzwi, poprawki po wcześniejszych wykonawcach.' },
]

export default function Oferta() {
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
    <section ref={ref} id="oferta" style={{
      backgroundColor: 'var(--off-white)',
      padding: 'clamp(60px, 10vw, 120px) clamp(20px, 5vw, 60px)',
    }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: 'clamp(40px, 6vw, 80px)',
        alignItems: 'start',
        maxWidth: '1200px',
        margin: '0 auto',
      }}>
        <div style={{
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateX(0)' : 'translateX(-40px)',
          transition: 'all 0.8s ease',
        }}>
          <p style={{ color: 'var(--accent-blue)', fontSize: '14px', fontWeight: 600, letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '16px' }}>
            04 — Nasza Oferta
          </p>
          <h2 style={{ fontSize: 'clamp(26px, 4vw, 48px)', fontWeight: 700, lineHeight: 1.15, letterSpacing: '-1px', color: 'var(--text-dark)', marginBottom: '24px' }}>
            Naszym klientom oferujemy szeroki wachlarz usług
          </h2>
          <p style={{ fontSize: 'clamp(15px, 2vw, 17px)', lineHeight: 1.7, color: 'var(--text-dark)', opacity: 0.7, marginBottom: '40px' }}>
            Od demontażu po wykończenie — kompleksowo i solidnie.
          </p>
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <a href="#kontakt" style={{
              backgroundColor: 'var(--yellow)',
              color: 'var(--text-dark)',
              padding: '14px 32px',
              borderRadius: '30px',
              fontSize: '16px',
              fontWeight: 600,
              transition: 'transform 0.2s ease',
              display: 'inline-block',
            }}
            onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
            >Skontaktuj się →</a>
            <a href="#realizacje" style={{
              border: '2px solid var(--text-dark)',
              color: 'var(--text-dark)',
              padding: '14px 32px',
              borderRadius: '30px',
              fontSize: '16px',
              fontWeight: 600,
              transition: 'all 0.2s ease',
              display: 'inline-block',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.backgroundColor = 'var(--text-dark)'
              e.currentTarget.style.color = 'white'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.backgroundColor = 'transparent'
              e.currentTarget.style.color = 'var(--text-dark)'
            }}
            >Realizacje</a>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {services.map((service, i) => (
            <div key={i} style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateX(0)' : 'translateX(40px)',
              transition: `all 0.6s ease ${i * 0.15}s`,
              padding: 'clamp(24px, 3vw, 36px) 0',
              borderBottom: i < services.length - 1 ? '1px solid rgba(43,37,35,0.15)' : 'none',
            }}>
              <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
                <span style={{ color: 'var(--accent-blue)', fontSize: '18px', fontWeight: 700, fontFamily: 'Outfit', minWidth: '36px', paddingTop: '4px' }}>
                  {service.number}
                </span>
                <div>
                  <h3 style={{ fontSize: 'clamp(18px, 2vw, 22px)', fontWeight: 600, color: 'var(--text-dark)', marginBottom: '10px', lineHeight: 1.3 }}>
                    {service.title}
                  </h3>
                  <p style={{ fontSize: '15px', lineHeight: 1.7, color: 'var(--text-dark)', opacity: 0.7 }}>
                    {service.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}