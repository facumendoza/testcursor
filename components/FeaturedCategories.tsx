import Link from 'next/link'
import { Cookie, Bone, Backpack } from 'lucide-react'

const categories = [
  {
    name: 'Treats',
    icon: Cookie,
    description: 'Delicious & nutritious snacks',
    link: '/products?category=treats',
    color: 'from-orange-100 to-orange-200',
    iconColor: 'text-orange-600',
  },
  {
    name: 'Toys',
    icon: Bone,
    description: 'Fun for every playful pup',
    link: '/products?category=toys',
    color: 'from-brown-100 to-brown-200',
    iconColor: 'text-brown-600',
  },
  {
    name: 'Gear',
    icon: Backpack,
    description: 'Adventure-ready essentials',
    link: '/products?category=gear',
    color: 'from-cream-200 to-cream-300',
    iconColor: 'text-brown-700',
  },
]

export default function FeaturedCategories() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-brown-900 mb-4">
            Shop by Category
          </h2>
          <p className="text-lg text-brown-600 max-w-2xl mx-auto">
            Everything your pup needs, organized just for you
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((category) => (
            <Link
              key={category.name}
              href={category.link}
              className="group"
            >
              <div className={`bg-gradient-to-br ${category.color} rounded-2xl p-8 text-center transition-transform duration-300 hover:scale-105 hover:shadow-xl`}>
                <div className="flex justify-center mb-4">
                  <div className={`${category.iconColor} bg-white rounded-full p-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <category.icon className="w-12 h-12" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-brown-900 mb-2">
                  {category.name}
                </h3>
                <p className="text-brown-700 mb-4">
                  {category.description}
                </p>
                <span className="text-orange-500 font-semibold group-hover:underline">
                  Explore {category.name} →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

