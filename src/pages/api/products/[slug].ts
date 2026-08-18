import prisma from '../../../../lib/prisma'
import type { NextApiRequest, NextApiResponse } from 'next'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { slug } = req.query
  if (!slug) return res.status(400).json({ error: 'Missing slug' })
  try {
    const product = await prisma.product.findUnique({ where: { slug: String(slug) }, include: { images: true } })
    if (!product) return res.status(404).json({ error: 'Not found' })
    res.status(200).json({ product })
  } catch (e) {
    console.error(e)
    res.status(500).json({ error: 'Server error' })
  }
}
