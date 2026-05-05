import { Check } from './Icons.jsx'

const points = [
  ['Genuine parts', 'sourced from suppliers we trust.'],
  ['Honest prices', 'what we quote is what you pay.'],
  ['Fast response', 'call or WhatsApp, we reply quickly.'],
  ['Nationwide delivery', 'we ship anywhere in Nigeria.'],
]

const stats = [
  ['4', 'Car brands'],
  ['8+', 'Part categories'],
  ['24h', 'Quote response'],
  ['100%', 'Genuine parts'],
]

export default function About() {
  return (
    <section id="about" className="bg-cream py-20 px-6">
      <div className="max-w-[1100px] mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div>
          <span className="section-label">About Us</span>
          <h2 className="mb-6">Real parts. <em className="italic text-gold font-medium">Real people.</em> Real service.</h2>
          <p className="mb-5 text-[1.05rem]">Goldenapple International Ventures was built on one simple idea — when someone trusts you with their car, you owe them honesty. We supply spare parts for the most popular cars on Nigerian roads, and we treat every customer like family.</p>
          <p className="mb-5 text-[1.05rem]">From a small headlight to a full set of rims, we'll find what you need or tell you straight if we can't. No tricks, no fake parts, no time-wasting.</p>
          <ul className="mt-8 space-y-4">
            {points.map(([k, v]) => (
              <li key={k} className="flex gap-3 items-start">
                <span className="w-6 h-6 bg-gold rounded-full flex-shrink-0 flex items-center justify-center mt-0.5 text-white"><Check /></span>
                <div><strong>{k}</strong> — {v}</div>
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-white rounded-[20px] p-12 px-8 text-center border border-line">
          <div className="grid grid-cols-2 gap-6">
            {stats.map(([n, l]) => (
              <div key={l} className="p-6 bg-cream rounded-xl">
                <div className="font-serif text-[2.5rem] font-semibold text-gold leading-none mb-1.5">{n}</div>
                <div className="text-[0.85rem] text-muted font-medium">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
