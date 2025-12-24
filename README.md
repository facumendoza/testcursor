# 🐕 Rocco & Biscuit - Premium Dog Products E-Commerce

A modern, responsive e-commerce web application for selling premium dog products built with Next.js, Tailwind CSS, and Lucide React icons.

## ✨ Features

- **Home Page**: Warm and playful hero section, featured categories (Treats, Toys, Gear), and trending products grid
- **Product Listing**: Clean grid layout with sidebar filters for size, price, and category
- **Product Detail**: High-quality image gallery, detailed descriptions, and related products section
- **Shopping Cart**: Full cart functionality with quantity management, subtotal calculations, and localStorage persistence
- **Responsive Design**: Mobile-first approach ensuring perfect display on all devices
- **Modern UI**: Warm browns, soft creams, and vibrant "dog-toy orange" color palette

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📁 Project Structure

```
stk/
├── app/                      # Next.js App Router pages
│   ├── cart/                # Shopping cart page
│   ├── products/            # Product listing and detail pages
│   │   └── [id]/           # Dynamic product detail page
│   ├── layout.tsx          # Root layout with providers
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles
├── components/              # Reusable React components
│   ├── Hero.tsx            # Home page hero section
│   ├── FeaturedCategories.tsx
│   ├── TrendingProducts.tsx
│   ├── Navbar.tsx          # Navigation bar
│   ├── Footer.tsx          # Footer component
│   ├── ProductCard.tsx     # Product card component
│   └── ProductFilters.tsx  # Filter sidebar
├── context/                 # React context providers
│   └── CartContext.tsx     # Shopping cart state management
├── data/                    # Mock data
│   └── products.json       # Product catalog
└── tailwind.config.js      # Tailwind CSS configuration
```

## 🎨 Design System

### Color Palette
- **Browns**: Warm, earthy tones (#43302b to #f2e8e5)
- **Creams**: Soft, inviting neutrals (#fefdfb to #f3d89e)
- **Orange**: Vibrant call-to-action color (#ff8c42)

### Typography
- **Font**: Inter - A friendly, modern sans-serif font

### Components
- `btn-primary`: Orange CTA buttons
- `btn-secondary`: Brown secondary buttons
- `btn-outline`: Outlined buttons for less emphasis

## 🛒 Features in Detail

### Shopping Cart
- Add/remove items
- Update quantities
- Persistent storage (localStorage)
- Real-time cart count in navbar
- Free shipping threshold ($50+)
- Subtotal and total calculations

### Product Filters
- Filter by category (Treats, Toys, Gear)
- Filter by size (Small, Medium, Large)
- Filter by price range
- Real-time filtering
- URL parameter support

### Product Details
- Image gallery with thumbnails
- Quantity selector
- Related products
- Add to cart with custom quantity
- Product specifications

## 🔧 Technologies Used

- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Beautiful, consistent icons
- **React Context API**: State management for shopping cart

## 📦 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 🌟 Future Enhancements

- User authentication
- Payment integration (Stripe)
- Product reviews and ratings
- Wishlist functionality
- Search functionality
- Order history
- Email notifications
- Admin dashboard

## 📝 License

This project is created for demonstration purposes.

---

Made with ❤️ for dogs everywhere! 🐕

