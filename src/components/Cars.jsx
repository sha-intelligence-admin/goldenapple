const cars = [
  ['01', 'Toyota', 'Hilux, Camry, Corolla, Land Cruiser and more.'],
  ['02', 'Honda', 'Accord, Civic, CR-V, Pilot and more.'],
  ['03', 'Peugeot', '301, 508, 3008, 5008 and more.'],
  ['04', 'Mercedes-Benz', 'C-Class, E-Class, GLE, S-Class and more.'],
]

export default function Cars() {
  return (
    <section id="cars" className="bg-cream py-20 px-6">
      <div className="text-center max-w-[680px] mx-auto mb-12">
        <span className="section-label">Brands We Stock</span>
        <h2 className="mb-4">Parts for the cars <em className="italic text-gold font-medium">Nigerians drive</em></h2>
        <p className="text-muted text-[1.05rem]">We focus on the four most common car brands on the road, so we know them inside and out.</p>
      </div>
      <div className="max-w-[1100px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
        {cars.map(([n, name, desc]) => (
          <div key={n} className="bg-white rounded-2xl p-8 px-6 text-center border border-line transition-all hover:border-gold hover:shadow-[0_10px_30px_rgba(201,164,73,0.1)]">
            <div className="font-serif text-[0.9rem] text-gold font-medium mb-2">{n}</div>
            <div className="font-serif text-2xl font-semibold text-ink mb-2">{name}</div>
            <p className="text-[0.9rem] text-muted">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
