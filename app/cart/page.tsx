'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ShoppingCart, Plus, Minus, Trash2, ArrowRight, ArrowLeft } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';

export default function CartPage() {
  const { cart, updateQuantity, removeFromCart, getTotalPrice, clearCart } = useCart();
  const total = getTotalPrice();

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-cream-50 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-white rounded-lg shadow-md p-12">
            <ShoppingCart size={64} className="mx-auto text-brown-300 mb-6" />
            <h2 className="text-3xl font-bold text-brown-900 mb-4">
              Your cart is empty
            </h2>
            <p className="text-brown-600 mb-8">
              Looks like you haven't added anything to your cart yet.
            </p>
            <Link
              href="/products"
              className="inline-flex items-center space-x-2 bg-orange-dog text-white px-8 py-4 rounded-lg font-semibold hover:bg-orange-dog-hover transition-colors"
            >
              <span>Start Shopping</span>
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-brown-900 mb-8">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-lg shadow-md p-6 flex flex-col sm:flex-row gap-4"
              >
                {/* Product Image */}
                <Link href={`/products/${item.id}`} className="flex-shrink-0">
                  <div className="relative w-full sm:w-32 h-32 rounded-lg overflow-hidden bg-cream-200">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                </Link>

                {/* Product Info */}
                <div className="flex-1 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="flex-1">
                    <Link
                      href={`/products/${item.id}`}
                      className="text-xl font-semibold text-brown-900 hover:text-orange-dog transition-colors mb-2 block"
                    >
                      {item.name}
                    </Link>
                    <p className="text-brown-600 text-sm mb-2">{item.category}</p>
                    <p className="text-lg font-bold text-orange-dog">
                      ${item.price.toFixed(2)}
                    </p>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2 border-2 border-brown-200 rounded-lg">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-2 hover:bg-brown-100 transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <Minus size={18} />
                      </button>
                      <span className="px-4 py-2 font-semibold text-brown-900 min-w-[3rem] text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-2 hover:bg-brown-100 transition-colors"
                        aria-label="Increase quantity"
                      >
                        <Plus size={18} />
                      </button>
                    </div>

                    {/* Remove Button */}
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      aria-label="Remove item"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>

                {/* Item Total */}
                <div className="sm:text-right">
                  <p className="text-sm text-brown-600 mb-1">Item Total</p>
                  <p className="text-xl font-bold text-brown-900">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              </div>
            ))}

            {/* Clear Cart Button */}
            <div className="flex justify-end">
              <button
                onClick={clearCart}
                className="text-red-600 hover:text-red-700 font-medium transition-colors"
              >
                Clear Cart
              </button>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
              <h2 className="text-2xl font-bold text-brown-900 mb-6">
                Order Summary
              </h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-brown-700">
                  <span>Subtotal ({cart.length} {cart.length === 1 ? 'item' : 'items'})</span>
                  <span className="font-semibold">${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-brown-700">
                  <span>Shipping</span>
                  <span className="font-semibold">Free</span>
                </div>
                <div className="flex justify-between text-brown-700">
                  <span>Tax</span>
                  <span className="font-semibold">
                    ${(total * 0.08).toFixed(2)}
                  </span>
                </div>
                <div className="border-t border-brown-200 pt-4">
                  <div className="flex justify-between text-xl font-bold text-brown-900">
                    <span>Total</span>
                    <span>${(total * 1.08).toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <Link
                  href="/products"
                  className="block w-full text-center bg-white text-brown-800 px-6 py-3 rounded-lg font-semibold border-2 border-brown-300 hover:border-brown-400 transition-colors flex items-center justify-center space-x-2"
                >
                  <ArrowLeft size={20} />
                  <span>Continue Shopping</span>
                </Link>
                <button className="w-full bg-orange-dog text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-dog-hover transition-colors flex items-center justify-center space-x-2">
                  <span>Proceed to Checkout</span>
                  <ArrowRight size={20} />
                </button>
              </div>

              <p className="text-sm text-brown-500 text-center mt-4">
                Free shipping on orders over $50
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
