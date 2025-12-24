import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-cream-50 flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-brown-900 mb-4">404</h1>
        <h2 className="text-3xl font-bold text-brown-800 mb-4">
          Product Not Found
        </h2>
        <p className="text-brown-600 mb-8">
          Sorry, we couldn't find the product you're looking for.
        </p>
        <Link
          href="/products"
          className="inline-flex items-center space-x-2 bg-orange-dog text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-dog-hover transition-colors"
        >
          <ArrowLeft size={20} />
          <span>Back to Products</span>
        </Link>
      </div>
    </div>
  );
}
