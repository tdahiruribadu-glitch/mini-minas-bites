import Link from 'next/link'
import React from 'react'

type Props = {
  product: any
}

export default function ProductCard({ product }: Props) {
  const img = product.images?.[0]?.url ?? 'https://images.unsplash.com/photo-1548736958-9a8aa2f803bb?w=600&q=60'
  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden">
      <Link href={`/product/${product.slug}`}>
        <img src={img} alt={product.name} className="w-full h-44 object-cover" />
      </Link>
      <div className="p-4">
        <h3 className="text-sm font-semibold">{product.name}</h3>
        <p className="text-xs text-gray-500 mt-1">₦{(product.priceNg ?? product.price)?.toLocaleString()}</p>
      </div>
    </div>
  )
}
