import CarCard from '@/components/CarCard'
import { prisma } from '@/lib/db'

export default async function Home() {
  const models = await prisma.model.findMany({
    include: { Make: true, media: { where: { isPrimary: true }, take: 1 } },
    take: 12
  })

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <section className="mx-auto max-w-3xl text-center mb-10">
        <h1 className="mb-4 font-serif text-3xl tracking-tight">Minimalist car research that respects your attention</h1>
        <p className="mx-auto mb-8 max-w-2xl text-brand-slate">
          No hype. No noise. Just calmly presented evidence: safety, efficiency, reliability, and costs.
        </p>
      </section>

      <section>
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {models.map((m) => (
            <li key={m.id}><CarCard m={m} /></li>
          ))}
        </ul>
        {models.length === 0 && (
          <div className="mx-auto mt-16 max-w-md text-center text-brand-slate">
            <p>No cars yet. Seed the database: <code>POST /api/dev/seed</code></p>
          </div>
        )}
      </section>
    </main>
  )
}
