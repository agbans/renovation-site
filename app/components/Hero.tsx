'use client'

import { useEffect, useState } from 'react'

export default function Hero() {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    setLoaded(true)
  }, [])

  return (
    <section style={{
      position: 'relative',
      height: '100vh',
      minHeight: '600px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
      backgroundColor: 'var(--dark-blue)',
    }}>
      <img
        src="https://images.unsplash.com/photo-1484154218962-a197022b5858?w=1600&q=80&auto=format"
        alt="Remont wnętrza"
        loading="eager"
        decoding="async"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          zIndex: 0,
        }}
      />

      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(135deg, rgba(6,46,99,0.92) 0%, rgba(6,46,99,0.75) 100%)',
        zIndex: 1,
      }} />

      <div style={{
        position: 'relative',
        zIndex: 2,
        textAlign: 'center',
        padding: '0 clamp(20px, 5vw, 80px)',
        maxWidth: '800px',
        opacity: loaded ? 1 : 0,
        transform: loaded ? 'translateY(0)' : 'translateY(30px)',
        transition: 'all 0.8s ease',
      }}>
        <p style={{
          color: 'var(--accent-blue)',
          fontSize: 'clamp(12px, 2vw, 16px)',
          fontWeight: 600,
          letterSpacing: '3px',
          textTransform: 'uppercase',
          marginBottom: '20px',
        }}>
          Łódź, Łowicz i okolice
        </p>

        <h1 style={{
          color: 'white',
          fontSize: 'clamp(32px, 6vw, 72px)',
          fontWeight: 700,
          lineHeight: 1.1,
          letterSpacing: '-2px',
          marginBottom: '20px',
        }}>
          Kompleksowe remonty mieszkań i domów
        </h1>

        <p style={{
          color: 'rgba(255,255,255,0.85)',
          fontSize: 'clamp(16px, 2vw, 19px)',
          fontWeight: 400,
          lineHeight: 1.6,
          marginBottom: '40px',
        }}>
          Solidnie, terminowo, bez niespodzianek.
        </p>

        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
          
            href="#oferta"
            onClick={e => {
              e.preventDefault()
              document.getElementById('oferta')?.scrollIntoView({ behavior: 'smooth' })
            }}
            style={{
              backgroundColor: 'var(--yellow)',
              color: 'var(--text-dark)',
              padding: 'clamp(12px, 2vw, 16px) clamp(24px, 4vw, 36px)',
              borderRadius: '30px',
              fontSize: 'clamp(15px, 2vw, 17px)',
              fontWeight: 600,
              transition: 'transform 0.2s ease, box-shadow 0.2s ease',
              display: 'inline-block',
              cursor: 'pointer',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'scale(1.05)'
              e.currentTarget.style.boxShadow = '0 8px 30px rgba(241,224,73,0.4)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'scale(1)'
              e.currentTarget.style.boxShadow = 'none'
            }}
          >
            Nasza Oferta →
          </a>

          
            href="#dlaczego-my"
            onClick={e => {
              e.preventDefault()
              document.getElementById('dlaczego-my')?.scrollIntoView({ behavior: 'smooth' })
            }}
            style={{
              backgroundColor: 'transparent',
              color: 'white',
              padding: 'clamp(12px, 2vw, 16px) clamp(24px, 4vw, 36px)',
              borderRadius: '30px',
              fontSize: 'clamp(15px, 2vw, 17px)',
              fontWeight: 600,
              border: '2px solid rgba(255,255,255,0.4)',
              transition: 'all 0.2s ease',
              display: 'inline-block',
              cursor: 'pointer',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = 'white'
              e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.4)'
              e.currentTarget.style.backgroundColor = 'transparent'
            }}
          >
            Dlaczego My?
          </a>
        </div>
      </div>

      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: '150px',
        background: 'linear-gradient(to bottom, transparent, white)',
        zIndex: 3,
      }} />
    </section>
  )
}