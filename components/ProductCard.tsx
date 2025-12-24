'use client'

import Link from 'next/link'
import { ShoppingCart } from 'lucide-react'
import Image from 'next/image'
import { useCart } from '@/context/CartContext'

interface ProductCardProps {
  id: string
  name: string
  price: number
  image: string
  category: string
}

export default function ProductCard({ id, name, price, image, category }: ProductCardProps) {
  const { addToCart } = useCart()
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden group hover:shadow-xl transition-shadow duration-300">
      <Link href={`/products/${id}`}>
        <div className="relative h-64 bg-cream-100 overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center text-brown-400 text-sm">
            {name}
          </div>
          {/* Placeholder for actual images */}
          <div className="absolute inset-0 bg-gradient-to-br from-cream-200 to-brown-200 opacity-50"></div>
        </div>
      </Link>
      
      <div className="p-4">
        <Link href={`/products/${id}`}>
          <h3 className="text-lg font-semibold text-brown-900 mb-1 group-hover:text-orange-500 transition-colors">
            {name}
          </h3>
        </Link>
        <p className="text-sm text-brown-600 capitalize mb-3">{category}</p>
        
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-brown-900">${price.toFixed(2)}</span>
          <button 
            className="bg-orange-500 hover:bg-orange-600 text-white p-2 rounded-lg transition-colors"
            onClick={() => {
              addToCart({ id, name, price, image, category })
            }}
          >
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  )
}

