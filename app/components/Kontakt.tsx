'use client'

import { useEffect, useRef, useState } from 'react'

export default function Kontakt() {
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
    <section ref={ref} id="kontakt" style={{
      backgroundColor: 'var(--light-blue)',
      padding: 'clamp(60px, 10vw, 120px) clamp(20px, 5vw, 60px)',
    }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: 'clamp(40px, 6vw, 80px)',
        alignItems: 'center',
        maxWidth: '1200px',
        margin: '0 auto',
      }}>
        <div style={{
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateX(0)' : 'translateX(-40px)',
          transition: 'all 0.8s ease',
        }}>
          <p style={{
            color: 'var(--dark-blue)',
            fontSize: '14px',
            fontWeight: 600,
            letterSpacing: '3px',
            textTransform: 'uppercase',
            marginBottom: '16px',
          }}>
            07 — Kontakt
          </p>
          <h2 style={{
            fontSize: 'clamp(26px, 4vw, 48px)',
            fontWeight: 700,
            lineHeight: 1.15,
            letterSpacing: '-1px',
            color: 'var(--dark-blue)',
            marginBottom: '24px',
          }}>
            Zadzwoń do nas już dzisiaj!
          </h2>
          <p style={{
            fontSize: 'clamp(15px, 2vw, 17px)',
            lineHeight: 1.7,
            color: 'var(--text-dark)',
            marginBottom: '40px',
            opacity: 0.8,
          }}>
            Lub napisz do nas wiadomość na Facebooku. Umówimy się na <strong>bezpłatną wycenę i wizję lokalną.</strong>
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '40px' }}>
            {['721 308 971', '531 200 297'].map((num, i) => (
              <a key={i} href={`tel:${num.replace(/\s/g, '')}`} style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                fontSize: 'clamp(18px, 3vw, 22px)',
                fontWeight: 600,
                color: 'var(--dark-blue)',
                transition: 'opacity 0.2s ease',
              }}
              onMouseEnter={e => e.currentTarget.style.opacity = '0.7'}
              onMouseLeave={e => e.currentTarget.style.opacity = '1'}
              >
                📞 {num}
              </a>
            ))}
          </div>

          <a href="https://facebook.com" target="_blank" style={{
            backgroundColor: 'var(--yellow)',
            color: 'var(--text-dark)',
            padding: 'clamp(12px, 2vw, 16px) clamp(24px, 4vw, 36px)',
            borderRadius: '30px',
            fontSize: 'clamp(15px, 2vw, 17px)',
            fontWeight: 600,
            display: 'inline-block',
            transition: 'transform 0.2s ease, box-shadow 0.2s ease',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.transform = 'scale(1.05)'
            e.currentTarget.style.boxShadow = '0 8px 30px rgba(0,0,0,0.15)'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.transform = 'scale(1)'
            e.currentTarget.style.boxShadow = 'none'
          }}
          >
            Profil na Facebooku →
          </a>
        </div>

        <div style={{
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateX(0)' : 'translateX(40px)',
          transition: 'all 0.8s ease 0.2s',
          borderRadius: '16px',
          overflow: 'hidden',
          height: 'clamp(300px, 40vw, 450px)',
        }}>
          <img
src="/mancut.webp"
            decoding="async"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>
      </div>
    </section>
  )
}