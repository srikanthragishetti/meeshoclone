import Banner from './Banner';
import ProductCard from './ProductCard';
import Sidebar from './Sidebar';
import { useMeesho } from '../context/MeeshoContext';



export default function Home() {
  const { filteredProducts } = useMeesho();

  return (
    <div className="bg-gray-50">
      {/* Banner */}
      <Banner />
       

      {/* Main Content */}
      <div className="max-w-7xl mx-auto mt-6">
        <div className="flex gap-6">
          {/* Sidebar - Hidden on mobile */}
          <div className="hidden lg:block sticky top-32 h-[calc(100vh-140px)]">
            <Sidebar />
          </div>

          {/* Products Grid */}
          <div className="flex-1 px-4">
            <div className="mb-4">
              <h2 className="text-2xl font-bold text-gray-800">
                Products For You
              </h2>
              <p className="text-gray-600 text-sm mt-1">
                {filteredProducts.length} products found
              </p>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-xl text-gray-600">No products found</p>
                <p className="text-gray-500 mt-2">Try adjusting your filters</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 pb-8">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}



