'use client'

import { useState } from 'react'
import { ShoppingCart, Heart, Truck, Shield, ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import ProductCard from '@/components/ProductCard'
import allProducts from '@/data/products.json'
import { useParams, useRouter } from 'next/navigation'
import { useCart } from '@/context/CartContext'

export default function ProductDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { addToCart } = useCart()
  const product = allProducts.find(p => p.id === params.id)

  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-brown-900 mb-4">Product Not Found</h1>
          <Link href="/products" className="btn-primary">
            Back to Products
          </Link>
        </div>
      </div>
    )
  }

  const relatedProducts = allProducts
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4)

  return (
    <div className="bg-cream-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link href="/products" className="inline-flex items-center text-brown-700 hover:text-orange-500 mb-6 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Products
        </Link>

        {/* Product Details */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
            {/* Image Gallery */}
            <div>
              <div className="relative h-96 bg-gradient-to-br from-cream-100 to-brown-200 rounded-lg mb-4 overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center text-brown-600">
                  <div className="text-center">
                    <div className="text-4xl mb-2">📦</div>
                    <p className="font-semibold">{product.name}</p>
                  </div>
                </div>
              </div>
              
              {/* Thumbnail Gallery */}
              {product.images && product.images.length > 1 && (
                <div className="grid grid-cols-4 gap-2">
                  {product.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`h-20 bg-gradient-to-br from-cream-100 to-brown-200 rounded-lg ${
                        selectedImage === index ? 'ring-2 ring-orange-500' : ''
                      }`}
                    >
                      <div className="h-full flex items-center justify-center text-xs text-brown-600">
                        View {index + 1}
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div className="space-y-6">
              <div>
                <div className="text-sm text-brown-600 capitalize mb-2">{product.category}</div>
                <h1 className="text-4xl font-bold text-brown-900 mb-4">{product.name}</h1>
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-3xl font-bold text-orange-500">${product.price.toFixed(2)}</span>
                  <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                    In Stock
                  </span>
                </div>
              </div>

              <p className="text-brown-700 leading-relaxed">{product.description}</p>

              <div className="space-y-3">
                <div className="flex items-center gap-2 text-brown-700">
                  <Truck className="w-5 h-5 text-orange-500" />
                  <span>Free shipping on orders over $50</span>
                </div>
                <div className="flex items-center gap-2 text-brown-700">
                  <Shield className="w-5 h-5 text-orange-500" />
                  <span>30-day satisfaction guarantee</span>
                </div>
              </div>

              {/* Size Info */}
              <div>
                <span className="text-sm font-semibold text-brown-900">Size: </span>
                <span className="text-brown-700 capitalize">{product.size}</span>
              </div>

              {/* Quantity Selector */}
              <div className="flex items-center gap-4">
                <span className="font-semibold text-brown-900">Quantity:</span>
                <div className="flex items-center border-2 border-brown-300 rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-2 hover:bg-brown-100 transition-colors"
                  >
                    -
                  </button>
                  <span className="px-6 py-2 border-x-2 border-brown-300">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-2 hover:bg-brown-100 transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-4">
                <button 
                  className="btn-primary flex-1 flex items-center justify-center"
                  onClick={() => {
                    addToCart(
                      { 
                        id: product.id, 
                        name: product.name, 
                        price: product.price, 
                        image: product.image,
                        category: product.category 
                      },
                      quantity
                    )
                    router.push('/cart')
                  }}
                >
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  Add to Cart
                </button>
                <button className="btn-outline px-6">
                  <Heart className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section>
            <h2 className="text-3xl font-bold text-brown-900 mb-6">Related Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard
                  key={relatedProduct.id}
                  id={relatedProduct.id}
                  name={relatedProduct.name}
                  price={relatedProduct.price}
                  image={relatedProduct.image}
                  category={relatedProduct.category}
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}

