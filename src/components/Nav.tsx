import { useEffect, useState } from 'react'
import { FaArrowRight } from 'react-icons/fa6'

const links = [
  { href: '#story', label: 'Our story' },
  { href: '#mission', label: 'Our mission' },
  { href: '#locations', label: 'Locations' },
]

function Nav() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState(() => window.location.hash || '#story')

  const closeMenu = () => setMenuOpen(false)

  // Keeps the dark pill on whichever section link was last used
  useEffect(() => {
    const onHashChange = () => setActive(window.location.hash || '#story')
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  return (
    <header
      className="fixed inset-x-3 top-3 z-50 mx-auto max-w-[1180px]"
      onKeyDown={(e) => e.key === 'Escape' && closeMenu()}
    >
      <div className="flex items-center justify-between gap-4 rounded-full border border-white/60 bg-[#f1ebe2]/90 py-2 pr-2 pl-3 text-[#2b2925] shadow-[0_12px_35px_#0003] backdrop-blur-md">
        <a className="flex items-center gap-3" href="#story" aria-label="Rise and Revival home" onClick={closeMenu}>
          <img src="/logo.jpeg" alt="" className="size-11 rounded-full object-cover" />
          <span className="flex flex-col leading-tight">
            <strong className="text-xs tracking-[0.25em] sm:text-sm">RISE &amp; REVIVAL</strong>
            <small className="text-[10px] tracking-[0.35em] text-[#8a5a36] uppercase">Ministry</small>
          </span>
        </a>

        <nav aria-label="Primary navigation" className="flex items-center gap-3">
          <div className="hidden items-center gap-1 rounded-full bg-white/70 p-1.5 shadow-sm md:flex">
            {links.slice(0, 2).map((link) => (
              <a
                key={link.href}
                href={link.href}
                aria-current={active === link.href ? 'location' : undefined}
                className={`rounded-full px-5 py-2.5 text-sm transition duration-300 ${
                  active === link.href ? 'bg-[#2b2925] text-white' : 'hover:bg-[#2b2925]/10'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          <a
            href="#locations"
            aria-current={active === '#locations' ? 'location' : undefined}
            className="group hidden items-center gap-5 rounded-full bg-[#2b2925] py-1.5 pr-1.5 pl-6 text-sm text-white md:flex"
          >
            Locations
            <span className="grid size-9 place-items-center rounded-full bg-white text-[#2b2925]">
              <FaArrowRight aria-hidden className="transition duration-300 group-hover:-rotate-45" />
            </span>
          </a>

          <button
            type="button"
            className="relative size-11 cursor-pointer rounded-full bg-[#2b2925] md:hidden"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className={`absolute left-3 h-0.5 w-5 bg-white transition-all ${menuOpen ? 'top-[21px] rotate-45' : 'top-[17px]'}`} />
            <span className={`absolute left-3 h-0.5 w-5 bg-white transition-all ${menuOpen ? 'top-[21px] -rotate-45' : 'top-[25px]'}`} />
          </button>
        </nav>
      </div>

      <div
        id="mobile-navigation"
        className={`mt-2 flex flex-col gap-1 rounded-3xl bg-[#f1ebe2] p-3 text-[#2b2925] shadow-xl transition duration-300 md:hidden ${
          menuOpen ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'
        }`}
      >
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={closeMenu}
            className={`rounded-full px-5 py-3 ${active === link.href ? 'bg-[#2b2925] text-white' : ''}`}
          >
            {link.label}
          </a>
        ))}
      </div>
    </header>
  )
}

export default Nav