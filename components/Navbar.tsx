'use client'

import { useStore } from '@/store/useStore'

const NAV_LINKS = [
  { label: 'Men',   href: '#men'   },
  { label: 'Women', href: '#women' },
  { label: 'Kids',  href: '#kids'  },
  { label: 'Sale',  href: '#sale'  },
] as const

export default function Navbar() {
  const { isDark, toggleTheme, openSide, cartCount } = useStore()
  const sideOpen = useStore((s) => s.sideOpen)

  const iconBtn = `p-2 transition-colors cursor-pointer ${
    isDark ? 'text-gray-400 hover:text-[#C9A84C]' : 'text-gray-500 hover:text-[#C9A84C]'
  }`

  return (
    <>
      {/* Sidebar overlay */}
      <div
        onClick={() => useStore.getState().closeSide()}
        className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 ${
          sideOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      />

      <nav className={`sticky top-0 z-50 border-b border-white/10 ${isDark ? 'bg-[#111111]' : 'bg-white border-black/10'}`}>
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">

          {/* Hamburger */}
          <button onClick={openSide} className="flex flex-col gap-[5px] p-1 cursor-pointer" aria-label="Menu">
            {[0, 1, 2].map((i) => (
              <span key={i} className="w-6 h-[1.5px] block bg-[#C9A84C]" />
            ))}
          </button>

          {/* Logo */}
          <div className="flex flex-col leading-tight">
            <span className="font-playfair text-xl font-semibold tracking-[3px] text-[#C9A84C]">ZARVAAJ</span>
            <span className={`text-[9px] tracking-[4px] ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
              LUXURY FASHION
            </span>
          </div>

          {/* Desktop nav links */}
          <ul className="hidden md:flex gap-8 list-none">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  className={`nav-link transition-colors duration-200 hover:text-[#C9A84C] ${
                    isDark ? 'text-gray-300' : 'text-gray-700'
                  }`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          {/* Right actions */}
          <div className="flex items-center gap-2">

            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              className={`text-xs px-3 py-1 rounded-full border transition-all duration-200 cursor-pointer ${
                isDark
                  ? 'border-white/20 text-gray-400 hover:border-[#C9A84C] hover:text-[#C9A84C]'
                  : 'border-black/20 text-gray-500 hover:border-[#C9A84C] hover:text-[#C9A84C]'
              }`}
            >
              {isDark ? '☀ Light' : '🌙 Dark'}
            </button>

            {/* Search */}
            <button className={iconBtn} aria-label="Search">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
              </svg>
            </button>

            {/* Cart */}
            <button className={`${iconBtn} relative`} aria-label="Cart">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" strokeWidth={1.5} />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              {cartCount() > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#C9A84C] text-black text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                  {cartCount()}
                </span>
              )}
            </button>

            {/* Login */}
            <button className={iconBtn} aria-label="Login">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" strokeWidth={1.5} />
              </svg>
            </button>

          </div>
        </div>
      </nav>
    </>
  )
}