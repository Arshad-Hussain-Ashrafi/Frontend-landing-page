import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Globe, Menu, X } from "lucide-react";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path, string) => location.pathname === path;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-200">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <Globe className="size-8 text-blue-600" />
            <span className="text-2xl">YourBrand</span>
          </Link>
          
          <nav className="hidden md:flex items-center gap-8">
            <Link
              to="/"
              className={`transition-colors ${
                isActive("/") ? "text-blue-600" : "text-gray-700 hover:text-blue-600"
              }`}
            >
              Home
            </Link>
            <Link
              to="/about"
              className={`transition-colors ${
                isActive("/about") ? "text-blue-600" : "text-gray-700 hover:text-blue-600"
              }`}
            >
              About
            </Link>
            <Link
              to="/services"
              className={`transition-colors ${
                isActive("/services") ? "text-blue-600" : "text-gray-700 hover:text-blue-600"
              }`}
            >
              Services
            </Link>
            <Link
              to="/pricing"
              className={`transition-colors ${
                isActive("/pricing") ? "text-blue-600" : "text-gray-700 hover:text-blue-600"
              }`}
            >
              Pricing
            </Link>
            <Link
              to="/contact"
              className={`transition-colors ${
                isActive("/contact") ? "text-blue-600" : "text-gray-700 hover:text-blue-600"
              }`}
            >
              Contact
            </Link>
          </nav>
          
          <div className="hidden md:flex items-center gap-4">
            <button variant="ghost"> Sign In </button>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded-lg"> Get Started </button>
          </div>
          
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
        
        {mobileMenuOpen && (
          <nav className="md:hidden py-4 space-y-4 border-t border-gray-200">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className={`block py-2 transition-colors ${
                isActive("/") ? "text-blue-600" : "text-gray-700 hover:text-blue-600"
              }`}
            >
              Home
            </Link>
            <Link
              to="/about"
              onClick={() => setMobileMenuOpen(false)}
              className={`block py-2 transition-colors ${
                isActive("/about") ? "text-blue-600" : "text-gray-700 hover:text-blue-600"
              }`}
            >
              About
            </Link>
            <Link
              to="/services"
              onClick={() => setMobileMenuOpen(false)}
              className={`block py-2 transition-colors ${
                isActive("/services") ? "text-blue-600" : "text-gray-700 hover:text-blue-600"
              }`}
            >
              Services
            </Link>
            <Link
              to="/pricing"
              onClick={() => setMobileMenuOpen(false)}
              className={`block py-2 transition-colors ${
                isActive("/pricing") ? "text-blue-600" : "text-gray-700 hover:text-blue-600"
              }`}
            >
              Pricing
            </Link>
            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className={`block py-2 transition-colors ${
                isActive("/contact") ? "text-blue-600" : "text-gray-700 hover:text-blue-600"
              }`}
            >
              Contact
            </Link>
            <div className="flex flex-col gap-2 pt-4">
              <button variant="ghost" className="w-full">Sign In</button>
              <button className="w-full bg-blue-600 hover:bg-blue-700">Get Started</button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
