import { Brand } from './Logo.jsx'

export default function Footer() {
  return (
    <footer className="bg-white border-t border-line pt-12 pb-6 px-6">
      <div className="max-w-[1100px] mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-[2fr_1fr_1fr_1fr] gap-10 pb-10 border-b border-line mb-6">
          <div className="col-span-2 md:col-span-1">
            <Brand />
            <p className="text-muted mt-4 max-w-[300px] text-[0.95rem]">Quality car parts and honest service. Toyota, Honda, Peugeot, and Mercedes-Benz spare parts in Nigeria.</p>
          </div>
          <FooterCol title="Quick Links" items={[
            ['About Us', '#about'], ['Our Parts', '#parts'], ['How It Works', '#how'], ['Contact', '#contact'],
          ]} />
          <FooterCol title="Contact" items={[
            ['+234 814 519 6908', 'tel:+2348145196908'],
            ['WhatsApp', 'https://wa.me/97471951030'],
            ['Email Us', 'mailto:goldenappleinternationalltd01@gmail.com'],
          ]} />
          <FooterCol title="Follow" items={[
            ['Instagram', 'https://instagram.com/goldenappleventures'],
            ['Facebook', '#'], ['TikTok', '#'],
          ]} />
        </div>
        <div className="flex flex-col md:flex-row justify-between text-[0.85rem] text-muted gap-2 text-center md:text-left">
          <div>© 2026 Goldenapple International Ventures. All rights reserved.</div>
          <div>Made with care in Sharada, Kano</div>
        </div>
      </div>
    </footer>
  )
}

function FooterCol({ title, items }) {
  return (
    <div>
      <h4 className="text-[0.85rem] text-ink font-semibold uppercase tracking-[0.1em] mb-4">{title}</h4>
      <ul className="space-y-2.5">
        {items.map(([label, href]) => (
          <li key={label}><a href={href} className="text-muted text-[0.95rem] hover:text-gold transition-colors">{label}</a></li>
        ))}
      </ul>
    </div>
  )
}
