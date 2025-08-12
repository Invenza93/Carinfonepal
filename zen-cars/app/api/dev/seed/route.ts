import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function POST() {
  const make = await prisma.make.upsert({
    where: { name: 'Honda' },
    create: { name: 'Honda', country: 'Japan' },
    update: {}
  })
  const model = await prisma.model.upsert({
    where: { slug: 'honda-civic' },
    create: { slug: 'honda-civic', name: 'Civic', makeId: make.id },
    update: {}
  })
  await prisma.media.upsert({
    where: { id: 'seed-honda-civic-img' },
    create: {
      id: 'seed-honda-civic-img',
      modelId: model.id,
      type: 'IMAGE',
      url: '/fallbacks/placeholder.jpg',
      isPrimary: true
    },
    update: {}
  })
  return NextResponse.json({ ok: true })
}
