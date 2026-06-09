'use client'

import { useEffect, useRef, useState } from 'react'

const icons = {
  terminowosc: 'https://www.figma.com/api/mcp/asset/85177715-f5a0-4170-9033-630ccaf259e5',
  transparentnosc1: 'https://www.figma.com/api/mcp/asset/41fdcb5b-666a-48fc-85e2-d8386523c30c',
  transparentnosc2: 'https://www.figma.com/api/mcp/asset/04f35994-73a9-43e0-bd6e-7cc30b8d0e54',
  jakosc: 'https://www.figma.com/api/mcp/asset/977e0a31-60ae-4ac9-8410-984e3ba2983f',
  indywidualne: 'https://www.figma.com/api/mcp/asset/2870276c-ccc8-4f03-98a8-14c6ad715b28',
}

const reasons = [
  {
    title: 'Terminowość',
    description: 'Bo wiemy, że remont to dla Ciebie nie tylko nowy wygląd, ale także organizacja życia. Dotrzymujemy ustalonych terminów.',
    icon: <img src={icons.terminowosc} alt="Terminowość" style={{ width: '63px', height: '65.6px', objectFit: 'contain' }} />,
  },
  {
    title: 'Transparentność',
    description: 'Żadnych ukrytych kosztów, jasna komunikacja, wszystko ustalone wcześniej. Zawsze informujemy o postępach.',
    icon: (
      <div style={{ display: 'flex', gap: '2px', alignItems: 'center' }}>
        <img src={icons.transparentnosc1} alt="" style={{ width: '31.5px', height: '65.6px', objectFit: 'contain' }} />
        <img src={icons.transparentnosc2} alt="" style={{ width: '31.5px', height: '65.6px', objectFit: 'contain' }} />
      </div>
    ),
  },
  {
    title: 'Jakość wykonania',
    description: 'Używamy sprawdzonych materiałów i dbamy o detale, bo wierzymy, że dobre wykonanie służy na lata.',
    icon: <img src={icons.jakosc} alt="Jakość" style={{ width: '63px', height: '65.6px', objectFit: 'contain' }} />,
  },
  {
    title: 'Indywidualne podejście',
    description: 'Każdy remont jest inny, dlatego zamiast szablonów stawiamy na rozwiązania dopasowane do Ciebie.',
    icon: <img src={icons.indywidualne} alt="Indywidualne" style={{ width: '63px', height: '65.6px', objectFit: 'contain' }} />,
  },
]

export default function DlaczegoMy() {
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
    <section ref={ref} id="dlaczego-my" style={{
      backgroundColor: 'var(--dark-blue)',
      padding: 'clamp(60px, 10vw, 120px) clamp(20px, 5vw, 60px)',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <p style={{
          color: 'var(--accent-blue)',
          fontSize: '14px',
          fontWeight: 600,
          letterSpacing: '3px',
          textTransform: 'uppercase',
          marginBottom: '16px',
        }}>
          02 — Dlaczego My?
        </p>

        <h2 style={{
          fontSize: 'clamp(26px, 4vw, 48px)',
          fontWeight: 700,
          lineHeight: 1.15,
          letterSpacing: '-1px',
          color: 'white',
          marginBottom: '64px',
          maxWidth: '500px',
        }}>
          Co nas wyróżnia?
        </h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '24px',
        }}>
          {reasons.map((reason, i) => (
            <div key={i} style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(40px)',
              transition: `all 0.6s ease ${i * 0.15}s`,
              backgroundColor: 'rgba(255,255,255,0.05)',
              borderRadius: '16px',
              padding: 'clamp(20px, 3vw, 32px)',
              border: '1px solid rgba(255,255,255,0.1)',
              cursor: 'default',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              gap: '20px',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)'
              e.currentTarget.style.transform = 'translateY(-8px)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.05)'
              e.currentTarget.style.transform = 'translateY(0)'
            }}
            >
              <div style={{
                height: '65.6px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                {reason.icon}
              </div>

              <h3 style={{
                color: 'white',
                fontSize: 'clamp(18px, 2vw, 23px)',
                fontWeight: 400,
                fontFamily: 'Outfit',
                lineHeight: 1.2,
              }}>
                {reason.title}
              </h3>

              <p style={{
                color: 'rgba(255,255,255,0.7)',
                fontSize: '17px',
                lineHeight: 1.7,
              }}>
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}