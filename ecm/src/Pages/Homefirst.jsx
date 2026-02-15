import React, { useContext } from 'react'
import { Link } from "react-router-dom";
import { AppContext } from "../context/AppStore";

const Homefirst = () => {
  const { searchTerm, setSearchTerm } = useContext(AppContext);

  return (
     <div className="">
      {/* Hero Section */}
      <div className="mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 items-center">

          {/* Left Side Text */}
          <div className="w-full text-center md:text-left order-1">
            <h1 className="text-3xl sm:text-4xl md:text-4xl lg:text-5xl font-extrabold mt-2 text-gray-900 leading-tight">
              Your One-Stop <br className="hidden sm:block" />
              <span className="text-blue-600">Shopping Destination</span>
            </h1>
            <p className="sm:mt-4 text-sm  sm:text-lg md:text-lg text-black 
     max-w-full lg:max-w-2xl mx-auto md:mx-0">
              Explore fashion, gadgets, and lifestyle products at unbeatable
              prices. Shop smart, shop easy, only with us.
            </p>

            {/* Buttons */}
            <div className="mt-6 lg:mt-6 flex sm:flex-row gap-2 sm:gap-3 justify-center md:justify-start">
              <Link
                to="/shop"
                className="w-auto px-2 py-1 sm:px-3 sm:py-1.5 md:px-5 md:py-2.5 
               bg-blue-600 text-white font-medium rounded-md shadow-md 
               hover:bg-blue-700 transition-all duration-300 
               text-[10px] sm:text-xs md:text-sm"
              >
                Shop Now
              </Link>
              <Link
                to="/about"
                className="w-auto px-2 py-1 sm:px-3 sm:py-1.5 md:px-5 md:py-2.5 
               bg-white text-gray-800 font-medium rounded-md shadow 
               border border-gray-200 hover:bg-gray-50 transition-all duration-300 
               text-[10px] sm:text-xs md:text-sm"
              >
                Learn More
              </Link>
            </div>

            {/* Stats */}
            <div className="mt-8 sm:mt-8 grid grid-cols-3 gap-4 max-w-md mx-auto md:mx-0">
              <div className="text-center md:text-left">
                <div className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900">10K+</div>
                <div className="text-xs sm:text-sm text-gray-600">Products</div>
              </div>
              <div className="text-center md:text-left">
                <div className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900">5K+</div>
                <div className="text-xs sm:text-sm text-gray-600">Customers</div>
              </div>
              <div className="text-center md:text-left">
                <div className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900">100+</div>
                <div className="text-xs sm:text-sm text-gray-600">Brands</div>
              </div>
            </div>
          </div>

          {/* Right Side Image */}
          <div className="flex justify-center order-2">
            <div className="relative w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl">
              <img
                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80"
                alt="Modern Shopping Experience"
                className="w-full h-auto rounded-2xl  transform hover:scale-105 transition-transform duration-500"
              />

              {/* Floating Elements */}
              <div className="absolute -bottom-4 -left-4 bg-white p-3 rounded-xl shadow-lg hidden sm:block">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm">✓</span>
                  </div>
                  <span className="text-xs font-medium">Free Shipping</span>
                </div>
              </div>

              <div className="absolute -top-4 -right-4 bg-white p-3 rounded-xl shadow-lg hidden sm:block">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm">★</span>
                  </div>
                  <span className="text-xs font-medium">4.8 Rating</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Homefirst
