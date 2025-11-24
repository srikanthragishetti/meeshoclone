import { useMeesho } from '../context/MeeshoContext';

export default function Sidebar() {
  const {
    selectedCategory,
    setSelectedCategory,
    priceRange,
    setPriceRange,
    selectedSize,
    setSelectedSize,
    sortBy,
    setSortBy,
    categories
  } = useMeesho();

  const sizes = ['S', 'M', 'L', 'XL', 'XXL', 'Free Size'];

  return (
    <div className="w-64 bg-white border-r border-gray-200 p-4 space-y-6 overflow-y-auto h-full">
      {/* Category Filter */}
      <div>
        <h3 className="font-bold text-lg mb-3 ">Shop By Category</h3>
        <div className="space-y-2">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="category"
              checked={selectedCategory === 'all'}
              onChange={() => setSelectedCategory('all')}
              className="text-pink-600"
            />
            <span className="text-sm">All Products</span>
          </label>
          {categories.map((category) => (
            <label key={category.id} className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="category"
                checked={selectedCategory === category.id}
                onChange={() => setSelectedCategory(category.id)}
                className="text-pink-600"
              />
              <span className="text-sm">{category.name}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range Filter */}
      <div>
        <h3 className="font-bold text-lg mb-3">Price Range</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span>₹{priceRange[0]}</span>
            <span>₹{priceRange[1]}</span>
          </div>
          <input
            type="range"
            min="0"
            max="5000"
            step="100"
            value={priceRange[1]}
            onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
            className="w-full accent-pink-600"
          />
          <div className="space-y-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="price"
                onChange={() => setPriceRange([0, 299])}
                className="text-pink-600"
              />
              <span className="text-sm">Under ₹299</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="price"
                onChange={() => setPriceRange([300, 599])}
                className="text-pink-600"
              />
              <span className="text-sm">₹300 - ₹599</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="price"
                onChange={() => setPriceRange([600, 999])}
                className="text-pink-600"
              />
              <span className="text-sm">₹600 - ₹999</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="price"
                onChange={() => setPriceRange([1000, 5000])}
                className="text-pink-600"
              />
              <span className="text-sm">Above ₹1000</span>
            </label>
          </div>
        </div>
      </div>

      {/* Size Filter */}
      <div>
        <h3 className="font-bold text-lg mb-3">Size</h3>
        <div className="space-y-2">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="size"
              checked={selectedSize === 'all'}
              onChange={() => setSelectedSize('all')}
              className="text-pink-600"
            />
            <span className="text-sm">All Sizes</span>
          </label>
          {sizes.map((size) => (
            <label key={size} className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="size"
                checked={selectedSize === size}
                onChange={() => setSelectedSize(size)}
                className="text-pink-600"
              />
              <span className="text-sm">{size}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Sort By */}
      <div>
        <h3 className="font-bold text-lg mb-3">Sort by Price</h3>
        <div className="space-y-2">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="sort"
              checked={sortBy === 'popular'}
              onChange={() => setSortBy('popular')}
              className="text-pink-600"
            />
            <span className="text-sm">Most Popular</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="sort"
              checked={sortBy === 'price-low'}
              onChange={() => setSortBy('price-low')}
              className="text-pink-600"
            />
            <span className="text-sm">Price: Low to High</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="sort"
              checked={sortBy === 'price-high'}
              onChange={() => setSortBy('price-high')}
              className="text-pink-600"
            />
            <span className="text-sm">Price: High to Low</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="sort"
              checked={sortBy === 'rating'}
              onChange={() => setSortBy('rating')}
              className="text-pink-600"
            />
            <span className="text-sm">Customer Rating</span>
          </label>
        </div>
      </div>

      {/* Clear Filters */}
      <button
        onClick={() => {
          setSelectedCategory('all');
          setPriceRange([0, 5000]);
          setSelectedSize('all');
          setSortBy('popular');
        }}
        className="w-full py-2 border border-pink-600 text-pink-600 rounded-lg font-medium hover:bg-pink-50 transition-colors"
      >
        Clear All Filters
      </button>
    </div>
  );
}




