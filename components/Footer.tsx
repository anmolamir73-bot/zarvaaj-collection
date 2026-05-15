'use client'

import { useStore } from '@/store/useStore'

const NAV_LINKS = [
  { label: 'Home',   href: '/'       },
  { label: 'Men',    href: '#men'    },
  { label: 'Women',  href: '#women'  },
  { label: 'Kids',   href: '#kids'   },
  { label: 'Sale',   href: '#sale'   },
]

const CONTACTS = [
  { icon: '📍', text: 'Lahore, Pakistan'     },
  { icon: '📞', text: '+92 300 0000000'      },
  { icon: '✉️', text: 'info@zarvaaj.com'     },
  { icon: '🕐', text: 'Mon–Sat, 10am–8pm'   },
]

const SOCIALS = [
  { label: 'Facebook',  icon: 'f'  },
  { label: 'Instagram', icon: '📷' },
  { label: 'WhatsApp',  icon: '💬' },
]

export default function Footer() {
  const { isDark } = useStore()
  const d = isDark

  const link = `text-sm text-gray-500 hover:text-[#C9A84C] transition-colors duration-200 block py-1`
  const social = `w-10 h-10 border flex items-center justify-center text-sm transition-all duration-200 cursor-pointer hover:border-[#C9A84C] hover:text-[#C9A84C] ${d ? 'border-white/20 text-gray-400' : 'border-black/20 text-gray-500'}`

  return (
    <footer id="contact" className={`border-t mt-auto ${d ? 'bg-[#111111] border-white/10' : 'bg-white border-black/10'}`}>

      {/* Main Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <div className="grid gap-10 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 text-left">

          {/* Brand */}
          <div className="sm:col-span-2 md:col-span-1">
            <div className="font-playfair text-2xl tracking-[3px] text-[#C9A84C] mb-1">ZARVAAJ</div>
            <div className={`text-[10px] tracking-[4px] mb-3 ${d ? 'text-gray-600' : 'text-gray-400'}`}>
              LUXURY FASHION
            </div>
            <div className="h-px w-10 bg-[#C9A84C]/40 mb-4" />
            <p className="text-sm leading-relaxed max-w-xs text-gray-500">
              Premium luxury fashion for everyone. Quality you can feel, style you can trust.
            </p>
            <div className="flex gap-3 mt-6">
              {SOCIALS.map((s) => (
                <button key={s.label} aria-label={s.label} className={social}>
                  {s.icon}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <div className="text-xs tracking-[3px] text-[#C9A84C] mb-5 uppercase">Quick Links</div>
            <ul className="list-none flex flex-col">
              {NAV_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <a href={href} className={link}>{label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <div className="text-xs tracking-[3px] text-[#C9A84C] mb-5 uppercase">Contact Us</div>
            <ul className="list-none flex flex-col gap-4">
              {CONTACTS.map((c, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-gray-500">
                  <span className="text-base leading-snug">{c.icon}</span>
                  <span className="leading-snug">{c.text}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>

      {/* Divider */}
      <div className={`border-t ${d ? 'border-white/10' : 'border-black/10'}`} />

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
        <span className={`text-xs ${d ? 'text-gray-600' : 'text-gray-400'}`}>
          © 2025 Zarvaaj Luxury Fashion — All Rights Reserved
        </span>
        <span className="text-xs text-[#C9A84C]">Lahore, Pakistan</span>
      </div>

    </footer>
  )
}