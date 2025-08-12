import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const q = searchParams.get('q') || ''

  const models = await prisma.model.findMany({
    where: q ? {
      OR: [
        { name: { contains: q, mode: 'insensitive' } },
        { Make: { name: { contains: q, mode: 'insensitive' } } }
      ]
    } : {},
    include: { Make: true, media: { where: { isPrimary: true }, take: 1 } },
    take: 50
  })

  return NextResponse.json({ models })
}
