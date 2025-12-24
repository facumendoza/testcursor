'use client';

import { useState, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import ProductCard from '@/components/ProductCard';
import { Product } from '@/types/product';
import productsData from '@/products.json';
import { Filter, X } from 'lucide-react';

export default function ProductsContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';
  
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedSize, setSelectedSize] = useState<string>('All');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 100]);
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);

  const categories = ['All', 'Treats', 'Toys', 'Gear'];
  const sizes = ['All', 'Small', 'Medium', 'Large'];

  const filteredProducts = useMemo(() => {
    let filtered: Product[] = [...productsData];

    // Filter by category
    if (selectedCategory !== 'All') {
      filtered = filtered.filter((p) => p.category === selectedCategory);
    }

    // Filter by size
    if (selectedSize !== 'All') {
      filtered = filtered.filter((p) => p.size === selectedSize);
    }

    // Filter by price range
    filtered = filtered.filter(
      (p) => p.price >= priceRange[0] && p.price <= priceRange[1]
    );

    return filtered;
  }, [selectedCategory, selectedSize, priceRange]);

  const maxPrice = Math.max(...productsData.map((p) => p.price));
  const minPrice = Math.min(...productsData.map((p) => p.price));

  const resetFilters = () => {
    setSelectedCategory('All');
    setSelectedSize('All');
    setPriceRange([0, maxPrice]);
  };

  return (
    <div className="min-h-screen bg-cream-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-brown-900 mb-2">All Products</h1>
          <p className="text-brown-600">
            Discover our complete collection of premium dog products
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="lg:w-64 flex-shrink-0">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-brown-900 flex items-center space-x-2">
                  <Filter size={20} />
                  <span>Filters</span>
                </h2>
                <button
                  onClick={resetFilters}
                  className="text-sm text-orange-dog hover:text-orange-dog-hover"
                >
                  Reset
                </button>
              </div>

              {/* Category Filter */}
              <div className="mb-6">
                <h3 className="font-semibold text-brown-800 mb-3">Category</h3>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <label
                      key={category}
                      className="flex items-center space-x-2 cursor-pointer hover:text-orange-dog transition-colors"
                    >
                      <input
                        type="radio"
                        name="category"
                        value={category}
                        checked={selectedCategory === category}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="w-4 h-4 text-orange-dog focus:ring-orange-dog"
                      />
                      <span>{category}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Size Filter */}
              <div className="mb-6">
                <h3 className="font-semibold text-brown-800 mb-3">Size</h3>
                <div className="space-y-2">
                  {sizes.map((size) => (
                    <label
                      key={size}
                      className="flex items-center space-x-2 cursor-pointer hover:text-orange-dog transition-colors"
                    >
                      <input
                        type="radio"
                        name="size"
                        value={size}
                        checked={selectedSize === size}
                        onChange={(e) => setSelectedSize(e.target.value)}
                        className="w-4 h-4 text-orange-dog focus:ring-orange-dog"
                      />
                      <span>{size}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Filter */}
              <div>
                <h3 className="font-semibold text-brown-800 mb-3">Price Range</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <input
                      type="number"
                      min={minPrice}
                      max={maxPrice}
                      value={priceRange[0]}
                      onChange={(e) =>
                        setPriceRange([Number(e.target.value), priceRange[1]])
                      }
                      className="w-24 px-3 py-2 border border-brown-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-dog"
                    />
                    <span className="text-brown-600">to</span>
                    <input
                      type="number"
                      min={minPrice}
                      max={maxPrice}
                      value={priceRange[1]}
                      onChange={(e) =>
                        setPriceRange([priceRange[0], Number(e.target.value)])
                      }
                      className="w-24 px-3 py-2 border border-brown-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-dog"
                    />
                  </div>
                  <input
                    type="range"
                    min={minPrice}
                    max={maxPrice}
                    value={priceRange[1]}
                    onChange={(e) =>
                      setPriceRange([priceRange[0], Number(e.target.value)])
                    }
                    className="w-full"
                  />
                  <p className="text-sm text-brown-600">
                    ${priceRange[0].toFixed(2)} - ${priceRange[1].toFixed(2)}
                  </p>
                </div>
              </div>
            </div>
          </aside>

          {/* Products Grid */}
          <div className="flex-1">
            <div className="mb-6 flex items-center justify-between">
              <p className="text-brown-600">
                Showing {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
              </p>
              <button
                onClick={() => setIsFiltersOpen(!isFiltersOpen)}
                className="lg:hidden bg-white px-4 py-2 rounded-lg shadow-md flex items-center space-x-2"
              >
                <Filter size={20} />
                <span>Filters</span>
              </button>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded-lg shadow-md p-12 text-center">
                <p className="text-xl text-brown-600 mb-4">No products found</p>
                <p className="text-brown-500">Try adjusting your filters</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filters Overlay */}
      {isFiltersOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 lg:hidden">
          <div className="bg-white h-full w-80 p-6 overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-brown-900">Filters</h2>
              <button
                onClick={() => setIsFiltersOpen(false)}
                className="text-brown-600 hover:text-brown-900"
              >
                <X size={24} />
              </button>
            </div>
            {/* Same filter content as sidebar */}
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-brown-800 mb-3">Category</h3>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <label
                      key={category}
                      className="flex items-center space-x-2 cursor-pointer"
                    >
                      <input
                        type="radio"
                        name="category-mobile"
                        value={category}
                        checked={selectedCategory === category}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="w-4 h-4 text-orange-dog"
                      />
                      <span>{category}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-brown-800 mb-3">Size</h3>
                <div className="space-y-2">
                  {sizes.map((size) => (
                    <label
                      key={size}
                      className="flex items-center space-x-2 cursor-pointer"
                    >
                      <input
                        type="radio"
                        name="size-mobile"
                        value={size}
                        checked={selectedSize === size}
                        onChange={(e) => setSelectedSize(e.target.value)}
                        className="w-4 h-4 text-orange-dog"
                      />
                      <span>{size}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-brown-800 mb-3">Price Range</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <input
                      type="number"
                      min={minPrice}
                      max={maxPrice}
                      value={priceRange[0]}
                      onChange={(e) =>
                        setPriceRange([Number(e.target.value), priceRange[1]])
                      }
                      className="w-24 px-3 py-2 border border-brown-300 rounded-lg"
                    />
                    <span>to</span>
                    <input
                      type="number"
                      min={minPrice}
                      max={maxPrice}
                      value={priceRange[1]}
                      onChange={(e) =>
                        setPriceRange([priceRange[0], Number(e.target.value)])
                      }
                      className="w-24 px-3 py-2 border border-brown-300 rounded-lg"
                    />
                  </div>
                  <input
                    type="range"
                    min={minPrice}
                    max={maxPrice}
                    value={priceRange[1]}
                    onChange={(e) =>
                      setPriceRange([priceRange[0], Number(e.target.value)])
                    }
                    className="w-full"
                  />
                </div>
              </div>
              <button
                onClick={() => setIsFiltersOpen(false)}
                className="w-full bg-orange-dog text-white py-3 rounded-lg font-semibold hover:bg-orange-dog-hover"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
