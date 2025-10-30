export function PartnersSection() {
  const partners = [
    { name: "Yamaha Marine", logo: "/yamaha-marine-logo.jpg" },
    { name: "Volvo Penta", logo: "/volvo-penta-logo.jpg" },
    { name: "Garmin", logo: "/garmin-logo.png" },
    { name: "BR Marinas", logo: "/marina-logo.png" },
  ]

  return (
    <section className="py-12 bg-card border-y border-border">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap items-center justify-center gap-12 md:gap-16 opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500">
          {partners.map((partner) => (
            <img
              key={partner.name}
              src={partner.logo || "/placeholder.svg"}
              alt={partner.name}
              className="h-12 w-auto object-contain"
            />
          ))}
        </div>
      </div>
    </section>
  )
}
