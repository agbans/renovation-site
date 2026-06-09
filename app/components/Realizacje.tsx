'use client'

import { useEffect, useRef, useState } from 'react'

const photos = [
  { src: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=600&q=80', alt: 'Łazienka po remoncie' },
  { src: '/proj1.jpg', alt: 'Kuchnia po remoncie' },
  { src: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=600&q=80', alt: 'Łazienka nowoczesna' },
  { src: '/proj2.webp', alt: 'Łazienka z wanną' },
 { src: '/proj5.webp', alt: 'Realizacja 5' },
  { src: '/proj4.webp', alt: 'Sypialnia po remoncie' },
]

export default function Realizacje() {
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
    <section ref={ref} id="realizacje" style={{
      backgroundColor: 'var(--off-white)',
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
          06 — Nasze Realizacje
        </p>

        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px',
          marginBottom: '48px',
        }}>
          <h2 style={{
            fontSize: 'clamp(26px, 4vw, 48px)',
            fontWeight: 700,
            lineHeight: 1.15,
            letterSpacing: '-1px',
            color: 'var(--text-dark)',
          }}>
            Remonty, które wykonaliśmy
          </h2>
          <a href="#kontakt" style={{
            backgroundColor: 'var(--yellow)',
            color: 'var(--text-dark)',
            padding: '14px 32px',
            borderRadius: '30px',
            fontSize: '16px',
            fontWeight: 600,
            transition: 'transform 0.2s ease',
            display: 'inline-block',
            whiteSpace: 'nowrap',
          }}
          onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
          >
            Skontaktuj się →
          </a>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '16px',
        }}>
          {photos.map((photo, i) => (
            <div key={i} style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(30px)',
              transition: `all 0.6s ease ${i * 0.1}s`,
              borderRadius: '12px',
              overflow: 'hidden',
              height: 'clamp(180px, 22vw, 280px)',
            }}
            onMouseEnter={e => {
              const img = e.currentTarget.querySelector('img') as HTMLImageElement
              if (img) img.style.transform = 'scale(1.05)'
            }}
            onMouseLeave={e => {
              const img = e.currentTarget.querySelector('img') as HTMLImageElement
              if (img) img.style.transform = 'scale(1)'
            }}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transition: 'transform 0.4s ease',
                }}
              />
            </div>
          ))}
        </div>

        <style>{`
          @media (max-width: 768px) {
            #realizacje .photo-grid {
              grid-template-columns: repeat(2, 1fr) !important;
            }
          }
          @media (max-width: 480px) {
            #realizacje .photo-grid {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>
      </div>
    </section>
  )
}