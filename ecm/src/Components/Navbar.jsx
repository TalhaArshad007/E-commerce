import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom"; // ✅ useNavigate import
import { FiShoppingCart, FiHeart, FiSearch, FiMenu, FiX } from "react-icons/fi";
import { AppContext } from "../context/AppStore";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { searchTerm, setSearchTerm } = useContext(AppContext);
  const { cartItems, wishlistItems } = useContext(AppContext);

  const [mobileSearchText, setMobileSearchText] = useState("");
  const navigate = useNavigate(); // ✅ navigation function

  // ✅ Search handle function
  const handleSearch = () => {
    if (searchTerm.trim() !== "") {
      navigate("/shop"); // shop page pe bhej do
    }
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="mx-auto px-2 sm:px-4 md:px-6 py-2 flex flex-wrap md:flex-nowrap items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <Link to="/" className="text-2xl font-bold text-blue-600">
            E-commerce
          </Link>
        </div>

        {/* Desktop Search */}
        <div className="hidden md:flex flex-1 justify-center px-2">
          <div className="w-full max-w-xs lg:max-w-md relative">
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSearch(); // ✅ Enter press
              }}
              className="w-full border border-gray-300 rounded-full py-2 px-4 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {searchTerm ? (
              <button
                onClick={() => setSearchTerm("")}
                className="absolute right-8 top-2.5 text-gray-400"
              >
                ×
              </button>
            ) : null}

            {/* ✅ Search icon clickable */}
            <FiSearch
              onClick={handleSearch}
              className="absolute right-3 top-2.5 text-gray-400 cursor-pointer"
              size={20}
            />
          </div>
        </div>

        {/* Desktop Menu + Icons */}
        <div className="flex items-center space-x-2 sm:space-x-3 md:space-x-6">
          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-6 font-medium text-gray-700">
            <Link to="/" className="hover:text-blue-600">Home</Link>
            <Link to="/shop" className="hover:text-blue-600">Shop</Link>
            <Link to="/about" className="hover:text-blue-600">About</Link>
          </div>

          {/* Wishlist */}
          <Link to="/whishlist" className="relative">
            <FiHeart size={24} className="text-gray-700 hover:text-red-500" />
            {wishlistItems && wishlistItems.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {wishlistItems.length}
              </span>
            )}
          </Link>

          {/* Cart */}
          <Link to="/cart" className="relative">
            <FiShoppingCart size={24} className="text-gray-700 hover:text-blue-600" />
            {cartItems.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {cartItems.length}
              </span>
            )}
          </Link>

          <Link
            to="/login"
            className="bg-blue-600 text-white px-3 py-1 rounded-full hover:bg-blue-700 transition duration-300 text-sm sm:text-base"
          >
            Login
          </Link>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden focus:outline-none"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 px-2 sm:px-4 py-2">
          {/* Mobile Search */}
          <div className="mb-2 relative">
            <input
              type="text"
              placeholder="Search products..."
              value={mobileSearchText}
              onChange={(e) => setMobileSearchText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") navigate("/shop"); // ✅ Enter for mobile search
              }}
              className="w-full border border-gray-300 rounded-full py-2 px-4 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {mobileSearchText ? (
              <button
                onClick={() => setMobileSearchText("")}
                className="absolute right-8 top-2.5 text-gray-400"
              >
                ×
              </button>
            ) : null}

            {/* ✅ Mobile Search Icon */}
            <FiSearch
              onClick={() => navigate("/shop")}
              className="absolute right-3 top-2.5 text-gray-400 cursor-pointer"
              size={20}
            />
          </div>

          {/* Mobile Links */}
          <div className="flex flex-col space-y-1">
            <Link to="/" className="block py-2 text-gray-700 hover:bg-gray-100" onClick={() => setMenuOpen(false)}>Home</Link>
            <Link to="/shop" className="block py-2 text-gray-700 hover:bg-gray-100" onClick={() => setMenuOpen(false)}>Shop</Link>
            <Link to="/about" className="block py-2 text-gray-700 hover:bg-gray-100" onClick={() => setMenuOpen(false)}>About</Link>
            <Link to="/whishlist" className="block py-2 text-gray-700 hover:bg-gray-100" onClick={() => setMenuOpen(false)}>Wishlist</Link>
            <Link to="/cart" className="block py-2 text-gray-700 hover:bg-gray-100" onClick={() => setMenuOpen(false)}>Cart</Link>
            <Link to="/login" className="block py-2 text-gray-700 hover:bg-gray-100" onClick={() => setMenuOpen(false)}>Login</Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
