# 🚀 Setup Instructions for Rocco & Biscuit

## Quick Start

Follow these steps to get the application running:

### 1. Install Dependencies

Open your terminal in the project directory and run:

```bash
npm install
```

Or if you prefer yarn:

```bash
yarn install
```

### 2. Start the Development Server

After installation completes, start the dev server:

```bash
npm run dev
```

Or with yarn:

```bash
yarn dev
```

### 3. Open the Application

Once the server starts, open your browser and navigate to:

```
http://localhost:3000
```

## 🎉 What You'll See

- **Home Page** (`/`) - Hero section with featured categories and trending products
- **All Products** (`/products`) - Full product catalog with filters
- **Product Details** (`/products/[id]`) - Click any product to see details
- **Shopping Cart** (`/cart`) - Click the cart icon in the navbar

## 🧪 Testing the Features

1. **Browse Products**: Click on different categories from the home page
2. **Filter Products**: Use the sidebar on the products page to filter by category, size, or price
3. **Add to Cart**: Click the shopping cart icon on any product card
4. **View Cart**: Check the cart icon in the navbar (it will show the number of items)
5. **Manage Cart**: Go to the cart page to update quantities or remove items

## 📝 Project Structure

All your files are organized in:
- `app/` - Pages and routing
- `components/` - Reusable UI components  
- `context/` - Cart state management
- `data/` - Product mock data

## ⚠️ Troubleshooting

If you encounter any issues:

1. **Make sure Node.js is installed**: Run `node --version` (should be 18+)
2. **Clear the cache**: Delete `.next` folder and `node_modules`, then run `npm install` again
3. **Port already in use**: If port 3000 is busy, Next.js will automatically use port 3001

## 🎨 Customization

- **Colors**: Edit `tailwind.config.js` to change the color palette
- **Products**: Modify `data/products.json` to add/edit products
- **Branding**: Update the site name in `components/Navbar.tsx` and `components/Footer.tsx`

---

Happy coding! 🐕

