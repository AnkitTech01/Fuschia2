import React, { useState, useEffect } from 'react';
import { Search, ShoppingBag, User, Menu, X, Leaf, Heart } from 'lucide-react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    'Face Care', 'Body Care', 'Hair Care', 'Wellness', 'Gifts', 'About'
  ];

  return (
    <header className={`fixed w-full top-0 z-50 transition-all duration-500 ${
      isScrolled ? 'bg-white shadow-lg py-2' : 'bg-white/90 backdrop-blur-sm py-4'
    }`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-r from-rose-400 to-pink-500 p-2 rounded-full">
              <Leaf className="text-white" size={24} />
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Fuschia</h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item}
                href="#"
                className="text-gray-700 hover:text-rose-600 font-medium transition-colors duration-300 relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-rose-500 group-hover:w-full transition-all duration-300"></span>
              </a>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-300">
              <Search className="text-gray-700" size={20} />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-300">
              <Heart className="text-gray-700" size={20} />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-300 relative">
              <ShoppingBag className="text-gray-700" size={20} />
              <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                2
              </span>
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-300">
              <User className="text-gray-700" size={20} />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 hover:bg-gray-100 rounded-full transition-colors duration-300"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg border-t">
            <nav className="py-4">
              {navItems.map((item) => (
                <a
                  key={item}
                  href="#"
                  className="block px-4 py-3 text-gray-700 hover:text-rose-600 hover:bg-rose-50 transition-colors duration-300"
                >
                  {item}
                </a>
              ))}
            </nav>
            <div className="flex justify-center space-x-4 py-4 border-t">
              <button className="p-3 hover:bg-gray-100 rounded-full transition-colors duration-300">
                <Search className="text-gray-700" size={20} />
              </button>
              <button className="p-3 hover:bg-gray-100 rounded-full transition-colors duration-300">
                <Heart className="text-gray-700" size={20} />
              </button>
              <button className="p-3 hover:bg-gray-100 rounded-full transition-colors duration-300 relative">
                <ShoppingBag className="text-gray-700" size={20} />
                <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  2
                </span>
              </button>
              <button className="p-3 hover:bg-gray-100 rounded-full transition-colors duration-300">
                <User className="text-gray-700" size={20} />
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;