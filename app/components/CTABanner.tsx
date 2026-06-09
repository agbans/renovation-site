'use client'

import { useEffect, useRef, useState } from 'react'

export default function CTABanner() {
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={ref} style={{
      backgroundColor: 'var(--light-blue)',
      padding: 'clamp(60px, 10vw, 100px) clamp(20px, 5vw, 60px)',
      textAlign: 'center',
    }}>
      <div style={{
        maxWidth: '800px',
        margin: '0 auto',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(30px)',
        transition: 'all 0.7s ease',
      }}>
        <h2 style={{ fontSize: 'clamp(28px, 5vw, 56px)', fontWeight: 700, letterSpacing: '-1.5px', color: 'var(--dark-blue)', marginBottom: '16px', lineHeight: 1.1 }}>
          Jesteś gotowy na remont?
        </h2>
        <p style={{ fontSize: 'clamp(15px, 2vw, 19px)', color: 'var(--text-dark)', marginBottom: '8px', lineHeight: 1.6 }}>
          <strong>Zadzwoń teraz</strong> lub zostaw wiadomość!
        </p>
        <p style={{ fontSize: 'clamp(15px, 2vw, 19px)', color: 'var(--text-dark)', marginBottom: '40px', lineHeight: 1.6 }}>
          Umówimy się na <strong>bezpłatną wycenę i wizję lokalną.</strong>
        </p>
        <a href="#kontakt" style={{
          backgroundColor: 'var(--yellow)',
          color: 'var(--text-dark)',
          padding: 'clamp(14px, 2vw, 18px) clamp(32px, 5vw, 48px)',
          borderRadius: '30px',
          fontSize: 'clamp(15px, 2vw, 18px)',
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
          Skontaktuj się z Nami →
        </a>
      </div>
    </section>
  )
}