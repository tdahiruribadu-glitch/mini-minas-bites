import Link from 'next/link'
import React from 'react'

export default function Navbar() {
  return (
    <nav className="bg-royal text-cream p-4">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <Link href="/" className="font-bold text-lg">Mini Mina's Bites</Link>
        <div className="hidden md:flex gap-6">
          <Link href="/shop">Shop</Link>
          <Link href="/shop/cakes">Cakes</Link>
          <Link href="/custom-cake">Custom Orders</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/cart" className="bg-gold text-royal px-3 py-1 rounded">Cart</Link>
        </div>
      </div>
    </nav>
  )
}
