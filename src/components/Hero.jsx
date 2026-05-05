import { LogoMark } from './Logo.jsx'
import { ArrowRight, WhatsAppIcon } from './Icons.jsx'

export default function Hero() {
  return (
    <section className="px-6 pt-20 pb-16 bg-gradient-to-b from-cream to-white relative overflow-hidden">
      <div className="max-w-[1100px] mx-auto grid md:grid-cols-[1.2fr_1fr] gap-12 items-center">
        <div>
          <span className="inline-flex items-center gap-2 bg-gold-soft text-ink px-3.5 py-1.5 rounded-full text-[0.85rem] font-medium mb-6">
            <span className="w-1.5 h-1.5 bg-gold rounded-full" /> Trusted spare parts since 2026
          </span>
          <h1 className="mb-5">Quality car parts.<br /><em className="italic text-gold font-medium">Honest service.</em></h1>
          <p className="text-[1.1rem] text-muted mb-8 max-w-[480px]">We supply genuine spare parts for Toyota, Honda, Peugeot and Mercedes-Benz — sourced carefully, sold honestly. Based in Sharada, Kano. Serving customers across Nigeria and beyond.</p>
          <div className="flex gap-4 flex-wrap">
            <a href="#contact" className="btn btn-primary">Find a Part <ArrowRight /></a>
            <a href="https://wa.me/97471951030" className="btn btn-whatsapp"><WhatsAppIcon /> WhatsApp Us</a>
          </div>
        </div>
        <div className="flex justify-center items-center order-first md:order-none">
          <div className="w-full max-w-[380px] bg-white border border-line rounded-[20px] p-10 text-center shadow-[0_20px_60px_rgba(201,164,73,0.15)] relative">
            <LogoMark className="w-[120px] h-[120px] mx-auto mb-6" />
            <h3 className="font-serif text-2xl mb-1">Goldenapple</h3>
            <p className="text-muted text-[0.95rem]">International Ventures</p>
            <span className="inline-block bg-gold-soft text-gold text-xs font-semibold px-3 py-1 rounded-full mt-4 tracking-widest uppercase">Quality You Can Trust</span>
          </div>
        </div>
      </div>
    </section>
  )
}
