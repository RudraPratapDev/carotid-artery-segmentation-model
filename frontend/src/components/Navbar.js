import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Heart, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <Heart className="h-8 w-8 text-medical-600" />
              <span className="text-xl font-bold text-gray-900">CarotidAI</span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive('/') 
                  ? 'text-medical-600 bg-medical-50' 
                  : 'text-gray-700 hover:text-medical-600'
              }`}
            >
              Home
            </Link>
            <Link
              to="/segmentation"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive('/segmentation') 
                  ? 'text-medical-600 bg-medical-50' 
                  : 'text-gray-700 hover:text-medical-600'
              }`}
            >
              Segmentation
            </Link>
            <Link
              to="/team"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive('/team') 
                  ? 'text-medical-600 bg-medical-50' 
                  : 'text-gray-700 hover:text-medical-600'
              }`}
            >
              Team
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-medical-600 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
              <Link
                to="/"
                className={`block px-3 py-2 rounded-md text-base font-medium ${
                  isActive('/') 
                    ? 'text-medical-600 bg-medical-50' 
                    : 'text-gray-700 hover:text-medical-600'
                }`}
                onClick={() => setIsOpen(false)}
              >
                Home
              </Link>
              <Link
                to="/segmentation"
                className={`block px-3 py-2 rounded-md text-base font-medium ${
                  isActive('/segmentation') 
                    ? 'text-medical-600 bg-medical-50' 
                    : 'text-gray-700 hover:text-medical-600'
                }`}
                onClick={() => setIsOpen(false)}
              >
                Segmentation
              </Link>
              <Link
                to="/team"
                className={`block px-3 py-2 rounded-md text-base font-medium ${
                  isActive('/team') 
                    ? 'text-medical-600 bg-medical-50' 
                    : 'text-gray-700 hover:text-medical-600'
                }`}
                onClick={() => setIsOpen(false)}
              >
                Team
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;