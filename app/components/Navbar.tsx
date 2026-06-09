'use client'

import { useState, useEffect } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: '0 clamp(20px, 5vw, 60px)',
        height: '70px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: scrolled || menuOpen ? 'rgba(6, 46, 99, 0.97)' : 'transparent',
        backdropFilter: scrolled ? 'blur(10px)' : 'none',
        transition: 'all 0.3s ease',
      }}>

        {/* Logo */}
        <a href="#" style={{ display: 'flex', alignItems: 'center' }}>
          <img
            src="/sciankalogo1.webp"
            alt="Ścianka"
            style={{
              height: '40px',
              width: 'auto',
              objectFit: 'contain',
              filter: 'brightness(0) invert(1)',
            }}
          />
        </a>

        {/* Desktop links */}
        <div style={{ display: 'flex', gap: '40px', alignItems: 'center' }} className="desktop-nav">
          {['O nas', 'Oferta', 'Realizacje'].map((item) => (
            <a key={item} href={`#${item.toLowerCase().replace(' ', '-')}`} style={{
              color: 'white',
              fontSize: '16px',
              fontWeight: 500,
              opacity: 0.9,
              transition: 'opacity 0.2s ease',
            }}
            onMouseEnter={e => (e.currentTarget.style.opacity = '1')}
            onMouseLeave={e => (e.currentTarget.style.opacity = '0.9')}
            >
              {item}
            </a>
          ))}
          <a href="#kontakt" style={{
            backgroundColor: 'var(--yellow)',
            color: 'var(--text-dark)',
            padding: '10px 24px',
            borderRadius: '25px',
            fontSize: '16px',
            fontWeight: 600,
            transition: 'transform 0.2s ease',
          }}
          onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.05)')}
          onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
          >
            Kontakt →
          </a>
        </div>

        {/* Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="hamburger"
          style={{
            display: 'none',
            flexDirection: 'column',
            gap: '5px',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '4px',
          }}
        >
          {[0, 1, 2].map((i) => (
            <span key={i} style={{
              display: 'block',
              width: '24px',
              height: '2px',
              backgroundColor: 'white',
              borderRadius: '2px',
              transition: 'all 0.3s ease',
              opacity: menuOpen && i === 1 ? 0 : 1,
            }} />
          ))}
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          position: 'fixed',
          top: '70px',
          left: 0,
          right: 0,
          zIndex: 99,
          backgroundColor: 'rgba(6, 46, 99, 0.97)',
          padding: '24px clamp(20px, 5vw, 60px)',
          display: 'flex',
          flexDirection: 'column',
          gap: '24px',
        }}>
          {['O nas', 'Oferta', 'Realizacje', 'Kontakt'].map((item) => (
            <a key={item} href={`#${item.toLowerCase().replace(' ', '-')}`}
              onClick={() => setMenuOpen(false)}
              style={{
                color: 'white',
                fontSize: '20px',
                fontWeight: 500,
              }}>
              {item}
            </a>
          ))}
          <a href="#kontakt"
            onClick={() => setMenuOpen(false)}
            style={{
              backgroundColor: 'var(--yellow)',
              color: 'var(--text-dark)',
              padding: '14px 24px',
              borderRadius: '25px',
              fontSize: '17px',
              fontWeight: 600,
              textAlign: 'center',
            }}>
            Kontakt →
          </a>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hamburger { display: flex !important; }
        }
      `}</style>
    </>
  )
}