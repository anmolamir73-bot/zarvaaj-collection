'use client'

import Image from 'next/image'
import { useState, useMemo } from 'react'
import { useStore } from '@/store/useStore'

const gold = '#C9A84C'

const allProducts = [
  { id:1,  name:'Embroidered Jacquard Suit', price:4990,  oldPrice:6500,  img:'/1.jpg',  cat:'women', type:'stitched' as PType, sizes:['XS','S','M','L','XL'],  badge:'new'  },
  { id:2,  name:'Lawn Printed 3 Piece',       price:3500,  oldPrice:null,  img:'/2.jpg',  cat:'women', type:'unstitched' as PType, sizes:[],                    badge:null   },
  { id:3,  name:'Chiffon Embroidered Suit',   price:7200,  oldPrice:9000,  img:'/3.jpg',  cat:'women', type:'stitched' as PType, sizes:['XS','S','M','L'],       badge:'sale' },
  { id:4,  name:'Cotton Casual Kurta',         price:2800,  oldPrice:null,  img:'/4.jpg',  cat:'women', type:'semi' as PType,     sizes:[],                      badge:null   },
  { id:5,  name:'Silk Party Wear',             price:8500,  oldPrice:11000, img:'/22.jpg', cat:'women', type:'stitched' as PType, sizes:['XS','S','M','L','XL'], badge:'hot'  },
  { id:6,  name:'Unstitched Lawn Suit',        price:1990,  oldPrice:null,  img:'/1.jpg',  cat:'women', type:'unstitched' as PType, sizes:[],                   badge:'new'  },
  { id:7,  name:'Men Shalwar Kameez',          price:3200,  oldPrice:4000,  img:'/2.jpg',  cat:'men',   type:'stitched' as PType, sizes:['S','M','L','XL','XXL'],badge:null   },
  { id:8,  name:'Kids Eid Dress',              price:2200,  oldPrice:2800,  img:'/3.jpg',  cat:'kids',  type:'stitched' as PType, sizes:['2Y','4Y','6Y','8Y'],   badge:'new'  },
  { id:9,  name:'Embroidered Chiffon',         price:5500,  oldPrice:7000,  img:'/4.jpg',  cat:'women', type:'semi' as PType,     sizes:[],                      badge:'new'  },
  { id:10, name:'Printed Lawn 2 Piece',        price:2200,  oldPrice:null,  img:'/22.jpg', cat:'women', type:'unstitched' as PType, sizes:[],                   badge:null   },
]

type Cat   = 'all'|'stitched'|'unstitched'|'readytowear'|'men'|'kids'
type PType = 'stitched' | 'unstitched' | 'semi'
type Sort  = 'recommended'|'newest'|'price_low'|'price_high'|'bestsellers'
type Grid  = 2|3|4|6

const tabs = [
  { key:'all',         label:'ALL'           },
  { key:'stitched',    label:'STITCHED'       },
  { key:'unstitched',  label:'UNSTITCHED'     },
  { key:'readytowear', label:'READY TO WEAR'  },
  { key:'men',         label:'MAN'            },
  { key:'kids',        label:'KIDS'           },
] as { key:Cat; label:string }[]

const sortOptions = [
  { key:'recommended', label:'RECOMMENDED'      },
  { key:'bestsellers', label:'BEST SELLERS'      },
  { key:'price_high',  label:'PRICE HIGH TO LOW' },
  { key:'price_low',   label:'PRICE LOW TO HIGH' },
  { key:'newest',      label:'NEWEST'            },
] as { key:Sort; label:string }[]

const colorMap: Record<string,string> = {
  Beige:'#F5F0DC', Black:'#000', Blue:'#2563EB', Brown:'#92400E',
  Green:'#16A34A', Pink:'#EC4899', Red:'#DC2626', White:'#F9FAFB',
}

