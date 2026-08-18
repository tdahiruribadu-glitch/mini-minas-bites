import React from 'react'

export default function CartPage() {
  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Your Cart</h1>
      <div className="bg-white rounded p-4 shadow">
        <p className="text-gray-500">Your cart is empty.</p>
      </div>
    </div>
  )
}
