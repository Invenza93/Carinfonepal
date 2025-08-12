import { prisma } from '@/lib/db'
import Car3DViewer from '@/components/Car3DViewer'

export default async function CarPage({ params }: { params: { slug: string } }) {
  const model = await prisma.model.findUnique({
    where: { slug: params.slug },
    include: {
      Make: true,
      media: { where: { OR: [{ type: 'MODEL_3D' }, { type: 'IMAGE' }] } },
      generations: { include: { trims: true } }
    }
  })
  if (!model) return <div className="p-8">Not found</div>

  const model3D = model.media.find(m => m.type === 'MODEL_3D')?.url || undefined
  const img = model.media.find(m => m.type === 'IMAGE')?.url || '/fallbacks/placeholder.jpg'

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <header className="mb-6 border-b border-brand-line pb-4">
        <h1 className="font-serif text-3xl">{model.Make.name} <span className="text-brand-blue">{model.name}</span></h1>
        <p className="text-brand-slate">Last reviewed: <span className="text-brand-ink">Q3 2025</span></p>
      </header>

      <section className="mb-10">
        <Car3DViewer glbUrl={model3D} fallbackImg={img} height={420} />
        {model3D ? (
          <p className="mt-3 text-sm text-brand-slate">Tip: Drag to rotate • Scroll to zoom • Double‑tap to reset</p>
        ) : (
          <p className="mt-3 text-sm text-brand-red">3D model not yet available — showing image.</p>
        )}
      </section>

      <section className="prose max-w-none">
        <h2 className="font-serif text-2xl">Methodology</h2>
        <p className="text-brand-ink">Specs compiled from manufacturer data, regulatory filings, and independent tests. Discrepancies are flagged and resolved during quarterly reviews.</p>
      </section>
    </div>
  )
}
