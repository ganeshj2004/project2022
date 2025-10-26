import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X, GraduationCap } from 'lucide-react';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAcademicOpen, setIsAcademicOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="bg-gradient-to-br from-yellow-400 to-yellow-600 p-2 rounded-full">
              <GraduationCap className="h-8 w-8 text-green-800" />
            </div>
            <div>
              <h1 className="text-2xl font-serif font-bold text-green-800 group-hover:text-green-700 transition-colors">
                Al Kabir OLP
              </h1>
              <p className="text-xs text-gray-600">Excellence in Education</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link
              to="/"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 ${
                isActive('/') 
                  ? 'text-yellow-600 bg-yellow-50 border-b-2 border-yellow-600' 
                  : 'text-gray-700 hover:text-yellow-600 hover:bg-yellow-50'
              }`}
            >
              Home
            </Link>
            <Link
              to="/about"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 ${
                isActive('/about') 
                  ? 'text-yellow-600 bg-yellow-50 border-b-2 border-yellow-600' 
                  : 'text-gray-700 hover:text-yellow-600 hover:bg-yellow-50'
              }`}
            >
              About Us
            </Link>
            
            {/* Academic Dropdown */}
            <div className="relative">
              <button
                onMouseEnter={() => setIsAcademicOpen(true)}
                onMouseLeave={() => setIsAcademicOpen(false)}
                className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 ${
                  location.pathname.startsWith('/academic') 
                    ? 'text-yellow-600 bg-yellow-50' 
                    : 'text-gray-700 hover:text-yellow-600 hover:bg-yellow-50'
                }`}
              >
                Academic
                <ChevronDown className={`ml-1 h-4 w-4 transition-transform duration-200 ${isAcademicOpen ? 'rotate-180' : ''}`} />
              </button>
              <div
                className={`absolute top-full left-0 mt-1 w-48 bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5 transition-all duration-200 ${
                  isAcademicOpen ? 'opacity-100 visible transform scale-100' : 'opacity-0 invisible transform scale-95'
                }`}
                onMouseEnter={() => setIsAcademicOpen(true)}
                onMouseLeave={() => setIsAcademicOpen(false)}
              >
                <Link
                  to="/academic/syllabus"
                  className="block px-4 py-3 text-sm text-gray-700 hover:bg-yellow-50 hover:text-yellow-600 transition-colors"
                >
                  Syllabus
                </Link>
                <Link
                  to="/academic/exam"
                  className="block px-4 py-3 text-sm text-gray-700 hover:bg-yellow-50 hover:text-yellow-600 transition-colors"
                >
                  Exam
                </Link>
                <Link
                  to="/academic/result"
                  className="block px-4 py-3 text-sm text-gray-700 hover:bg-yellow-50 hover:text-yellow-600 transition-colors"
                >
                  Result
                </Link>
              </div>
            </div>

            <Link
              to="/circulars"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 ${
                isActive('/circulars') 
                  ? 'text-yellow-600 bg-yellow-50 border-b-2 border-yellow-600' 
                  : 'text-gray-700 hover:text-yellow-600 hover:bg-yellow-50'
              }`}
            >
              Circulars
            </Link>
            <Link
              to="/contact"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 ${
                isActive('/contact') 
                  ? 'text-yellow-600 bg-yellow-50 border-b-2 border-yellow-600' 
                  : 'text-gray-700 hover:text-yellow-600 hover:bg-yellow-50'
              }`}
            >
              Contact Us
            </Link>
            <Link
              to="/gallery"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 ${
                isActive('/gallery') 
                  ? 'text-yellow-600 bg-yellow-50 border-b-2 border-yellow-600' 
                  : 'text-gray-700 hover:text-yellow-600 hover:bg-yellow-50'
              }`}
            >
              Gallery
            </Link>
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-yellow-600 hover:bg-yellow-50 transition-colors"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div className={`md:hidden transition-all duration-300 ${isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
          <div className="px-2 pt-2 pb-3 space-y-1">
            <Link to="/" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-yellow-600 hover:bg-yellow-50 transition-colors">
              Home
            </Link>
            <Link to="/about" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-yellow-600 hover:bg-yellow-50 transition-colors">
              About Us
            </Link>
            <div className="pl-3">
              <p className="text-sm font-medium text-gray-500 mb-2">Academic</p>
              <Link to="/academic/syllabus" className="block px-3 py-2 rounded-md text-sm text-gray-700 hover:text-yellow-600 hover:bg-yellow-50 transition-colors">
                Syllabus
              </Link>
              <Link to="/academic/exam" className="block px-3 py-2 rounded-md text-sm text-gray-700 hover:text-yellow-600 hover:bg-yellow-50 transition-colors">
                Exam
              </Link>
              <Link to="/academic/result" className="block px-3 py-2 rounded-md text-sm text-gray-700 hover:text-yellow-600 hover:bg-yellow-50 transition-colors">
                Result
              </Link>
            </div>
            <Link to="/circulars" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-yellow-600 hover:bg-yellow-50 transition-colors">
              Circulars
            </Link>
            <Link to="/contact" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-yellow-600 hover:bg-yellow-50 transition-colors">
              Contact Us
            </Link>
            <Link to="/gallery" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-yellow-600 hover:bg-yellow-50 transition-colors">
              Gallery
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;