'use client'

import { Filter } from 'lucide-react'

interface ProductFiltersProps {
  filters: {
    category: string
    size: string
    priceRange: string
  }
  setFilters: (filters: any) => void
}

export default function ProductFilters({ filters, setFilters }: ProductFiltersProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 sticky top-20">
      <div className="flex items-center gap-2 mb-6">
        <Filter className="w-5 h-5 text-brown-700" />
        <h2 className="text-xl font-bold text-brown-900">Filters</h2>
      </div>

      {/* Category Filter */}
      <div className="mb-6">
        <h3 className="font-semibold text-brown-900 mb-3">Category</h3>
        <div className="space-y-2">
          {['all', 'treats', 'toys', 'gear'].map((category) => (
            <label key={category} className="flex items-center cursor-pointer">
              <input
                type="radio"
                name="category"
                value={category}
                checked={filters.category === category}
                onChange={(e) => setFilters({ ...filters, category: e.target.value })}
                className="w-4 h-4 text-orange-500 focus:ring-orange-500"
              />
              <span className="ml-2 text-brown-700 capitalize">{category === 'all' ? 'All Products' : category}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Size Filter */}
      <div className="mb-6">
        <h3 className="font-semibold text-brown-900 mb-3">Size</h3>
        <div className="space-y-2">
          {['all', 'small', 'medium', 'large'].map((size) => (
            <label key={size} className="flex items-center cursor-pointer">
              <input
                type="radio"
                name="size"
                value={size}
                checked={filters.size === size}
                onChange={(e) => setFilters({ ...filters, size: e.target.value })}
                className="w-4 h-4 text-orange-500 focus:ring-orange-500"
              />
              <span className="ml-2 text-brown-700 capitalize">{size === 'all' ? 'All Sizes' : size}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range Filter */}
      <div className="mb-6">
        <h3 className="font-semibold text-brown-900 mb-3">Price Range</h3>
        <div className="space-y-2">
          <label className="flex items-center cursor-pointer">
            <input
              type="radio"
              name="priceRange"
              value="all"
              checked={filters.priceRange === 'all'}
              onChange={(e) => setFilters({ ...filters, priceRange: e.target.value })}
              className="w-4 h-4 text-orange-500 focus:ring-orange-500"
            />
            <span className="ml-2 text-brown-700">All Prices</span>
          </label>
          <label className="flex items-center cursor-pointer">
            <input
              type="radio"
              name="priceRange"
              value="under-20"
              checked={filters.priceRange === 'under-20'}
              onChange={(e) => setFilters({ ...filters, priceRange: e.target.value })}
              className="w-4 h-4 text-orange-500 focus:ring-orange-500"
            />
            <span className="ml-2 text-brown-700">Under $20</span>
          </label>
          <label className="flex items-center cursor-pointer">
            <input
              type="radio"
              name="priceRange"
              value="20-40"
              checked={filters.priceRange === '20-40'}
              onChange={(e) => setFilters({ ...filters, priceRange: e.target.value })}
              className="w-4 h-4 text-orange-500 focus:ring-orange-500"
            />
            <span className="ml-2 text-brown-700">$20 - $40</span>
          </label>
          <label className="flex items-center cursor-pointer">
            <input
              type="radio"
              name="priceRange"
              value="over-40"
              checked={filters.priceRange === 'over-40'}
              onChange={(e) => setFilters({ ...filters, priceRange: e.target.value })}
              className="w-4 h-4 text-orange-500 focus:ring-orange-500"
            />
            <span className="ml-2 text-brown-700">Over $40</span>
          </label>
        </div>
      </div>

      {/* Reset Button */}
      <button
        onClick={() => setFilters({ category: 'all', size: 'all', priceRange: 'all' })}
        className="w-full btn-outline text-sm py-2"
      >
        Reset Filters
      </button>
    </div>
  )
}

