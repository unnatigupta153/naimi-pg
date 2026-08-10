import { useState } from 'react'

const links = [
  { href: '#about', label: 'About' },
  { href: '#rooms', label: 'Rooms' },
  { href: '#facilities', label: 'Facilities' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#nearby', label: 'Nearby' },
  { href: '#faq', label: 'FAQs' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-40 bg-sand-50/90 backdrop-blur border-b border-verandah-900/10">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-5 py-3">
        <a href="#home" className="font-display text-xl text-verandah-900 tracking-tight">
          Naimi <span className="text-brass-500">PG</span>
        </a>
        <ul className="hidden md:flex items-center gap-7 font-body text-sm text-ink/80">
          {links.map(l => (
            <li key={l.href}>
              <a href={l.href} className="hover:text-brass-600 transition-colors">{l.label}</a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="hidden md:inline-block bg-verandah-900 text-sand-50 text-sm font-medium px-4 py-2 rounded-full hover:bg-brass-500 transition-colors"
        >
          Book a Visit
        </a>
        <button
          className="md:hidden text-verandah-900"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
      </nav>
      {open && (
        <ul className="md:hidden flex flex-col gap-1 px-5 pb-4 font-body text-sm">
          {links.map(l => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)} className="block py-2 text-ink/80">{l.label}</a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
