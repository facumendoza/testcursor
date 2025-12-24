'use client'

import Link from 'next/link'
import { ShoppingCart, Menu, X, Search } from 'lucide-react'
import { useState } from 'react'
import { useCart } from '@/context/CartContext'

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { getCartCount } = useCart()

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="text-2xl font-bold text-brown-800">
              Rocco & Biscuit
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/products" className="text-brown-700 hover:text-orange-500 font-medium transition-colors">
              Shop All
            </Link>
            <Link href="/products?category=treats" className="text-brown-700 hover:text-orange-500 font-medium transition-colors">
              Treats
            </Link>
            <Link href="/products?category=toys" className="text-brown-700 hover:text-orange-500 font-medium transition-colors">
              Toys
            </Link>
            <Link href="/products?category=gear" className="text-brown-700 hover:text-orange-500 font-medium transition-colors">
              Gear
            </Link>
          </div>

          {/* Right Side Icons */}
          <div className="flex items-center space-x-4">
            <button className="text-brown-700 hover:text-orange-500 transition-colors hidden md:block">
              <Search className="w-6 h-6" />
            </button>
            <Link href="/cart" className="text-brown-700 hover:text-orange-500 transition-colors relative">
              <ShoppingCart className="w-6 h-6" />
              {getCartCount() > 0 && (
                <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {getCartCount()}
                </span>
              )}
            </Link>
            <button 
              className="md:hidden text-brown-700"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-3">
            <Link 
              href="/products" 
              className="block text-brown-700 hover:text-orange-500 font-medium py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Shop All
            </Link>
            <Link 
              href="/products?category=treats" 
              className="block text-brown-700 hover:text-orange-500 font-medium py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Treats
            </Link>
            <Link 
              href="/products?category=toys" 
              className="block text-brown-700 hover:text-orange-500 font-medium py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Toys
            </Link>
            <Link 
              href="/products?category=gear" 
              className="block text-brown-700 hover:text-orange-500 font-medium py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Gear
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}

