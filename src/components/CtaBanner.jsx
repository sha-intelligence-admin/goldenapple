import { WhatsAppIcon, PhoneIconLg } from './Icons.jsx'

export default function CtaBanner() {
  return (
    <section className="bg-ink text-white py-16 px-6 text-center relative overflow-hidden">
      <div className="absolute inset-0" style={{ background: 'radial-gradient(circle at 70% 50%, rgba(201,164,73,0.15), transparent 60%)' }} />
      <div className="max-w-[680px] mx-auto relative">
        <h2 className="text-white mb-4">Need a part <em className="italic text-gold-light font-medium">today?</em></h2>
        <p className="text-white/75 mb-8 text-[1.1rem]">Reach us on WhatsApp for the fastest response. We're ready to help.</p>
        <div className="flex gap-4 justify-center flex-wrap">
          <a href="https://wa.me/97471951030" className="btn btn-whatsapp"><WhatsAppIcon /> Chat on WhatsApp</a>
          <a href="tel:+2348145196908" className="btn bg-transparent text-white border-[1.5px] border-white/30 hover:border-gold hover:text-gold"><PhoneIconLg /> Call Us</a>
        </div>
      </div>
    </section>
  )
}
