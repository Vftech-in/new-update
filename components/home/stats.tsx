const stats = [
  { value: '12+', label: 'Solution Areas' },
  { value: '50+', label: 'Technology Partners' },
  { value: '24×7', label: 'Monitoring & Support' },
  { value: '9+', label: 'Industries Served' },
]

export function Stats() {
  return (
    <section className="border-b border-border bg-secondary/40">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-12 sm:px-6 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="font-heading text-3xl font-bold text-primary sm:text-4xl">
              {stat.value}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
