import prisma from '../../../lib/prisma'
import type { NextApiRequest, NextApiResponse } from 'next'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const products = await prisma.product.findMany({
      include: { images: true, category: true }
    })
    res.status(200).json({ products })
  } catch (error) {
    console.error('Prisma error', error)
    // Fallback sample data if no DB
    const sample = [
      {
        id: 'sample-1',
        name: "6-inch Celebration Cake",
        slug: '6-inch-celebration-cake',
        description: 'Perfect for small celebrations',
        priceNg: 25000,
        available: true,
        images: [{ url: 'https://images.unsplash.com/photo-1548736958-9a8aa2f803bb?w=600&q=60' }]
      }
    ]
    res.status(200).json({ products: sample })
  }
}
