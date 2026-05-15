'use client'

import { useStore } from '@/store/useStore'

const links = [
  { label: 'Home',    href: '/'        },
  { label: 'Men',     href: '#men'     },
  { label: 'Women',   href: '#women'   },
  { label: 'Kids',    href: '#kids'    },
  { label: 'Sale',    href: '#sale'    },
  { label: 'Contact', href: '#contact' },
]

export default function SideMenu() {
  const { isDark, sideOpen, closeSide } = useStore()
  const d = isDark

  return (
    <div className={`
      fixed top-0 left-0 border-r z-50 h-full w-72
      transition-transform duration-300 ease-in-out
      ${sideOpen ? 'translate-x-0' : '-translate-x-full'}
      ${d ? 'bg-[#111111] border-white/10' : 'bg-white border-black/10'}
    `}>

      {/* Top */}
      <div className={`flex items-center justify-between p-6 border-b ${d ? 'border-white/10' : 'border-black/10'}`}>
        <div>
          <div className="font-playfair text-lg tracking-[3px] text-[#C9A84C]">ZARVAAJ</div>
          <div className={`text-[9px] tracking-[3px] mt-1 ${d ? 'text-gray-500' : 'text-gray-400'}`}>
            LUXURY FASHION
          </div>
        </div>
        <button onClick={closeSide} className={`text-xl cursor-pointer transition-colors ${d ? 'text-gray-400 hover:text-[#C9A84C]' : 'text-gray-500 hover:text-[#C9A84C]'}`}>
          ✕
        </button>
      </div>

      {/* Nav Links */}
      <ul className="list-none p-6 flex flex-col gap-1">
        {links.map(({ label, href }) => (
          <li key={href}>
            <a href={href} onClick={closeSide} className={`
              flex items-center justify-between py-3 px-2 text-sm tracking-widest border-b
              transition-colors duration-200
              ${d ? 'border-white/10 text-gray-300 hover:text-[#C9A84C]' : 'border-black/10 text-gray-600 hover:text-[#C9A84C]'}
            `}>
              <span>{label}</span>
              <span className="text-[#C9A84C] text-xs">›</span>
            </a>
          </li>
        ))}
      </ul>

      {/* Divider */}
      <div className={`mx-6 border-t ${d ? 'border-white/10' : 'border-black/10'}`} />

      {/* Theme Button */}
      <div className="p-6">
        <button
          onClick={() => useStore.getState().toggleTheme()}
          className={`
            w-full py-2 text-sm tracking-widest border transition-all duration-200 cursor-pointer
            ${d ? 'border-white/20 text-gray-400 hover:border-[#C9A84C] hover:text-[#C9A84C]' : 'border-black/20 text-gray-500 hover:border-[#C9A84C] hover:text-[#C9A84C]'}
          `}
        >
          {d ? '☀ Light Mode' : '🌙 Dark Mode'}
        </button>
      </div>

      {/* Bottom */}
      <div className={`absolute bottom-6 left-0 right-0 text-center text-xs ${d ? 'text-gray-600' : 'text-gray-400'}`}>
        © 2025 Zarvaaj — Lahore, Pakistan
      </div>

    </div>
  )
}