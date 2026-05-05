const steps = [
  ['1', 'Tell us what you need', "Send us the car make, model, year, and the part you're looking for. WhatsApp is fastest."],
  ['2', 'Get a quick quote', "We'll confirm availability and send you a clear price within 24 hours. No surprises."],
  ['3', 'Pickup or delivery', 'Pick up at our shop in Sharada, or we ship to anywhere in Nigeria.'],
]

export default function How() {
  return (
    <section id="how" className="bg-white py-20 px-6">
      <div className="text-center max-w-[680px] mx-auto mb-12">
        <span className="section-label">How It Works</span>
        <h2 className="mb-4">Getting your part is <em className="italic text-gold font-medium">simple</em></h2>
        <p className="text-muted text-[1.05rem]">Three easy steps. No stress.</p>
      </div>
      <div className="max-w-[1100px] mx-auto grid md:grid-cols-3 gap-8">
        {steps.map(([n, t, d]) => (
          <div key={n} className="text-center p-8 px-4">
            <div className="w-14 h-14 bg-gold text-white rounded-full flex items-center justify-center font-serif text-2xl font-semibold mx-auto mb-5">{n}</div>
            <h3 className="font-serif text-[1.3rem] mb-2">{t}</h3>
            <p className="text-muted">{d}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
