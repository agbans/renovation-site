'use client'

import { useEffect, useRef, useState } from 'react'

export default function ONas() {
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
    <section ref={ref} id="o-nas" style={{
      backgroundColor: 'var(--off-white)',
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
          position: 'relative',
        }}>
          <div style={{
            width: '100%',
            height: 'clamp(300px, 40vw, 500px)',
            borderRadius: '16px',
            overflow: 'hidden',
            position: 'relative',
          }}>
            <img
       src="/samuel.webp"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <div style={{
              position: 'absolute',
              bottom: '24px',
              left: '24px',
              backgroundColor: 'var(--yellow)',
              borderRadius: '12px',
              padding: '16px 24px',
            }}>
              <p style={{ fontSize: 'clamp(28px, 5vw, 36px)', fontWeight: 700, color: 'var(--text-dark)', lineHeight: 1 }}>15+</p>
              <p style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text-dark)', marginTop: '4px' }}>lat doświadczenia</p>
            </div>
          </div>
        </div>

        <div style={{
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateX(0)' : 'translateX(40px)',
          transition: 'all 0.8s ease 0.2s',
        }}>
          <p style={{
            color: 'var(--accent-blue)',
            fontSize: '14px',
            fontWeight: 600,
            letterSpacing: '3px',
            textTransform: 'uppercase',
            marginBottom: '16px',
          }}>01 — O Nas</p>

          <h2 style={{
            fontSize: 'clamp(26px, 4vw, 48px)',
            fontWeight: 700,
            lineHeight: 1.15,
            letterSpacing: '-1px',
            color: 'var(--text-dark)',
            marginBottom: '24px',
          }}>
            Doświadczona ekipa remontowa z Łodzi
          </h2>

          <p style={{ fontSize: 'clamp(15px, 2vw, 17px)', lineHeight: 1.7, color: 'var(--text-dark)', marginBottom: '16px', opacity: 0.85 }}>
            Firma Ścianka to doświadczona ekipa remontowa, która od ponad <strong>15 lat realizuje prace wykończeniowe i modernizacyjne.</strong>
          </p>

          <p style={{ fontSize: 'clamp(15px, 2vw, 17px)', lineHeight: 1.7, color: 'var(--text-dark)', marginBottom: '40px', opacity: 0.85 }}>
            Wierzymy, że <strong>dobrze wykonany remont to inwestycja na lata.</strong> Każde zlecenie traktujemy indywidualnie — doradzamy, planujemy i wykonujemy prace tak, by efekt końcowy był zgodny z oczekiwaniami klienta.
          </p>

          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <a href="#oferta" style={{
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
            >Nasza Oferta →</a>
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
      </div>
    </section>
  )
}