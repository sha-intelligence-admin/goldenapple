import { useState } from 'react'
import { ArrowRight, PinIcon, PhoneIconLg, WhatsAppIcon, MailIcon, ClockIcon } from './Icons.jsx'

const items = [
  { icon: <PinIcon />, label: 'Address', value: <>No. 667, Sharada Phase II<br />Kano, Nigeria</> },
  { icon: <PhoneIconLg />, label: 'Phone', value: <a href="tel:+2348145196908" className="hover:text-gold">+234 814 519 6908</a> },
  { icon: <WhatsAppIcon className="w-5 h-5" />, label: 'WhatsApp', value: <a href="https://wa.me/97471951030" className="hover:text-gold">+974 7195 1030</a> },
  { icon: <MailIcon />, label: 'Email', value: <a href="mailto:goldenappleinternationalltd01@gmail.com" className="hover:text-gold text-[0.95rem]">goldenappleinternationalltd01@gmail.com</a> },
  { icon: <ClockIcon />, label: 'Hours', value: 'Mon–Sat · 8:00 AM – 6:00 PM' },
]

export default function Contact() {
  const [sent, setSent] = useState(false)
  return (
    <section id="contact" className="bg-cream py-20 px-6">
      <div className="max-w-[1100px] mx-auto grid md:grid-cols-2 gap-12">
        <div>
          <span className="section-label">Get In Touch</span>
          <h2 className="mb-4">We're here <em className="italic text-gold font-medium">to help</em></h2>
          <p className="text-muted mb-8 text-[1.05rem]">Visit us at the shop, or reach out anytime. We respond fast.</p>
          <ul className="space-y-6">
            {items.map((it, i) => (
              <li key={i} className="flex gap-4 items-start">
                <div className="w-11 h-11 bg-gold-soft rounded-[10px] flex items-center justify-center flex-shrink-0 text-gold">{it.icon}</div>
                <div>
                  <div className="text-xs text-muted font-medium uppercase tracking-[0.1em] mb-1">{it.label}</div>
                  <div className="font-medium text-ink">{it.value}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white p-8 rounded-2xl border border-line">
          <h3 className="font-serif text-[1.4rem] mb-2">Request a Part</h3>
          <p className="text-muted mb-6 text-[0.95rem]">Fill the form and we'll get back to you within 24 hours.</p>
          <form onSubmit={(e) => { e.preventDefault(); setSent(true) }} className="space-y-4">
            <Field label="Your Name"><input type="text" required placeholder="Enter your name" className={inputCls} /></Field>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Phone"><input type="tel" required placeholder="0801 234 5678" className={inputCls} /></Field>
              <Field label="Car Brand">
                <select className={inputCls}>
                  {['Toyota','Honda','Peugeot','Mercedes-Benz','Other'].map(o => <option key={o}>{o}</option>)}
                </select>
              </Field>
            </div>
            <Field label="Car Model & Year"><input type="text" placeholder="e.g. Hilux 2018" className={inputCls} /></Field>
            <Field label="Part You Need"><textarea placeholder="Tell us what part you need..." className={`${inputCls} min-h-[90px] resize-y`} /></Field>
            <button type="submit" className={`btn w-full justify-center ${sent ? 'bg-[#25D366] text-white' : 'btn-primary'}`}>
              {sent ? 'Sent! We will call you back.' : <>Send Request <ArrowRight /></>}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

const inputCls = 'w-full px-3.5 py-3 border-[1.5px] border-line rounded-lg font-sans text-[0.95rem] bg-white text-ink transition-colors focus:outline-none focus:border-gold'

function Field({ label, children }) {
  return (
    <div>
      <label className="block text-[0.85rem] font-medium text-ink mb-1.5">{label}</label>
      {children}
    </div>
  )
}
