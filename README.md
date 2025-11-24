# 🛍️ ShopHub - E-Commerce Website

A modern, full-featured e-commerce application built with **React + Vite + Tailwind CSS**.

## ✨ Features

### 🔐 **Authentication System**
- User registration with validation
- Secure login/logout
- User profile management
- Session persistence

### 🛒 **Shopping Features**
- **Real-time Search** - Search products instantly from navbar
- **Category Filtering** - Filter by Electronics, Fashion, Home, Sports, Books
- **Shopping Cart** - Add/remove items, update quantities
- **Wishlist** - Save favorite products
- **Product Reviews** - Star ratings and review counts
- **Discount System** - Automatic discount calculations

### 💳 **Checkout Process**
- 3-Step checkout flow
- Shipping address form
- Order summary review
- Payment details collection
- Order confirmation

### 📦 **Order Management**
- Complete order history
- Order status tracking
- Order details view

### 🎨 **Beautiful UI/UX**
- Auto-rotating carousel banners
- Animated SVG logo
- Gradient backgrounds
- Smooth transitions and hover effects
- Responsive design (mobile, tablet, desktop)
- Loading states and animations

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ installed
- npm or yarn package manager

### Installation

```bash
# Create Vite project
npm create vite@latest ecommerce-vite 
cd ecommerce-vite

# Install dependencies
npm install
npm install lucide-react
npm install -D tailwindcss postcss autoprefixer

# Initialize Tailwind
npx tailwindcss init -p

# Start development server
npm run dev
```

Visit `http://localhost:5173` to view the app! 🎉

## 📁 Project Structure

```
ecommerce-vite/
├── src/
│   ├── components/
│   │   ├── Auth.jsx           # Login/Register component
│   │   ├── Banner.jsx          # Carousel banner
│   │   ├── Cart.jsx            # Shopping cart
│   │   ├── Checkout.jsx        # Checkout flow
│   │   ├── Home.jsx            # Homepage
│   │   ├── Navbar.jsx          # Navigation with search
│   │   ├── Orders.jsx          # Order history
│   │   ├── ProductCard.jsx     # Product display card
│   │   └── Wishlist.jsx        # Saved items
│   ├── context/
│   │   └── AppContext.jsx      # Global state management
│   ├── App.jsx                 # Main app component
│   ├── main.jsx                # Entry point
│   └── index.css               # Global styles
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
└── postcss.config.js
```

## 🔍 How Search Works

The search feature is integrated across the app:

1. **Navbar** - Search input in header (desktop & mobile)
2. **Context** - Filters products in real-time
3. **Home** - Displays filtered results instantly

Try searching for: "iPhone", "Shirt", "Watch", etc.

## 🎯 Key Technologies

- **React 18** - UI library
- **Vite** - Build tool & dev server
- **Tailwind CSS** - Utility-first CSS
- **Lucide React** - Icon library
- **Context API** - State management

## 📱 Responsive Design

Perfect viewing experience on:
- 📱 Mobile phones (320px+)
- 📱 Tablets (768px+)
- 💻 Laptops (1024px+)
- 🖥️ Desktops (1440px+)

## 🛠️ Available Scripts

```bash
# Development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## 🎨 Customization

### Add Products
Edit `src/context/AppContext.jsx`:
```javascript
const products = [
  { 
    id: 13, 
    name: 'Your Product', 
    price: 9999, 
    image: '🎁',
    category: 'electronics',
    rating: 4.5,
    reviews: 100,
    description: 'Product description',
    discount: 10
  }
];
```

### Change Theme Colors
Edit `tailwind.config.js` to customize colors, fonts, and more.

### Add Categories
Edit the `categories` array in `AppContext.jsx`.

## 🚀 Deployment

### Build for production:
```bash
npm run build
```

Deploy the `dist/` folder to:
- ✅ Vercel
- ✅ Netlify
- ✅ GitHub Pages
- ✅ Cloudflare Pages
- ✅ Any static hosting

## 📝 Features Breakdown

### Component Architecture
- **Modular Design** - Each feature is a separate component
- **Reusable Components** - ProductCard, Navbar used across pages
- **Context Pattern** - Centralized state management
- **Clean Code** - Well-organized and commented

### User Flow
1. **Browse** - View products, search, filter by category
2. **Register/Login** - Create account or sign in
3. **Shop** - Add items to cart or wishlist
4. **Checkout** - Enter details, review order, pay
5. **Track** - View order history and status

## 🐛 Troubleshooting

### Tailwind classes not working?
```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

### Icons not showing?
```bash
npm install lucide-react
```

### Build errors?
```bash
rm -rf node_modules package-lock.json
npm install
```

## 📄 License

MIT License - Feel free to use this project for learning or commercial purposes.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 👨‍💻 Author

Built with ❤️ using React + Vite + Tailwind CSS

---

**Happy Shopping! 🛒✨**