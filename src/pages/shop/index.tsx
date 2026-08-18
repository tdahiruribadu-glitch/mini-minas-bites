import React, { useEffect, useState } from 'react'
import ProductGrid from '../../components/ProductGrid'

export default function ShopPage({ params }: any) {
  const [products, setProducts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/products')
      .then((res) => res.json())
      .then((data) => setProducts(data.products ?? []))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Shop</h1>
      {loading ? (
        <p>Loading products...</p>
      ) : (
        <ProductGrid products={products} />
      )}
    </div>
  )
}
