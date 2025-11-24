import { createContext, useContext, useState } from 'react';
const MeeshoContext = createContext();
//import Categories from '../data/Categories';

// export const useMeesho = () => {
//   const context = useContext(MeeshoContext);
//   if (!context) {
//     throw new Error('useMeesho must be used within MeeshoProvider');
//   }
//   return context;
// };

export const useMeesho = () => useContext(MeeshoContext);

// Provider Component 
export const MeeshoProvider = ({ children }) => {
  const [currentPage, setCurrentPage] = useState('home');          // Possible pages: 'home', 'productDetails', 'cart', 'wishlist', 'login', 'signup', etc.
  const [selectedProduct, setSelectedProduct] = useState(null);    // Selected product for product details view
  const [cart, setCart] = useState([]);                             // Cart items
  const [wishlist, setWishlist] = useState([]);                     // Wishlist items
  const [isAuthenticated, setIsAuthenticated] = useState(false);    // User authentication status
  const [currentUser, setCurrentUser] = useState(null);              // Current logged-in user details
  const [searchQuery, setSearchQuery] = useState('');                // Search query for filtering products
  const [selectedCategory, setSelectedCategory] = useState('all');    // Selected category for filtering products
  const [priceRange, setPriceRange] = useState([0, 5000]);            // Price range for filtering products
  const [selectedSize, setSelectedSize] = useState('all');            // Selected size for filtering products
  const [sortBy, setSortBy] = useState('popular');                    // Sorting criteria: 'popular', 'price-low', 'price-high', 'rating'

  const products = [
    { id: 1, name: 'Stylish Women Kurti', price: 299, originalPrice: 999, image: '/assets/stylishwomenkurthi.avif', category: 'women', subCategory: 'kurtis', sizes: ['S', 'M', 'L', 'XL'], rating: 4.2, reviews: 1240 },
    { id: 2, name: 'Cotton Printed Saree', price: 399, originalPrice: 1299, image: '/assets/cottenprinted.avif', category: 'women', subCategory: 'sarees', sizes: ['Free Size'], rating: 4.5, reviews: 2100 },
    { id: 3, name: 'Casual Men T-Shirt', price: 199, originalPrice: 699, image: '/assets/causualmenTshirt.avif', category: 'men', subCategory: 'tshirts', sizes: ['M', 'L', 'XL', 'XXL'], rating: 4.0, reviews: 850 },
    { id: 4, name: 'Designer Dress Material', price: 449, originalPrice: 1499, image: '/assets/designer.avif', category: 'women', subCategory: 'dress', sizes: ['S', 'M', 'L'], rating: 4.3, reviews: 920 },
    { id: 5, name: 'Kids Ethnic Wear', price: 249, originalPrice: 799, image: '/assets/kids.avif', category: 'kids', subCategory: 'ethnic', sizes: ['2-3Y', '4-5Y', '6-7Y'], rating: 4.4, reviews: 560 },
    { id: 6, name: 'Elegant Palazzo Set', price: 349, originalPrice: 1199, image: '/assets/elegant.avif', category: 'women', subCategory: 'palazzo', sizes: ['S', 'M', 'L', 'XL'], rating: 4.1, reviews: 730 },
    { id: 7, name: 'Men Formal Shirt', price: 299, originalPrice: 999, image: '/assets/menformal.avif', category: 'men', subCategory: 'shirts', sizes: ['M', 'L', 'XL'], rating: 4.2, reviews: 640 },
    { id: 8, name: 'Trendy Lehenga Choli', price: 599, originalPrice: 2499, image: '/assets/trendy.avif', category: 'women', subCategory: 'lehenga', sizes: ['S', 'M', 'L'], rating: 4.6, reviews: 1890 },
    { id: 9, name: 'Comfortable Jeans', price: 399, originalPrice: 1299, image: '/assets/cjeans.avif', category: 'men', subCategory: 'jeans', sizes: ['30', '32', '34', '36'], rating: 4.3, reviews: 1120 },
    { id: 10, name: 'Fancy Top for Women', price: 229, originalPrice: 799, image: '/assets/fancytop.avif', category: 'women', subCategory: 'tops', sizes: ['S', 'M', 'L', 'XL'], rating: 4.0, reviews: 890 },
    { id: 11, name: 'Kids Summer Dress', price: 199, originalPrice: 699, image: '/assets/kidssummer.avif', category: 'kids', subCategory: 'dress', sizes: ['2-3Y', '4-5Y', '6-7Y'], rating: 4.2, reviews: 450 },
    { id: 12, name: 'Ethnic Kurta Pajama', price: 449, originalPrice: 1499, image: '/assets/ethnic.avif', category: 'men', subCategory: 'ethnic', sizes: ['M', 'L', 'XL', 'XXL'], rating: 4.4, reviews: 780 },
    { id: 13, name: 'Printed Cotton Kurti', price: 279, originalPrice: 899, image: '/assets/printerkurthi.avif', category: 'women', subCategory: 'kurtis', sizes: ['S', 'M', 'L', 'XL'], rating: 4.1, reviews: 950 },
    { id: 14, name: 'Sports Track Pants', price: 299, originalPrice: 999, image: '/assets/sportstrack.avif', category: 'men', subCategory: 'pants', sizes: ['M', 'L', 'XL'], rating: 4.0, reviews: 620 },
    { id: 15, name: 'Party Wear Gown', price: 549, originalPrice: 1999, image: '/assets/partywear.avif', category: 'women', subCategory: 'gowns', sizes: ['S', 'M', 'L'], rating: 4.5, reviews: 1450 },
    { id: 16, name: 'Kids Casual Wear', price: 179, originalPrice: 599, image: '/assets/kidscausual.avif', category: 'kids', subCategory: 'casual', sizes: ['2-3Y', '4-5Y', '6-7Y'], rating: 4.3, reviews: 380 },
    { id: 17, name: 'Kitchen Wall paper', price: 129, originalPrice: 299, image: '/assets/wallpaper.avif', category: 'home', subCategory: 'wallpaper', sizes: ['S', 'M', 'L'], rating: 4.3, reviews: 380 },
    { id: 18, name: 'Beauty Item', price: 300, originalPrice: 599, image: '/assets/makeup.avif', category: 'beauty', subCategory: 'makeupkit', sizes: ['S', 'M', 'L'], rating: 4.3, reviews: 380 },
  ];
//product → This is the product object that you want to add to the cart.
//It comes from your product list  (for example, when the user clicks Add to Cart on a product card)
//item → represents each product already inside the cart as you loop through it.
  const categories = [
    {
      id: 'women',
      name: 'Women Ethnic',
      subCategories: [
        { id: 'kurtis', name: 'Kurtis' },
        { id: 'sarees', name: 'Sarees' },
        { id: 'dress', name: 'Dresses' },
      ]
    },
    {
      id: 'men',
      name: 'Men',
      subCategories: [
        { id: 'tshirts', name: 'T-Shirts' },
        { id: 'shirts', name: 'Shirts' },
        { id: 'jeans', name: 'Jeans' },
        { id: 'ethnic', name: 'Ethnic Wear' },
        { id: 'pants', name: 'Pants & Trousers' }
        
      ]
    },
    {
      id: 'kids',
      name: 'Kids',
      subCategories: [
        { id: 'ethnic', name: 'Ethnic Wear' },
        { id: 'dress', name: 'Dresses' },
        { id: 'casual', name: 'Casual Wear' }
      ]
    },
    {
      id: 'home',
      name: 'Home & Kitchen',
      subCategories: [
        { id: 'bedding', name: 'Bedsheets' },
        { id: 'curtains', name: 'Curtains' },
        { id: 'kitchen', name: 'Kitchen Utilities' },
        { id: 'wallpaper', name: 'Wallpaper' }
      ]
    },
    {
      id: 'beauty',
      name: 'Beauty & Health',
      // subCategories: [
      //   { id: 'makeups', name: 'Makeup Kits' },
      //   { id: 'skincare', name: 'Skincare' },
      //   { id: 'health', name: 'Health Products' }
      // ]
    }
  ];

  //Cart management functions
  // Here product and item means products in website with add to cart button ,& items in cart
  //Adding a new product if not in cart
//Increasing quantity if it already exists (for that size)
  const addToCart = (product, size = 'M') => {
    const existingItem = cart.find(item => item.id === product.id && item.selectedSize === size); // Check if product already in cart 
    if (existingItem) {
      // Update quantity
      setCart(cart.map(item => 
        item.id === product.id && item.selectedSize === size
          ? { ...item, quantity: item.quantity + 1 }   //If product already exists → increase quantity by 1. Update or Add Item
          : item                                       //Else keep item as is
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1, selectedSize: size }]);  //If product not in cart → Add New Product
    }
  };



  const removeFromCart = (productId, size) => {
    setCart(cart.filter(item => !(item.id === productId && item.selectedSize === size)));
  };

  
  const updateQuantity = (productId, size, delta) => {
    setCart(cart.map(item => 
      item.id === productId && item.selectedSize === size
        ? { ...item, quantity: Math.max(1, item.quantity + delta) }
        : item                                                      //Math.max(1, …): ensures quantity never goes below 1 (prevents zero or negative values).
                                                                         //delta Change value (+1 or -1)
    ));
  };

  // Wishlist toggle function
  const toggleWishlist = (product) => {
    if (wishlist.find(item => item.id === product.id)) {   
      setWishlist(wishlist.filter(item => item.id !== product.id));  // If product already in wishlist → remove it from whishlist
    } else {
      setWishlist([...wishlist, product]);  // Add to wishlist
    }
  };

  // Filtering and Sorting
  const filteredProducts = products.filter(product => {
    const matchesSearch =  searchQuery === '' ||
      product.name.toLowerCase().includes(searchQuery.toLowerCase());        //Keeps products whose names contain what the user typed. If search is empty, include all.
    const matchesCategory = selectedCategory === 'all' || 
      product.category === selectedCategory;                               //If 'all' is selected, include all products. Otherwise, only include products from the selected category.
    const matchesPrice = product.price >= priceRange[0] && 
      product.price <= priceRange[1];                                       //Include products whose prices fall within the selected price range.
    const matchesSize = selectedSize === 'all' || 
      product.sizes.includes(selectedSize);                                 //If 'all' sizes selected, include all products. Otherwise, only include products that offer the selected size.
    
    return matchesSearch && matchesCategory && matchesPrice && matchesSize;  //Only include products that satisfy all filter conditions
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {            //a and b are just two product objects being compared during sorting.
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;                        // Sort in ascending order of price .low to high price
      case 'price-high':
        return b.price - a.price;                         // Sort in descending order of price . high to low price
      case 'rating':
        return b.rating - a.rating;                        // Sort in descending order of rating highest-rated first
      default:
        return 0;                                           // No sorting , maintain original order
    }
  });

  // Context value
  const value = {                            // All states and functions to be provided via context       
    currentPage, setCurrentPage,
    selectedProduct, setSelectedProduct,
    cart, setCart,
    wishlist, setWishlist,
    isAuthenticated, setIsAuthenticated,
    currentUser, setCurrentUser,
    searchQuery, setSearchQuery,
    selectedCategory, setSelectedCategory,
    priceRange, setPriceRange,
    selectedSize, setSelectedSize,
    sortBy, setSortBy,
    products,
    categories,
    filteredProducts: sortedProducts,
    addToCart,
    removeFromCart,
    updateQuantity,
    toggleWishlist
  };

  return (
    <MeeshoContext.Provider value={value}>
      {children}
    </MeeshoContext.Provider>
  );
};





