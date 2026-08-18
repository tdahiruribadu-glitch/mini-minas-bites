import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/router'

export default function ProductPage() {
  const router = useRouter()
  const { slug } = router.query
  const [product, setProduct] = useState<any>(null)

  useEffect(() => {
    if (!slug) return
    fetch(`/api/products/${slug}`)
      .then((res) => res.json())
      .then((data) => setProduct(data.product))
  }, [slug])

  if (!product) return <p>Loading...</p>

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="md:col-span-2">
        <img src={product.images?.[0]?.url ?? 'https://images.unsplash.com/photo-1548736958-9a8aa2f803bb?w=1200&q=80'} alt={product.name} className="w-full h-96 object-cover rounded" />
      </div>
      <div>
        <h1 className="text-2xl font-bold">{product.name}</h1>
        <p className="text-gray-600 mt-2">₦{product.priceNg?.toLocaleString()}</p>
        <p className="mt-4 text-gray-700">{product.description}</p>
        <div className="mt-4">
          <label className="block text-sm">Quantity</label>
          <input type="number" defaultValue={1} min={1} className="w-24 border rounded p-1 mt-1" />
        </div>
        <div className="mt-6 flex gap-3">
          <button className="bg-royal text-cream px-4 py-2 rounded">Add to Cart</button>
          <button className="border border-gray-300 px-4 py-2 rounded">Buy Now</button>
        </div>
      </div>
    </div>
  )
}