// ─── Theme helpers ────────────────────────────────────────────────
function t(isDark: boolean, darkVal: string, lightVal: string) {
  return isDark ? darkVal : lightVal
}

// ─── Filter Panel ─────────────────────────────────────────────────
function FilterPanel({ onClose, isDark }: { onClose:()=>void; isDark:boolean }) {
  const [priceMax, setPriceMax] = useState(26991)

  const bg       = t(isDark, '#1a1a1a', '#fff')
  const border   = t(isDark, '#333', '#eee')
  const text      = t(isDark, '#e5e5e5', '#111')
  const subtext  = t(isDark, '#999', '#666')

  const groups = [
    { label:'FABRIC', items:['Lawn','Chiffon','Cotton','Silk','Jacquard'] },
    { label:'SIZE',   items:['XS','S','M','L','XL','XXL'] },
    { label:'SEASON', items:['Summer','Winter','Eid','Festive'] },
  ]

  return (
    <div style={{
      position:'fixed', top:0, left:0, width:'280px', height:'100vh',
      background:bg, zIndex:100, overflowY:'auto', padding:'1.5rem',
      boxShadow:'4px 0 20px rgba(0,0,0,0.3)', fontFamily:'Tajawal,sans-serif',
    }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'1.5rem' }}>
        <span style={{ fontSize:'0.8rem', letterSpacing:'3px', fontWeight:600, color:text }}>FILTER</span>
        <button onClick={onClose} style={{ background:'none', border:'none', fontSize:'1.2rem', cursor:'pointer', color:text }}>✕</button>
      </div>

      {/* Price */}
      <div style={{ marginBottom:'1.5rem', borderBottom:`1px solid ${border}`, paddingBottom:'1.5rem' }}>
        <div style={{ fontSize:'0.7rem', letterSpacing:'2px', fontWeight:600, marginBottom:'0.75rem', color:text }}>PRICE</div>
        <input type="range" min={1790} max={26991} value={priceMax} onChange={e=>setPriceMax(+e.target.value)} style={{ width:'100%', accentColor:gold }} />
        <div style={{ fontSize:'0.75rem', color:subtext, marginTop:'0.4rem' }}>Rs.1,790 — Rs.{priceMax.toLocaleString()}</div>
      </div>

      {/* Availability */}
      <div style={{ marginBottom:'1.5rem', borderBottom:`1px solid ${border}`, paddingBottom:'1.5rem' }}>
        <div style={{ fontSize:'0.7rem', letterSpacing:'2px', fontWeight:600, marginBottom:'0.75rem', color:text }}>AVAILABILITY</div>
        {['In Stock (798)', 'Out of Stock (23)'].map(label => (
          <label key={label} style={{ display:'flex', alignItems:'center', gap:'0.5rem', marginBottom:'0.4rem', fontSize:'0.8rem', cursor:'pointer', color:text }}>
            <input type="checkbox" style={{ accentColor:gold }} /> {label}
          </label>
        ))}
      </div>

      {/* Colors */}
      <div style={{ marginBottom:'1.5rem', borderBottom:`1px solid ${border}`, paddingBottom:'1.5rem' }}>
        <div style={{ fontSize:'0.7rem', letterSpacing:'2px', fontWeight:600, marginBottom:'0.75rem', color:text }}>COLOR +</div>
        <div style={{ display:'flex', flexWrap:'wrap', gap:'0.5rem' }}>
          {Object.entries(colorMap).map(([name, hex]) => (
            <label key={name} style={{ display:'flex', alignItems:'center', gap:'0.3rem', fontSize:'0.75rem', cursor:'pointer', color:text }}>
              <span style={{ width:'16px', height:'16px', borderRadius:'50%', background:hex, border:`1px solid ${border}`, display:'inline-block' }} />
              {name}
            </label>
          ))}
        </div>
      </div>

      {/* Other groups */}
      {groups.map(g => (
        <div key={g.label} style={{ marginBottom:'1.5rem', borderBottom:`1px solid ${border}`, paddingBottom:'1.5rem' }}>
          <div style={{ fontSize:'0.7rem', letterSpacing:'2px', fontWeight:600, marginBottom:'0.75rem', color:text }}>{g.label} +</div>
          {g.items.map(item => (
            <label key={item} style={{ display:'flex', alignItems:'center', gap:'0.5rem', marginBottom:'0.4rem', fontSize:'0.8rem', cursor:'pointer', color:text }}>
              <input type="checkbox" style={{ accentColor:gold }} /> {item}
            </label>
          ))}
        </div>
      ))}

      {/* Apply Button */}
      <div style={{ position:'sticky', bottom:0, background:bg, paddingTop:'1rem', borderTop:`1px solid ${border}`, marginTop:'1rem' }}>
        <button onClick={onClose} style={{
          width:'100%', padding:'0.75rem', background:gold, color:'#000',
          border:'none', fontSize:'0.75rem', letterSpacing:'3px', cursor:'pointer', fontWeight:700,
        }}>
          APPLY FILTER
        </button>
      </div>
    </div>
  )
}

