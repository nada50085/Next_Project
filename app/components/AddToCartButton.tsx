'use client'

import { useCart } from '../context/CartContext'

type Product = {
  id: number
  title: string
  price: number
  thumbnail: string
}

export default function AddToCartButton({ product }: { product: Product }) {
  const { addToCart } = useCart()

  return (
    <button
      onClick={() => addToCart(product)}
      className="w-full mt-4 bg-[#2a2520] text-white text-sm font-medium py-2.5 rounded-xl hover:bg-[#3a3530] transition-colors"
    >
      Add to Cart
    </button>
  )
}