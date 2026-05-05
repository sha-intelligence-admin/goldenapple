import { WhatsAppIcon } from './Icons.jsx'

export default function WhatsAppFloat() {
  return (
    <a href="https://wa.me/97471951030" aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-[0_8px_25px_rgba(37,211,102,0.4)] z-[60] transition-transform hover:scale-110 text-white">
      <WhatsAppIcon className="w-7 h-7" />
    </a>
  )
}
