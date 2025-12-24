import Link from 'next/link';
import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brown-800 text-cream-100 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div>
            <h3 className="text-2xl font-bold mb-4">Rocco & Biscuit</h3>
            <p className="text-cream-300 text-sm">
              Premium products for your furry best friend. Made with love and care.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-cream-300 hover:text-cream-50 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-cream-300 hover:text-cream-50 transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/cart" className="text-cream-300 hover:text-cream-50 transition-colors">
                  Shopping Cart
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-cream-300">
              <li>Email: hello@roccoandbiscuit.com</li>
              <li>Phone: (555) 123-4567</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-brown-700 mt-8 pt-8 text-center text-sm text-cream-300">
          <p className="flex items-center justify-center space-x-1">
            <span>Made with</span>
            <Heart size={16} className="text-orange-dog fill-orange-dog" />
            <span>for dogs everywhere</span>
          </p>
          <p className="mt-2">© 2024 Rocco & Biscuit. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
