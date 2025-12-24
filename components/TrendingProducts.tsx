import ProductCard from './ProductCard'
import products from '@/data/products.json'

export default function TrendingProducts() {
  const trendingProducts = products.filter(product => product.trending)

  return (
    <section className="py-16 bg-cream-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-brown-900 mb-4">
            Trending Now
          </h2>
          <p className="text-lg text-brown-600 max-w-2xl mx-auto">
            The most popular picks loved by dogs and their humans
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trendingProducts.map((product) => (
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

        <div className="text-center mt-12">
          <a href="/products" className="btn-primary inline-block">
            View All Products
          </a>
        </div>
      </div>
    </section>
  )
}

