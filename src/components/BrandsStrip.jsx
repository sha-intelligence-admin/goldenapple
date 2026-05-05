const brands = ['Toyota', 'Honda', 'Peugeot', 'Mercedes-Benz']

export default function BrandsStrip() {
  return (
    <div className="px-6 py-10 bg-ink text-white text-center">
      <div className="max-w-[1100px] mx-auto flex flex-wrap justify-center items-center gap-y-6 gap-x-12">
        <span className="text-[0.85rem] text-gold font-medium uppercase tracking-[0.15em]">We stock parts for</span>
        {brands.map(b => (
          <span key={b} className="font-serif text-[1.4rem] font-medium opacity-85">{b}</span>
        ))}
      </div>
    </div>
  )
}
