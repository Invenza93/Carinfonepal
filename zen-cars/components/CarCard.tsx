import Link from 'next/link'

export default function CarCard({ m }: { m: any }) {
  const img = m.media?.[0]?.thumbnail || '/fallbacks/placeholder.jpg'
  return (
    <Link href={`/cars/${m.slug}`} className="group block rounded-xl border border-brand-line p-4 hover:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue">
      <div className="aspect-[16/9] w-full overflow-hidden rounded-lg border border-brand-line">
        <img src={img} alt={`${m.Make.name} ${m.name}`} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]" />
      </div>
      <div className="mt-3">
        <h3 className="font-serif text-xl text-brand-ink">{m.Make.name} <span className="text-brand-blue">{m.name}</span></h3>
        <p className="text-sm text-brand-slate">Evidence‑based specs • Reviewed quarterly</p>
      </div>
    </Link>
  )
}
