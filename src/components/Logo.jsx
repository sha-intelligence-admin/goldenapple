export function LogoDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      <defs>
        <linearGradient id="gGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#e6c068" />
          <stop offset="100%" stopColor="#c9a449" />
        </linearGradient>
        <symbol id="logo-mark" viewBox="0 0 100 100">
          <path d="M52 12 C52 12, 46 16, 43 18 L43 14 Q43 10, 47 9 Q51 8, 52 12 Z" fill="url(#gGrad)" />
          <path d="M22 38 Q22 24, 38 24 Q44 24, 50 28 Q56 24, 62 24 Q78 24, 78 38 L78 58 Q78 80, 50 92 Q22 80, 22 58 Z"
            fill="none" stroke="url(#gGrad)" strokeWidth="3" strokeLinejoin="round" />
          <text x="50" y="64" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="32" fontWeight="600" fill="url(#gGrad)">GA</text>
        </symbol>
      </defs>
    </svg>
  )
}

export function LogoMark({ className = 'w-9 h-9' }) {
  return (
    <svg className={className} viewBox="0 0 100 100"><use href="#logo-mark" /></svg>
  )
}

export function Brand() {
  return (
    <a href="#" className="flex items-center gap-2.5">
      <LogoMark />
      <span className="font-serif text-xl font-semibold text-ink">
        Golden<span className="text-gold">·</span>apple
      </span>
    </a>
  )
}
