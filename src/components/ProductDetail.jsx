import { useState } from 'react';
import { Star, Heart, ShoppingCart, Truck, Shield, ArrowLeft } from 'lucide-react';
import { useMeesho } from '../context/MeeshoContext';

export default function ProductDetail() {
  const { selectedProduct, addToCart, toggleWishlist, wishlist, setCurrentPage } = useMeesho();
  const [selectedSize, setSelectedSize] = useState(selectedProduct?.sizes[0] || 'M');

  if (!selectedProduct) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl text-gray-600">Product not found</p>
      </div>
    );
  }

  const discount = Math.round(
    ((selectedProduct.originalPrice - selectedProduct.price) / selectedProduct.originalPrice) * 100
  );
  const isWishlisted = wishlist.find((item) => item.id === selectedProduct.id);

  const handleAddToCart = () => {
    addToCart(selectedProduct, selectedSize);
    alert('Added to cart!');
  };

  return (
    <div className="bg-gray-50 min-h-screen pb-12">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Back Button */}
        <button
          onClick={() => setCurrentPage('home')}
          className="flex items-center gap-2 text-pink-600 hover:text-pink-700 mb-6 font-medium"
        >
          <ArrowLeft size={20} />
          Back to Products
        </button>

        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="grid md:grid-cols-2 gap-8 p-6">
            {/* Product Image */}
            <div className="relative">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                className="w-full h-auto rounded-lg"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/500x600/9F2089/FFFFFF?text=Product';
                }}
              />
              {discount > 0 && (
                <div className="absolute top-4 left-4 bg-pink-600 text-white px-3 py-1 rounded font-bold">
                  {discount}% OFF
                </div>
              )}
            </div>

            {/* Product Info */}
            <div className="space-y-4">
              <h1 className="text-3xl font-bold text-gray-900">{selectedProduct.name}</h1>

              {/* Rating */}
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 bg-green-600 text-white px-3 py-1 rounded">
                  <Star size={16} fill="currentColor" />
                  <span className="font-semibold">{selectedProduct.rating}</span>
                </div>
                <span className="text-gray-600">({selectedProduct.reviews} reviews)</span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-3">
                <span className="text-4xl font-bold text-gray-900">₹{selectedProduct.price}</span>
                <span className="text-xl text-gray-500 line-through">
                  ₹{selectedProduct.originalPrice}
                </span>
                <span className="text-green-600 font-semibold text-lg">{discount}% OFF</span>
              </div>

              {/* Size Selection */}
              <div>
                <h3 className="font-semibold text-lg mb-2">Select Size</h3>
                <div className="flex gap-3">
                  {selectedProduct.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 border-2 rounded-lg font-medium transition-all ${
                        selectedSize === size
                          ? 'border-pink-600 bg-pink-50 text-pink-600'
                          : 'border-gray-300 hover:border-pink-400'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4">
                <button
                  onClick={handleAddToCart}
                  className="flex-1 bg-pink-600 hover:bg-pink-700 text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition-colors"
                >
                  <ShoppingCart size={20} />
                  Add to Cart
                </button>
                <button
                  onClick={() => toggleWishlist(selectedProduct)}
                  className={`px-6 py-3 rounded-lg border-2 transition-all ${
                    isWishlisted
                      ? 'border-pink-600 bg-pink-50'
                      : 'border-gray-300 hover:border-pink-400'
                  }`}
                >
                  <Heart size={24} fill={isWishlisted ? '#9F2089' : 'none'} className="text-pink-600" />
                </button>
              </div>

              {/* Features */}
              <div className="space-y-3 pt-4 border-t">
                <div className="flex items-center gap-3">
                  <Truck className="text-green-600" size={24} />
                  <div>
                    <p className="font-semibold">Free Delivery</p>
                    <p className="text-sm text-gray-600">On orders above ₹499</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Shield className="text-blue-600" size={24} />
                  <div>
                    <p className="font-semibold">Secure Payments</p>
                    <p className="text-sm text-gray-600">100% secure transactions</p>
                  </div>
                </div>
              </div>

              {/* Product Details */}
              <div className="pt-4 border-t">
                <h3 className="font-semibold text-lg mb-2">Product Details</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Premium quality fabric</li>
                  <li>• Perfect for daily wear</li>
                  <li>• Easy to wash and maintain</li>
                  <li>• Comfortable fit</li>
                  <li>• Available in multiple sizes</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


