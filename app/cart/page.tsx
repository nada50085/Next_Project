'use client'

import { useCart } from '../context/CartContext'
import Link from 'next/link'

export default function CartPage() {
  const { items, removeFromCart } = useCart()
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <main className="p-8 bg-[#faf9f7] min-h-screen">
      <h1 className="text-2xl font-semibold text-[#2a2520] mb-6 text-center">Your Cart</h1>
      <div className="max-w-xl mx-auto">
        {items.length === 0 ? (
          <div className="bg-white border border-[#e8e3dc] rounded-2xl p-6 text-center">
            <p className="text-[#b0a89e] text-sm">Your cart is empty</p>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {items.map((item) => (
              <div key={item.id}
                className="bg-white border border-[#e8e3dc] rounded-xl p-4 flex items-center gap-4">
                <img src={item.thumbnail} alt={item.title}
                  className="w-14 h-14 rounded-lg object-cover bg-[#f0ece5]" />
                <div className="flex-1">
                  <p className="text-[13px] font-medium text-[#2a2520]">{item.title}</p>
                  <p className="text-[12px] text-[#b0a89e] mt-0.5">x{item.quantity}</p>
                </div>
                <p className="text-[13px] font-semibold text-[#3a8c5c]">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>
                <button onClick={() => removeFromCart(item.id)}
                  className="text-[#b0a89e] hover:text-[#2a2520] text-lg transition-colors">
                  ×
                </button>
              </div>
            ))}

            <div className="bg-white border border-[#e8e3dc] rounded-xl p-4 flex justify-between items-center">
              <p className="text-[13px] font-semibold text-[#2a2520]">Total</p>
              <p className="text-[15px] font-bold text-[#3a8c5c]">${total.toFixed(2)}</p>
            </div>

            {/* ← زرار جديد بس */}
            <Link href="/checkout"
              className="w-full bg-[#2a2520] text-white text-sm font-medium py-3 rounded-xl hover:bg-[#3a3530] transition-colors text-center">
              Proceed to Checkout
            </Link>
          </div>
        )}
      </div>
    </main>
  )
}