// ─── Product Card ─────────────────────────────────────────────────
function PCard({ p, grid, isDark }: { p:typeof allProducts[0]; grid:Grid; isDark:boolean }) {
  const [hovered,  setHovered]  = useState(false)
  const [selSize,  setSelSize]  = useState('')
  const { addToCart } = useStore()
  const discount = p.oldPrice ? Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100) : null

  const cardBg    = t(isDark, '#1a1a1a', '#fff')
  const nameColor = t(isDark, '#e5e5e5', '#111')
  const oldColor  = t(isDark, '#666',    '#aaa')
  const typeColor = t(isDark, '#888',    '#888')
  const hoverBg   = t(isDark, 'rgba(26,26,26,0.97)', 'rgba(255,255,255,0.97)')
  const sizeBorder      = t(isDark, '#555', '#ddd')
  const sizeText        = t(isDark, '#ccc', '#333')
  const sizeSelBg       = t(isDark, '#fff', '#000')
  const sizeSelText     = t(isDark, '#000', '#fff')
  const sizeSelBorder   = t(isDark, '#fff', '#000')

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setHovered(false); setSelSize('') }}
      style={{ background: cardBg, cursor:'pointer', position:'relative', fontFamily:'Tajawal,sans-serif' }}
    >
      <div style={{ position:'relative', overflow:'hidden', aspectRatio: grid === 2 ? '3/4' : '2/3' }}>
        <Image
          src={p.img} alt={p.name} fill
          style={{
            objectFit:'cover', objectPosition:'top',
            transform: hovered ? 'scale(1.04)' : 'scale(1)',
            transition:'transform 0.4s ease',
          }}
        />

        {(discount || p.badge) && (
          <div style={{ position:'absolute', top:'10px', left:'10px', background:gold, color:'#000', fontSize:'10px', fontWeight:700, padding:'2px 8px' }}>
            {discount ? `-${discount}%` : p.badge!.toUpperCase()}
          </div>
        )}

        <div style={{
          position:'absolute', bottom:0, left:0, right:0,
          background: hoverBg, padding:'0.75rem',
          transform: hovered ? 'translateY(0)' : 'translateY(100%)',
          transition:'transform 0.3s ease',
        }}>
          {p.type === 'stitched' && (
            <div style={{ display:'flex', justifyContent:'center', gap:'0.4rem', marginBottom:'0.6rem', flexWrap:'wrap' }}>
              {p.sizes.map(s => (
                <button key={s} onClick={() => setSelSize(s)} style={{
                  padding:'2px 8px', fontSize:'11px',
                  border: selSize === s ? `1px solid ${sizeSelBorder}` : `1px solid ${sizeBorder}`,
                  background: selSize === s ? sizeSelBg : 'transparent',
                  color: selSize === s ? sizeSelText : sizeText,
                  cursor:'pointer',
                }}>{s}</button>
              ))}
            </div>
          )}
          <button
            onClick={() => addToCart({ id:p.id, name:p.name, price:p.price, oldPrice:p.oldPrice ?? undefined, image:p.img, category:p.cat, type:p.type as 'stitched'|'unstitched', qty:1 })}
            style={{ width:'100%', padding:'0.5rem', background:gold, color:'#000', border:'none', fontSize:'11px', letterSpacing:'2px', cursor:'pointer', fontWeight:700 }}
          >
            ADD TO BAG ♡
          </button>
        </div>
      </div>

      <div style={{ padding:'0.6rem 0' }}>
        <div style={{ fontSize:'0.7rem', letterSpacing:'1px', color:typeColor, marginBottom:'2px' }}>
          {p.type === 'stitched' ? 'STITCHED' : p.type === 'semi' ? 'READY TO WEAR' : 'UNSTITCHED'}
        </div>
        <div style={{ fontSize:'0.85rem', marginBottom:'4px', fontWeight:500, color:nameColor }}>{p.name}</div>
        <div style={{ display:'flex', gap:'0.5rem', alignItems:'center' }}>
          {p.oldPrice && <span style={{ fontSize:'0.75rem', textDecoration:'line-through', color:oldColor }}>Rs.{p.oldPrice.toLocaleString()}</span>}
          <span style={{ fontSize:'0.85rem', color:gold, fontWeight:600 }}>Rs.{p.price.toLocaleString()}</span>
        </div>
      </div>
    </div>
  )
}

