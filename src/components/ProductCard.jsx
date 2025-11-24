import { Heart, Star, ShoppingCart } from 'lucide-react';
import { useMeesho } from '../context/MeeshoContext';

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, wishlist, setSelectedProduct, setCurrentPage } = useMeesho();

  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
  const isWishlisted = wishlist.find(item => item.id === product.id);

  const handleImageClick = () => {
    setSelectedProduct(product);
    setCurrentPage('productDetail');
  };

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product);
    alert('Added to cart!');
  };

  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group cursor-pointer">
      {/* Product Image */}
      <div className="relative overflow-hidden" onClick={handleImageClick}>
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/300x400/9F2089/FFFFFF?text=Product';
          }}
        />
        
        {/* Discount Badge */}
        {discount > 0 && (
          <div className="absolute top-2 left-2 bg-pink-600 text-white px-2 py-1 rounded text-xs font-bold">
            {discount}% OFF
          </div>
        )}

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product);
          }}
          className="absolute top-2 right-2 bg-white rounded-full p-2 shadow-md hover:scale-110 transition-transform"
        >
          <Heart
            size={18}
            fill={isWishlisted ? '#9F2089' : 'none'}
            className="text-pink-600"
          />
        </button>

        {/* Free Delivery Badge */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/50 to-transparent p-2">
          <span className="text-white text-xs font-semibold">Free Delivery</span>
        </div>
      </div>

      {/* Product Details */}
      <div className="p-3" onClick={handleImageClick}>
        <h3 className="font-medium text-sm mb-2 line-clamp-2 h-10">{product.name}</h3>

        {/* Price */}
        <div className="flex items-center gap-2 mb-2">
          <span className="text-lg font-bold text-gray-900">₹{product.price}</span>
          <span className="text-sm text-gray-500 line-through">₹{product.originalPrice}</span>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-3">
          <div className="flex items-center gap-1 bg-green-600 text-white px-2 py-0.5 rounded text-xs">
            <Star size={12} fill="currentColor" />
            <span>{product.rating}</span>
          </div>
          <span className="text-xs text-gray-500">({product.reviews})</span>
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          className="w-full bg-pink-600 hover:bg-pink-700 text-white py-2 rounded-lg font-medium text-sm flex items-center justify-center gap-2 transition-colors"
        >
          <ShoppingCart size={16} />
          Add to Cart
        </button>
      </div>
    </div>
  );
}