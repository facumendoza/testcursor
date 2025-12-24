import Link from 'next/link'
import { Facebook, Instagram, Twitter, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-brown-800 text-cream-100 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-cream-50">Rocco & Biscuit</h3>
            <p className="text-cream-200 text-sm">
              Premium products for your furry best friend. Quality you can trust, love they can feel.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-semibold text-cream-50 mb-4">Shop</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/products" className="text-cream-200 hover:text-orange-500 transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/products?category=treats" className="text-cream-200 hover:text-orange-500 transition-colors">
                  Treats
                </Link>
              </li>
              <li>
                <Link href="/products?category=toys" className="text-cream-200 hover:text-orange-500 transition-colors">
                  Toys
                </Link>
              </li>
              <li>
                <Link href="/products?category=gear" className="text-cream-200 hover:text-orange-500 transition-colors">
                  Gear
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="font-semibold text-cream-50 mb-4">Customer Service</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/contact" className="text-cream-200 hover:text-orange-500 transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/shipping" className="text-cream-200 hover:text-orange-500 transition-colors">
                  Shipping Info
                </Link>
              </li>
              <li>
                <Link href="/returns" className="text-cream-200 hover:text-orange-500 transition-colors">
                  Returns
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-cream-200 hover:text-orange-500 transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="font-semibold text-cream-50 mb-4">Connect With Us</h4>
            <div className="flex space-x-4">
              <a href="#" className="text-cream-200 hover:text-orange-500 transition-colors">
                <Facebook className="w-6 h-6" />
              </a>
              <a href="#" className="text-cream-200 hover:text-orange-500 transition-colors">
                <Instagram className="w-6 h-6" />
              </a>
              <a href="#" className="text-cream-200 hover:text-orange-500 transition-colors">
                <Twitter className="w-6 h-6" />
              </a>
              <a href="#" className="text-cream-200 hover:text-orange-500 transition-colors">
                <Mail className="w-6 h-6" />
              </a>
            </div>
            <div className="mt-6">
              <p className="text-cream-200 text-sm mb-2">Subscribe to our newsletter</p>
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="Your email" 
                  className="flex-1 px-3 py-2 rounded-l-lg text-brown-900 text-sm"
                />
                <button className="bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded-r-lg transition-colors">
                  Join
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-brown-700 mt-8 pt-8 text-center text-sm text-cream-300">
          <p>&copy; 2025 Rocco & Biscuit. All rights reserved. Made with ❤️ for dogs everywhere.</p>
        </div>
      </div>
    </footer>
  )
}

