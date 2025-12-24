'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ShoppingCart } from 'lucide-react';
import { Product } from '@/types/product';
import { useCart } from '@/contexts/CartContext';

interface ProductCardProps {
  product: Product;
  showAddToCart?: boolean;
}

export default function ProductCard({ product, showAddToCart = true }: ProductCardProps) {
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product);
  };
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <Link href={`/products/${product.id}`}>
        <div className="relative w-full h-64 bg-cream-200">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
      </Link>
      <div className="p-4">
        <Link href={`/products/${product.id}`}>
          <h3 className="font-semibold text-brown-800 mb-2 hover:text-orange-dog transition-colors">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-brown-900">
            ${product.price.toFixed(2)}
          </span>
          {showAddToCart && (
            <button
              onClick={handleAddToCart}
              className="bg-orange-dog text-white px-4 py-2 rounded-lg hover:bg-orange-dog-hover transition-colors flex items-center space-x-2"
            >
              <ShoppingCart size={18} />
              <span className="hidden sm:inline">Add to Cart</span>
            </button>
          )}
        </div>
        <p className="text-sm text-brown-600 mt-2">{product.category}</p>
      </div>
    </div>
  );
}
