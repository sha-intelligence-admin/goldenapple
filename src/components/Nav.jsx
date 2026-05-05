import { useState } from 'react'
import { Brand } from './Logo.jsx'

const links = [
  { href: '#about', label: 'About' },
  { href: '#parts', label: 'Parts' },
  { href: '#cars', label: 'Brands' },
  { href: '#how', label: 'How It Works' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)
  return (
    <nav className="bg-white border-b border-line sticky top-0 z-50">
      <div className="max-w-[1100px] mx-auto px-6 py-4 flex justify-between items-center relative">
        <Brand />
        <ul className={`${open ? 'flex' : 'hidden'} md:flex gap-8 items-center list-none absolute md:static top-full left-0 right-0 bg-white flex-col md:flex-row p-6 md:p-0 border-b md:border-0 border-line shadow-md md:shadow-none`}>
          {links.map(l => (
            <li key={l.href}><a href={l.href} className="text-[0.95rem] text-text font-medium hover:text-gold transition-colors" onClick={() => setOpen(false)}>{l.label}</a></li>
          ))}
          <li><a href="#contact" className="px-5 py-2.5 bg-gold text-white rounded-lg font-semibold text-sm hover:bg-gold-light transition-colors" onClick={() => setOpen(false)}>Contact Us</a></li>
        </ul>
        <button className="md:hidden p-2" onClick={() => setOpen(o => !o)} aria-label="Menu">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
        </button>
      </div>
    </nav>
  )
}
