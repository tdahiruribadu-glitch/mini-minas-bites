import React from 'react'
import Link from 'next/link'

export default function Home() {
  return (
    <div>
      <section className="bg-cream rounded-lg p-6 mb-6">
        <div className="flex flex-col md:flex-row items-center gap-6">
          <div className="flex-1">
            <h1 className="text-3xl md:text-5xl font-bold text-royal">Freshly Baked. Beautifully Made.</h1>
            <p className="mt-4 text-gray-700">Premium cakes, cupcakes, snacks and gourmet treats made for everyday moments and unforgettable celebrations.</p>
            <div className="mt-6 flex gap-4">
              <Link href="/shop" className="bg-royal text-cream px-5 py-3 rounded-md">Shop Our Best Sellers</Link>
              <Link href="/custom-cake" className="border border-royal text-royal px-5 py-3 rounded-md">Customize Your Cake</Link>
            </div>
          </div>
          <div className="w-full md:w-1/2">
            <img src="https://images.unsplash.com/photo-1543322870-5e8678a3d6f6?w=1200&q=80" alt="Bakery hero" className="rounded-lg shadow-lg object-cover w-full h-64" />
          </div>
        </div>
      </section>

      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-4">Best Sellers</h2>
        <div>
          {/* Best sellers grid will be fetched from /api/products */}
          <div id="best-sellers-placeholder" className="text-gray-500">Loading best sellers...</div>
        </div>
      </section>

      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-4">Product Categories</h2>
        <div className="flex gap-4">
          <Link href="/shop/cakes" className="px-4 py-2 bg-white rounded shadow">Cakes</Link>
          <Link href="/shop/cupcakes" className="px-4 py-2 bg-white rounded shadow">Cupcakes</Link>
          <Link href="/shop/snacks" className="px-4 py-2 bg-white rounded shadow">Snacks</Link>
          <Link href="/shop/popcorn" className="px-4 py-2 bg-white rounded shadow">Popcorn</Link>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4">Featured Products</h2>
        <div id="featured-placeholder" className="text-gray-500">Loading featured products...</div>
      </section>
    </div>
  )
}