// ─── Grid Icon ────────────────────────────────────────────────────
function GridIcon({ cols, isDark }: { cols:number; isDark:boolean }) {
  const w   = cols===2?8:cols===3?4:cols===4?3:2
  const gap = cols===2?10:cols===3?7:cols===4?5:3
  const stroke = t(isDark, '#ccc', '#000')
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      {Array.from({ length:cols }, (_,i) => (
        <rect key={i} x={i*(w+gap)} y={0} width={w} height={18} stroke={stroke} strokeWidth="1.2" fill="none" />
      ))}
    </svg>
  )
}

// ─── Main ─────────────────────────────────────────────────────────
export default function ProductSection() {
  const { isDark } = useStore()
  const [cat,        setCat]        = useState<Cat>('all')
  const [sort,       setSort]       = useState<Sort>('recommended')
  const [grid,       setGrid]       = useState<Grid>(3)
  const [filterOpen, setFilterOpen] = useState(false)
  const [sortOpen,   setSortOpen]   = useState(false)

  // Theme values
  const bg        = t(isDark, '#111111', '#fff')
  const text      = t(isDark, '#e5e5e5', '#111')
  const subtext   = t(isDark, '#999',    '#666')
  const border    = t(isDark, '#2a2a2a', '#eee')
  const sortBg    = t(isDark, '#1a1a1a', '#fff')
  const sortHover = t(isDark, '#2a2a2a', '#f5f5f5')

  const filtered = useMemo(() => {
    let list = allProducts.filter(p =>
      cat==='all'         ? true :
      cat==='stitched'    ? p.type==='stitched' :
      cat==='unstitched'  ? p.type==='unstitched' :
      cat==='readytowear' ? p.type==='semi' :
      p.cat === cat
    )
    if (sort==='price_low')  list = [...list].sort((a,b) => a.price-b.price)
    if (sort==='price_high') list = [...list].sort((a,b) => b.price-a.price)
    if (sort==='newest')     list = [...list].reverse()
    return list
  }, [cat, sort])

  const heading =
    cat==='men'  ? 'NEW IN MAN'  :
    cat==='kids' ? 'NEW IN KIDS' :
                   'NEW IN WOMAN'

  return (
    <section style={{ background:bg, minHeight:'100vh', fontFamily:'Tajawal,sans-serif', transition:'background 0.3s' }}>

      {filterOpen && (
        <>
          <FilterPanel onClose={() => setFilterOpen(false)} isDark={isDark} />
          <div onClick={() => setFilterOpen(false)} style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.5)', zIndex:99 }} />
        </>
      )}

      <div style={{ maxWidth:'1400px', margin:'0 auto', padding:'3rem 2rem' }}>

        <h2 style={{ fontSize:'clamp(1.5rem,3vw,2.5rem)', fontWeight:700, letterSpacing:'2px', marginBottom:'1.5rem', fontFamily:'Playfair Display,serif', color:text }}>
          {heading}
        </h2>

        {/* Tabs */}
        <div style={{ display:'flex', gap:0, borderBottom:`1px solid ${border}`, marginBottom:'1rem', flexWrap:'wrap' }}>
          {tabs.map(tab => (
            <button key={tab.key} onClick={() => setCat(tab.key)} style={{
              padding:'0.5rem 0', marginInlineEnd:'2rem',
              background:'none', border:'none',
              borderBottom: cat===tab.key ? `2px solid ${gold}` : '2px solid transparent',
              fontSize:'0.75rem', letterSpacing:'2px', cursor:'pointer',
              fontWeight: cat===tab.key ? 700 : 400,
              color: cat===tab.key ? gold : subtext,
              fontFamily:'Tajawal,sans-serif', transition:'all 0.2s',
            }}>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Toolbar */}
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'2rem', position:'relative' }}>

          <button onClick={() => setFilterOpen(true)} style={{ background:'none', border:'none', fontSize:'0.75rem', letterSpacing:'2px', cursor:'pointer', fontFamily:'Tajawal,sans-serif', fontWeight:600, color:text }}>
            FILTER +
          </button>

          <div style={{ display:'flex', alignItems:'center', gap:'1.5rem' }}>
            {/* Grid toggles */}
            <div style={{ display:'flex', gap:'0.5rem' }}>
              {([2,3,4,6] as Grid[]).map(g => (
                <button key={g} onClick={() => setGrid(g)} style={{ background:'none', border:'none', cursor:'pointer', padding:'2px', opacity:grid===g?1:0.35, transition:'opacity 0.2s' }}>
                  <GridIcon cols={g} isDark={isDark} />
                </button>
              ))}
            </div>

            {/* Sort dropdown */}
            <div style={{ position:'relative' }}>
              <button onClick={() => setSortOpen(o => !o)} style={{ background:'none', border:'none', fontSize:'0.75rem', letterSpacing:'2px', cursor:'pointer', fontFamily:'Tajawal,sans-serif', fontWeight:600, color:text }}>
                SORT +
              </button>
              {sortOpen && (
                <div style={{ position:'absolute', top:'100%', right:0, background:sortBg, boxShadow:'0 8px 30px rgba(0,0,0,0.2)', zIndex:50, minWidth:'200px', padding:'0.5rem 0', border:`1px solid ${border}` }}>
                  {sortOptions.map(o => (
                    <button key={o.key} onClick={() => { setSort(o.key); setSortOpen(false) }} style={{
                      display:'block', width:'100%', textAlign:'left',
                      padding:'0.6rem 1.2rem',
                      background: sort===o.key ? sortHover : 'none',
                      border:'none', fontSize:'0.75rem', letterSpacing:'2px', cursor:'pointer',
                      fontFamily:'Tajawal,sans-serif',
                      fontWeight: sort===o.key ? 700 : 400,
                      color: sort===o.key ? gold : text,
                    }}>
                      {o.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div style={{ display:'grid', gridTemplateColumns:`repeat(${grid},1fr)`, gap:'1.5rem' }}>
          {filtered.map(p => <PCard key={p.id} p={p} grid={grid} isDark={isDark} />)}
        </div>

      </div>
    </section>
  )
}