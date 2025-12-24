import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Bone, ToyBrick, Shield } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import productsData from '@/products.json';

export default function Home() {
  // Get trending products (first 6 products)
  const trendingProducts = productsData.slice(0, 6);

  const categories = [
    {
      name: 'Treats',
      icon: Bone,
      description: 'Delicious and nutritious treats your dog will love',
      href: '/products?category=Treats',
      color: 'bg-orange-dog',
    },
    {
      name: 'Toys',
      icon: ToyBrick,
      description: 'Engaging toys for playtime and mental stimulation',
      href: '/products?category=Toys',
      color: 'bg-brown-500',
    },
    {
      name: 'Gear',
      icon: Shield,
      description: 'Essential gear for walks, travel, and comfort',
      href: '/products?category=Gear',
      color: 'bg-brown-600',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-brown-100 via-cream-200 to-brown-50 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <h1 className="text-5xl md:text-6xl font-bold text-brown-900 mb-6">
                Premium Products for
                <span className="block text-orange-dog mt-2">Your Best Friend</span>
              </h1>
              <p className="text-xl text-brown-700 mb-8 max-w-2xl mx-auto lg:mx-0">
                Discover handpicked treats, toys, and gear that keep tails wagging and hearts happy.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link
                  href="/products"
                  className="bg-orange-dog text-white px-8 py-4 rounded-lg font-semibold hover:bg-orange-dog-hover transition-colors inline-flex items-center justify-center space-x-2"
                >
                  <span>Shop Now</span>
                  <ArrowRight size={20} />
                </Link>
                <Link
                  href="/products"
                  className="bg-white text-brown-800 px-8 py-4 rounded-lg font-semibold border-2 border-brown-300 hover:border-brown-400 transition-colors inline-flex items-center justify-center"
                >
                  Browse Collection
                </Link>
              </div>
            </div>
            <div className="relative h-96 lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-brown-300 to-brown-500 flex items-center justify-center">
                <Bone size={120} className="text-cream-100 opacity-30" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-brown-900 text-center mb-12">
            Shop by Category
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <Link
                  key={category.name}
                  href={category.href}
                  className="group bg-cream-50 rounded-xl p-8 hover:shadow-lg transition-all duration-300 border-2 border-transparent hover:border-brown-200"
                >
                  <div className={`${category.color} w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <Icon size={32} className="text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-brown-900 mb-3">
                    {category.name}
                  </h3>
                  <p className="text-brown-600 mb-4">
                    {category.description}
                  </p>
                  <div className="flex items-center text-orange-dog font-semibold group-hover:translate-x-2 transition-transform">
                    <span>Explore {category.name}</span>
                    <ArrowRight size={20} className="ml-2" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Trending Now */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-cream-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-4xl font-bold text-brown-900">
              Trending Now
            </h2>
            <Link
              href="/products"
              className="text-orange-dog font-semibold hover:text-orange-dog-hover transition-colors flex items-center space-x-2"
            >
              <span>View All</span>
              <ArrowRight size={20} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {trendingProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-brown-800 text-cream-100">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">
            Join the Rocco & Biscuit Family
          </h2>
          <p className="text-xl text-cream-200 mb-8">
            Sign up for our newsletter and get 10% off your first order, plus exclusive deals and tips for happy, healthy pups.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-3 rounded-lg text-brown-900 focus:outline-none focus:ring-2 focus:ring-orange-dog"
            />
            <button className="bg-orange-dog text-white px-8 py-3 rounded-lg font-semibold hover:bg-orange-dog-hover transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
