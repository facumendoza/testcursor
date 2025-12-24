'use client';

import { use, useState } from 'react';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { ShoppingCart, ArrowLeft, Plus, Minus, Check } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import ProductCard from '@/components/ProductCard';
import productsData from '@/products.json';
import { Product } from '@/types/product';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function ProductDetailPage({ params }: PageProps) {
  const { id } = use(params);
  const productId = parseInt(id);
  const { addToCart, cart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [addedToCart, setAddedToCart] = useState(false);

  const product = productsData.find((p) => p.id === productId);
  
  if (!product) {
    notFound();
  }

  // Get related products (same category, excluding current product)
  const relatedProducts = productsData
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  // Generate multiple images for gallery (using same image for demo)
  const productImages = [
    product.image,
    product.image,
    product.image,
    product.image,
  ];

  const cartItem = cart.find((item) => item.id === product.id);
  const isInCart = !!cartItem;

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handleQuantityChange = (delta: number) => {
    setQuantity(Math.max(1, Math.min(10, quantity + delta)));
  };

  return (
    <div className="min-h-screen bg-cream-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Back Button */}
        <Link
          href="/products"
          className="inline-flex items-center space-x-2 text-brown-700 hover:text-orange-dog transition-colors mb-6"
        >
          <ArrowLeft size={20} />
          <span>Back to Products</span>
        </Link>

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-6 lg:p-12">
            {/* Image Gallery */}
            <div>
              <div className="relative w-full h-96 lg:h-[500px] mb-4 rounded-lg overflow-hidden bg-cream-200">
                <Image
                  src={productImages[selectedImage]}
                  alt={product.name}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              {/* Thumbnail Gallery */}
              <div className="grid grid-cols-4 gap-2">
                {productImages.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`relative h-20 rounded-lg overflow-hidden border-2 transition-all ${
                      selectedImage === index
                        ? 'border-orange-dog'
                        : 'border-transparent hover:border-brown-300'
                    }`}
                  >
                    <Image
                      src={image}
                      alt={`${product.name} view ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div>
              <div className="mb-4">
                <span className="inline-block px-3 py-1 bg-cream-200 text-brown-700 rounded-full text-sm font-medium mb-2">
                  {product.category}
                </span>
                <span className="ml-2 inline-block px-3 py-1 bg-brown-100 text-brown-700 rounded-full text-sm font-medium">
                  {product.size}
                </span>
              </div>

              <h1 className="text-4xl font-bold text-brown-900 mb-4">
                {product.name}
              </h1>

              <div className="mb-6">
                <span className="text-4xl font-bold text-orange-dog">
                  ${product.price.toFixed(2)}
                </span>
              </div>

              <div className="mb-6">
                <p className="text-brown-700 leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Stock Status */}
              <div className="mb-6">
                {product.inStock ? (
                  <div className="flex items-center space-x-2 text-green-600">
                    <Check size={20} />
                    <span className="font-medium">In Stock</span>
                  </div>
                ) : (
                  <div className="text-red-600 font-medium">Out of Stock</div>
                )}
              </div>

              {/* Quantity Selector */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-brown-800 mb-2">
                  Quantity
                </label>
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => handleQuantityChange(-1)}
                    disabled={quantity <= 1}
                    className="w-10 h-10 rounded-lg border-2 border-brown-300 flex items-center justify-center hover:bg-brown-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <Minus size={18} />
                  </button>
                  <span className="text-xl font-semibold w-12 text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => handleQuantityChange(1)}
                    disabled={quantity >= 10}
                    className="w-10 h-10 rounded-lg border-2 border-brown-300 flex items-center justify-center hover:bg-brown-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <Plus size={18} />
                  </button>
                </div>
              </div>

              {/* Add to Cart Button */}
              <div className="space-y-4">
                <button
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  className={`w-full py-4 rounded-lg font-semibold text-white transition-colors flex items-center justify-center space-x-2 ${
                    product.inStock
                      ? addedToCart
                        ? 'bg-green-600'
                        : 'bg-orange-dog hover:bg-orange-dog-hover'
                      : 'bg-gray-400 cursor-not-allowed'
                  }`}
                >
                  {addedToCart ? (
                    <>
                      <Check size={20} />
                      <span>Added to Cart!</span>
                    </>
                  ) : isInCart ? (
                    <>
                      <ShoppingCart size={20} />
                      <span>Add More to Cart ({cartItem.quantity} in cart)</span>
                    </>
                  ) : (
                    <>
                      <ShoppingCart size={20} />
                      <span>Add to Cart</span>
                    </>
                  )}
                </button>
              </div>

              {/* Product Details */}
              <div className="mt-8 pt-8 border-t border-brown-200">
                <h3 className="font-semibold text-brown-900 mb-4">Product Details</h3>
                <ul className="space-y-2 text-brown-600">
                  <li>
                    <span className="font-medium">Category:</span> {product.category}
                  </li>
                  <li>
                    <span className="font-medium">Size:</span> {product.size}
                  </li>
                  <li>
                    <span className="font-medium">Price:</span> ${product.price.toFixed(2)}
                  </li>
                  <li>
                    <span className="font-medium">Availability:</span>{' '}
                    {product.inStock ? 'In Stock' : 'Out of Stock'}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <h2 className="text-3xl font-bold text-brown-900 mb-8">
              Related Products
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard key={relatedProduct.id} product={relatedProduct} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
