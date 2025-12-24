'use client'

import { useState, useEffect } from 'react'
import ProductCard from '@/components/ProductCard'
import ProductFilters from '@/components/ProductFilters'
import allProducts from '@/data/products.json'
import { useSearchParams } from 'next/navigation'

export default function ProductsPage() {
  const searchParams = useSearchParams()
  const categoryParam = searchParams.get('category')

  const [filteredProducts, setFilteredProducts] = useState(allProducts)
  const [filters, setFilters] = useState({
    category: categoryParam || 'all',
    size: 'all',
    priceRange: 'all',
  })

  useEffect(() => {
    let filtered = allProducts

    // Category filter
    if (filters.category !== 'all') {
      filtered = filtered.filter(product => product.category === filters.category)
    }

    // Size filter
    if (filters.size !== 'all') {
      filtered = filtered.filter(product => product.size === filters.size)
    }

    // Price range filter
    if (filters.priceRange !== 'all') {
      filtered = filtered.filter(product => {
        switch (filters.priceRange) {
          case 'under-20':
            return product.price < 20
          case '20-40':
            return product.price >= 20 && product.price <= 40
          case 'over-40':
            return product.price > 40
          default:
            return true
        }
      })
    }

    setFilteredProducts(filtered)
  }, [filters])

  useEffect(() => {
    if (categoryParam) {
      setFilters(prev => ({ ...prev, category: categoryParam }))
    }
  }, [categoryParam])

  return (
    <div className="bg-cream-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-brown-900 mb-2">
            {filters.category === 'all' ? 'All Products' : `${filters.category.charAt(0).toUpperCase() + filters.category.slice(1)}`}
          </h1>
          <p className="text-brown-600">
            {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'} found
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="lg:w-64 flex-shrink-0">
            <ProductFilters filters={filters} setFilters={setFilters} />
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    id={product.id}
                    name={product.name}
                    price={product.price}
                    image={product.image}
                    category={product.category}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <p className="text-2xl text-brown-600">No products found</p>
                <p className="text-brown-500 mt-2">Try adjusting your filters</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

