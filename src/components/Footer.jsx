
import React, { useState, useEffect } from "react";
import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, ArrowUp } from "lucide-react";

// ...existing code...
export default function Footer() {
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTopBtn(window.scrollY > 300); // show after scrolling 300px
    };
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-gray-900 text-white mt-12 relative">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">Meesho</h3>
            <p className="text-gray-400 text-sm mb-4">
              India's leading reselling platform. Shop for quality products at lowest prices.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-pink-500 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="hover:text-pink-500 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="hover:text-pink-500 transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="hover:text-pink-500 transition-colors">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Shop Categories */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Shop by Category</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Women Ethnic</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Women Western</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Men</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Kids</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Home & Kitchen</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Beauty & Health</a></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Customer Service</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Track Order</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Return Order</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Cancel Order</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Shipping Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Contact Us</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li className="flex items-center gap-2">
                <Mail size={16} />
                <a href="mailto:support@meesho.com" className="hover:text-white transition-colors">
                  support@meesho.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} />
                <a href="tel:+918080808080" className="hover:text-white transition-colors">
                  +91 80808 08080
                </a>
              </li>
            </ul>
            <div className="mt-6">
              <h5 className="font-semibold mb-2">Download App</h5>
              <div className="flex gap-2">
                <a target ="_blank" rel="noreferrer" href="https://play.google.com/store/apps/details?id=com.meesho.supply&pid=pow_website&c=pow&pow_click_page_type=HP&pow_distinct_id=199bf86ea25891-095fbf82b94b618-26011051-144000-199bf86ea26149f">
                  <img
                    src="https://images.meesho.com/images/pow/playstore-icon-big.webp"
                    alt="Google Play"
                    className="h-10 cursor-pointer hover:scale-105 transition-transform"
                  />
                </a>

                <a target ="_blank" rel="noreferrer" href="https://apps.apple.com/us/app/meesho-online-shopping/id1457958492">
                  <img
                    src="https://images.meesho.com/images/pow/appstore-icon-big.webp"
                    alt="App Store"
                    className="h-10 cursor-pointer hover:scale-105 transition-transform"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © 2024 Meesho Clone. All rights reserved.
            </p>
            <div className="flex gap-6 text-gray-400 text-sm">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms & Conditions</a>
              <a href="#" className="hover:text-white transition-colors">Shipping Policy</a>
              <a href="#" className="hover:text-white transition-colors">Return Policy</a>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll to top button */}
      {showTopBtn && (
        <button
          aria-label="Scroll to top"
          onClick={scrollToTop}
          className="fixed right-6 bottom-6 z-50 bg-pink-600 hover:bg-pink-700 text-white p-3 rounded-full shadow-lg transition-transform hover:-translate-y-0.5"
        >
          <ArrowUp size={20} />
        </button>
      )}
    </footer>
  );
}
// ...existing code...