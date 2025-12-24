import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-cream-100 via-cream-200 to-orange-100 py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-6">
            <h1 className="text-5xl lg:text-6xl font-bold text-brown-900 leading-tight">
              Premium Products for Your
              <span className="text-orange-500"> Best Friend</span>
            </h1>
            <p className="text-xl text-brown-700 leading-relaxed">
              Discover handpicked treats, toys, and gear that bring joy to tails and smiles to snouts. 
              Because every dog deserves the very best.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="/products" className="btn-primary inline-flex items-center justify-center">
                Shop Now
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link href="/products?category=treats" className="btn-outline inline-flex items-center justify-center">
                Explore Treats
              </Link>
            </div>
            <div className="flex gap-8 pt-8">
              <div>
                <div className="text-3xl font-bold text-orange-500">100+</div>
                <div className="text-brown-600">Premium Products</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-orange-500">5★</div>
                <div className="text-brown-600">Customer Rating</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-orange-500">10k+</div>
                <div className="text-brown-600">Happy Pups</div>
              </div>
            </div>
          </div>

          {/* Hero Image Area */}
          <div className="relative">
            <div className="relative h-96 lg:h-[500px] bg-gradient-to-br from-orange-200 to-brown-300 rounded-3xl overflow-hidden shadow-2xl">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-white">
                  <div className="text-6xl mb-4">🐕</div>
                  <p className="text-lg font-semibold">Your furry friend will love this!</p>
                </div>
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-orange-500 rounded-full opacity-20 blur-2xl"></div>
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-brown-500 rounded-full opacity-20 blur-2xl"></div>
          </div>
        </div>
      </div>
    </section>
  )
}

