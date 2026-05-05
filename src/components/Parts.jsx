const parts = [
  { name: 'Headlights', meta: 'All models', svg: <><path d="M8 24c0-8 7-14 16-14s16 6 16 14"/><path d="M14 24h20M16 30h16"/><circle cx="24" cy="24" r="3"/></> },
  { name: 'Car Seats', meta: 'Leather & fabric', svg: <><path d="M14 14h20v8H14zM12 22h24v18H12z"/><path d="M18 30h12"/></> },
  { name: 'Car Keys', meta: 'Smart & remote', svg: <><circle cx="18" cy="24" r="6"/><path d="M24 24h16M34 20v8M28 22v4"/></> },
  { name: 'Security Alarms', meta: 'Two-way systems', svg: <><path d="M24 8l12 6v10c0 8-5 14-12 16-7-2-12-8-12-16V14z"/><path d="M20 24l3 3 6-6"/></> },
  { name: 'Car Logos', meta: 'Original badges', svg: <><circle cx="24" cy="24" r="14"/><path d="M24 14v10l7 4"/></> },
  { name: 'Wipers', meta: 'All sizes', svg: <><path d="M8 32l8-16 4 4 8-12 4 6 8-4"/><path d="M8 36h32"/></> },
  { name: 'GPS Trackers', meta: 'Real-time', svg: <><circle cx="24" cy="24" r="14"/><path d="M24 14v6M24 28v6M14 24h6M28 24h6"/><circle cx="24" cy="24" r="2" fill="currentColor"/></> },
  { name: 'Car Rims', meta: 'Alloy & forged', svg: <><circle cx="24" cy="24" r="16"/><circle cx="24" cy="24" r="6"/><path d="M24 8v8M24 32v8M8 24h8M32 24h8"/></> },
]

export default function Parts() {
  return (
    <section id="parts" className="bg-white py-20 px-6">
      <div className="text-center max-w-[680px] mx-auto mb-12">
        <span className="section-label">Our Parts</span>
        <h2 className="mb-4">Everything you need <em className="italic text-gold font-medium">under one roof</em></h2>
        <p className="text-muted text-[1.05rem]">Browse the parts we stock. Don't see what you need? Just message us — we likely have it or can get it for you.</p>
      </div>
      <div className="max-w-[1100px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-5">
        {parts.map(p => (
          <div key={p.name} className="bg-white border border-line rounded-2xl p-7 px-5 text-center transition-all cursor-pointer hover:border-gold hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(201,164,73,0.1)]">
            <div className="w-13 h-13 bg-gold-soft rounded-xl flex items-center justify-center mx-auto mb-4 text-gold" style={{ width: 52, height: 52 }}>
              <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" className="w-7 h-7">{p.svg}</svg>
            </div>
            <div className="font-semibold text-ink mb-1">{p.name}</div>
            <div className="text-[0.82rem] text-muted">{p.meta}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
