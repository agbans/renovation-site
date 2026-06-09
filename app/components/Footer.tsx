'use client'

export default function Footer() {
  return (
    <footer style={{
      backgroundColor: 'var(--dark-blue)',
      padding: 'clamp(40px, 6vw, 60px) clamp(20px, 5vw, 60px)',
    }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '40px',
        alignItems: 'start',
        maxWidth: '1200px',
        margin: '0 auto',
      }}>
        <div>
          <p style={{ fontFamily: 'Outfit', fontWeight: 600, fontSize: '22px', color: 'white', marginBottom: '12px' }}>
            Ścianka
          </p>
          <p style={{ color: 'rgba(209,222,238,0.6)', fontSize: '14px', lineHeight: 1.7 }}>
            Firma remontowo-budowlana<br />Łódź, Łowicz i okolice
          </p>
          <p style={{ color: 'rgba(209,222,238,0.4)', fontSize: '13px', marginTop: '24px' }}>
            © Ścianka 2025. Wszelkie prawa zastrzeżone.
          </p>
        </div>

        <div>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '12px', fontWeight: 600, letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '20px' }}>
            Menu
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {['O nas', 'Oferta', 'Realizacje', 'Kontakt'].map((item) => (
              <a key={item} href={`#${item.toLowerCase().replace(' ', '-')}`} style={{
                color: 'rgba(255,255,255,0.7)',
                fontSize: '16px',
                fontWeight: 500,
                transition: 'color 0.2s ease',
              }}
              onMouseEnter={e => e.currentTarget.style.color = 'white'}
              onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.7)'}
              >
                {item}
              </a>
            ))}
          </div>
        </div>

        <div>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '12px', fontWeight: 600, letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '20px' }}>
            Kontakt
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {['721 308 971', '531 200 297'].map((num, i) => (
              <a key={i} href={`tel:${num.replace(/\s/g, '')}`} style={{
                color: 'rgba(255,255,255,0.7)',
                fontSize: '16px',
                fontWeight: 500,
                transition: 'color 0.2s ease',
              }}
              onMouseEnter={e => e.currentTarget.style.color = 'white'}
              onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.7)'}
              >
                {num}
              </a>
            ))}
            <a href="https://facebook.com" target="_blank" style={{
              color: 'var(--accent-blue)',
              fontSize: '16px',
              fontWeight: 500,
              transition: 'color 0.2s ease',
            }}
            onMouseEnter={e => e.currentTarget.style.color = 'white'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--accent-blue)'}
            >
              Facebook →
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}