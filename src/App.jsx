
import { MeeshoProvider, useMeesho } from './context/MeeshoContext';
import Header from './components/Header';
import Navbar from './components/Navbar';
import Home from './components/Home';
import ProductDetail from './components/ProductDetail';

import Cart from './components/Cart';
import Wishlist from './components/Wishlist';
import Auth from './components/Auth';
import Footer from './components/Footer';


// import { BrowserRouter, Routes, Route } from 'react-router-dom';
// import Products from './components/Products';

function AppContent() {
  const { currentPage } = useMeesho();

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Fixed Header and Navbar */}
      {currentPage !== 'auth' && (      // Navbar and Header should not appear on Auth page                          
                                             //If currentPage is NOT 'auth', show the Header and Navbar.
        <>
          <Header />
          <Navbar />
        </>
        
      )}

      {/* Main Content - Proper spacing to avoid overlap // If currentPage = 'cart' → only <Cart /> shows.// Uses conditional rendering: only one component is shown at a time.*/  }

      <main  className={`flex-1 ${currentPage !== 'auth' ? 'mt-32 md:mt-36' : ''}`}>  
        
        {currentPage === 'home' && <Home />}         
        {currentPage === 'products' && <Home />}   
        
        {currentPage === 'productDetail' && <ProductDetail />}   
        {currentPage === 'cart' && <Cart />}                     
        {currentPage === 'wishlist' && <Wishlist />}                 
        {currentPage === 'auth' && <Auth />}                         

        
  

      </main>

      {/* Footer  Footer hidden on the auth page, visible everywhere else. */}
      {currentPage !== 'auth' && <Footer />} 
      
    </div>
  );
}

export default function App() {
  return (
    
    <MeeshoProvider>
      <AppContent />
    </MeeshoProvider>
    
  );
}


