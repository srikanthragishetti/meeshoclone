import { Search, ShoppingCart, Heart, User, Download, Menu, X } from 'lucide-react';
import { useMeesho } from '../context/MeeshoContext';
import { useState } from 'react';

export default function Header() {
  const { 
    searchQuery, 
    setSearchQuery, 
    cart, 
    wishlist, 
    isAuthenticated,
    currentUser,
    setCurrentPage,
    setIsAuthenticated,
    setCurrentUser
  } = useMeesho();

  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentUser(null);
    setShowUserMenu(false);
    setCurrentPage('home');
  };

  return (
    <header className="bg-white shadow-md fixed top-0 left-0 right-0 z-50 ">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <div 
            className="flex items-center gap-2 cursor-pointer flex-shrink-0"
            onClick={() => setCurrentPage('home')}
          >
            <img src="/assets/meeshologo.png" alt="Meesho Logo"  className="h-10 w-100 mr-7" /> 
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden"
            onClick={() => setShowMobileMenu(!showMobileMenu)}
          >
            {showMobileMenu ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex flex-1 max-w-2xl">
            <div className="relative w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="search"
                placeholder="Try Saree, Kurti or Search by Product Code"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-gray-500"
              />
            </div>
          </div>

          {/* Right Side Icons */}
          <div className="hidden lg:flex items-center gap-6">
            {/* Download App */}
            <button className="flex items-center gap-2 text-gray-700 hover:text-black-600 transition-colors">
              
              <a target ="_blank" href="https://play.google.com/store/apps/details?id=com.meesho.supply&pid=pow_website&c=pow&pow_click_page_type=HP&pow_distinct_id=199bf86ea25891-095fbf82b94b618-26011051-144000-199bf86ea26149f"> 
              <span className="text-sm font-medium">
                
                <img
                  src="https://images.meesho.com/images/pow/playstore-icon-big.webp"
                  alt="Google Play"
                  className="h-10 cursor-pointer hover:scale-105 transition-transform"
                />
                </span> 
                </a>
              
            </button>

            {/* Become Supplier */}
            <button className="text-sm font-medium text-gray-700 hover:text-pink-600 transition-colors">
              Become a Supplier  
            </button>|

            {/* Profile & Orders */}
            <div className="relative">
              <button 
                className="flex items-center gap-2 text-gray-700 hover:text-pink-600 transition-colors"
                onClick={() => setShowUserMenu(!showUserMenu)}
              >
                <User size={20} />
                <span className="text-sm font-medium ">
                  {isAuthenticated ? currentUser?.name : 'Profile'} 
                </span> 
              </button> 

              {/* User Dropdown */}
              {showUserMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg py-2">
                  {isAuthenticated ? (
                    <>
                      <button 
                        onClick={() => { setCurrentPage('cart'); setShowUserMenu(false);  } }
                        className="w-full text-left px-4 py-2 hover:bg-gray-100 text-sm"
                      >
                        My Orders
                      </button>
                      <button 
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 hover:bg-gray-100 text-sm text-red-600"
                      >
                        Logout
                      </button>
                    </>
                  ) : (
                    <button 
                      onClick={() => { setCurrentPage('auth'); setShowUserMenu(false); }}
                      className="w-full text-left px-4 py-2 hover:bg-gray-100 text-sm"
                    >
                      Sign In / Sign Up
                    </button>
                  )}
                </div>
              )}
            </div> |

            {/* Wishlist */}
            <button 
              onClick={() => setCurrentPage('wishlist')}
              className="relative flex items-center gap-2 text-gray-700 hover:text-pink-600 transition-colors"
            >
              <Heart size={20} fill={wishlist.length > 0 ? '#9F2089' : 'none'} />
              <span className="text-sm font-medium">Wishlist</span> 
              {wishlist.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-pink-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>|

            {/* Cart */}
            <button 
              onClick={() => setCurrentPage('cart')}
              className="relative flex items-center gap-2 text-gray-700 hover:text-pink-600 transition-colors"
            >
              <ShoppingCart size={20} />
              <span className="text-sm font-medium">Cart</span>
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-pink-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cart.length}
                </span>
              )}
            </button> 
          </div>

          {/* Mobile Icons */}
          <div className="flex lg:hidden items-center gap-4">
            <button onClick={() => setCurrentPage('wishlist')} className="relative">
              <Heart size={20} />
              {wishlist.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-pink-600 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>
            <button onClick={() => setCurrentPage('cart')} className="relative">
              <ShoppingCart size={20} />
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-pink-600 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                  {cart.length}
                </span> 
              )}
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="md:hidden mt-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-pink-500"
            />
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {showMobileMenu && (
        <div className="lg:hidden border-t border-gray-200 bg-white">
          <div className="px-4 py-3 space-y-2">
            <button className="w-full text-left py-2 text-sm font-medium">Download App</button>
            <button className="w-full text-left py-2 text-sm font-medium">Become a Supplier</button>
            {isAuthenticated ? (
              <>
                <button onClick={() => { setCurrentPage('cart'); setShowMobileMenu(false); }} className="w-full text-left py-2 text-sm font-medium">My Orders</button>
                <button onClick={handleLogout} className="w-full text-left py-2 text-sm font-medium text-red-600">Logout</button>
              </>
            ) : (
              <button onClick={() => { setCurrentPage('auth'); setShowMobileMenu(false); }} className="w-full text-left py-2 text-sm font-medium">Sign In / Sign Up</button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}