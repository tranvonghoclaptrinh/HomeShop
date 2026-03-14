import { Search, ShoppingCart, Heart, User, Menu } from 'lucide-react';
import { useState, useEffect } from 'react';

export function Navbar() {
  const [cartCount] = useState(3);
  const [wishlistCount] = useState(5);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isCollapsed = isScrolled && !isHovered;

  return (
    <header 
      className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-white/20 transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="container mx-auto px-4">
        {/* Top bar - Hidden when collapsed */}
        <div 
          className={`flex items-center justify-between gap-8 transition-all duration-300 overflow-hidden ${
            isCollapsed ? 'max-h-0 py-0' : 'max-h-32 py-4'
          }`}
        >
          {/* Logo */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <div className="bg-gradient-to-br from-[#2563EB] to-[#F97316] w-10 h-10 rounded-lg flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-xl">H</span>
            </div>
            <span className="text-xl font-bold text-gray-800">HomeShop</span>
          </div>

          {/* Search bar */}
          <div className="hidden md:flex flex-1 max-w-2xl">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search for appliances, products..."
                className="w-full px-4 py-2.5 pl-12 bg-white/50 backdrop-blur border border-gray-200/50 rounded-full focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent focus:bg-white transition-all"
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            </div>
          </div>

          {/* Icons */}
          <div className="flex items-center gap-4">
            <button className="relative p-2 hover:bg-white/50 rounded-full transition-colors">
              <Heart className="w-6 h-6 text-gray-700" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#F97316] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-semibold">
                  {wishlistCount}
                </span>
              )}
            </button>
            <button className="relative p-2 hover:bg-white/50 rounded-full transition-colors">
              <ShoppingCart className="w-6 h-6 text-gray-700" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#F97316] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-semibold">
                  {cartCount}
                </span>
              )}
            </button>
            <button className="p-2 hover:bg-white/50 rounded-full transition-colors">
              <User className="w-6 h-6 text-gray-700" />
            </button>
            <button className="md:hidden p-2 hover:bg-white/50 rounded-full transition-colors">
              <Menu className="w-6 h-6 text-gray-700" />
            </button>
          </div>
        </div>

        {/* Navigation menu - Always visible */}
        <nav 
          className={`hidden md:flex items-center justify-center gap-8 border-t border-gray-200/30 transition-all duration-300 ${
            isCollapsed ? 'py-3' : 'py-4'
          }`}
        >
          <a href="#" className="text-[#2563EB] font-medium hover:text-blue-700 transition-colors">
            Home
          </a>
          <a href="#" className="text-gray-700 hover:text-[#2563EB] transition-colors">
            Products
          </a>
          <a href="#" className="text-gray-700 hover:text-[#2563EB] transition-colors">
            Categories
          </a>
          <a href="#" className="text-gray-700 hover:text-[#2563EB] transition-colors">
            Promotions
          </a>
          <a href="#" className="text-gray-700 hover:text-[#2563EB] transition-colors">
            About
          </a>
          <a href="#" className="text-gray-700 hover:text-[#2563EB] transition-colors">
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}