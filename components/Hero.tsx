'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'

const gold = '#C9A84C'

const stats = [
  { num: '500+', label: 'Products'        },
  { num: '10K+', label: 'Happy Customers' },
  { num: '5★',   label: 'Rating'          },
]

const slides = [
  {
    img: '/1.jpg', full: true,
    tag:  'NEW COLLECTION 2026',
    h1:   'Wear Your',
    span: 'Story',
    h2:   'With Pride',
    desc: 'Discover finest luxury fashion for Men, Women & Kids.',
  },
  {
    img: '/2.jpg', full: false,
    tag:  'EXCLUSIVE DESIGNS',
    h1:   'Elegance',
    span: 'Redefined',
    h2:   null, desc: null,
  },
  {
    img: '/3.jpg', full: false,
    tag:  'STITCHED & UNSTITCHED',
    h1:   'Crafted With',
    span: 'Passion',
    h2:   null, desc: null,
  },
]

export default function Hero() {
  const [cur, setCur] = useState(0)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    setReady(true)
    const t = setInterval(() => setCur((p) => (p + 1) % slides.length), 4000)
    return () => clearInterval(t)
  }, [])

  if (!ready) return null

  const s = slides[cur]

  return (
    <section style={{ position: 'relative', height: '90vh', overflow: 'hidden' }}>

   {slides.map((sl, i) => (
  <Image
    key={i}
    src={sl.img}
    alt={sl.tag}
    fill
    priority={i === 0 || i === 1}
    sizes="100vw"
    style={{
      objectFit: 'cover',
      opacity: i === cur ? 1 : 0,
      transition: 'opacity 1s ease',
      zIndex: 1,
    }}
  />
))}

      <div style={{
        position: 'absolute', inset: 0, zIndex: 2,
        background: 'linear-gradient(to right, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.45) 55%, rgba(0,0,0,0.15) 100%)',
      }} />

      {(['top', 'bottom'] as const).map((pos) => (
        <div key={pos} style={{
          position: 'absolute', [pos]: 0, left: 0, right: 0, height: '1px', zIndex: 3,
          background: `linear-gradient(to right, transparent, ${gold}, transparent)`,
        }} />
      ))}

      <div style={{
        position: 'absolute', inset: 0, zIndex: 4,
        display: 'flex', alignItems: 'center',
        gap: '3rem', justifyContent: 'space-between',
        padding: '0 3rem', maxWidth: '1280px', margin: '0 auto', left: 0, right: 0,
      }}>

        {/* Left: text */}
        <div style={{ flex: 1, maxWidth: '520px' }}>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.2rem' }}>
            <span style={{ color: gold, fontSize: '10px', letterSpacing: '5px' }}>{s.tag}</span>
          </div>

          <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(2.8rem,5vw,4.8rem)', fontWeight: 600, lineHeight: 1.15, color: '#fff', marginBottom: '1rem' }}>
            {s.h1}{' '}
            <span style={{ color: gold, fontStyle: 'italic' }}>{s.span}</span>
            {s.h2 && <><br /><span style={{ fontSize: '70%', color: 'rgba(255,255,255,0.7)' }}>{s.h2}</span></>}
          </h1>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.8rem' }}>
            <div style={{ width: '3rem', height: '2px', background: gold }} />
            <div style={{ width: '7px', height: '7px', background: gold, transform: 'rotate(45deg)' }} />
            <div style={{ width: '1.5rem', height: '1px', background: `${gold}60` }} />
          </div>

          {/* Dot nav */}
          <div style={{
            position: 'absolute', bottom: '2.5rem', left: 0, right: 0,
            display: 'flex', justifyContent: 'center', gap: '0.5rem', zIndex: 5,
          }}>
            {slides.map((_, i) => (
              <button key={i} onClick={() => setCur(i)} aria-label={`Slide ${i + 1}`} style={{
                width: i === cur ? '1.8rem' : '0.5rem', height: '0.5rem',
                background: i === cur ? gold : 'rgba(255,255,255,0.3)',
                border: 'none', borderRadius: '4px', cursor: 'pointer',
                transition: 'all 0.3s', padding: 0,
              }} />
            ))}
          </div>
        </div>

        {/* Right: stats + desc (slide 1 only) */}
        {s.full && (
          <div style={{ flex: 1, maxWidth: '340px', display: 'flex', flexDirection: 'column', gap: '1.8rem' }}>

            <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
              <div style={{ width: '1px', minHeight: '4rem', background: `${gold}50`, flexShrink: 0, marginTop: '4px' }} />
              <p style={{ color: '#D1D5DB', fontSize: '0.9rem', lineHeight: 1.85 }}>{s.desc}</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '0.6rem' }}>
              {stats.map((st) => (
                <div key={st.label} style={{
                  textAlign: 'center', padding: '0.7rem 0.4rem',
                  border: `1px solid ${gold}30`, backdropFilter: 'blur(4px)',
                  background: 'rgba(0,0,0,0.2)',
                }}>
                  <div style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.3rem', color: gold, fontWeight: 600 }}>{st.num}</div>
                  <div style={{ fontSize: '9px', letterSpacing: '2px', marginTop: '3px', color: '#9CA3AF' }}>{st.label}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}