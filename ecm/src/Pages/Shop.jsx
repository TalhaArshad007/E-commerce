import React, { useContext, useState } from "react";
import { FiHeart, FiShoppingCart, FiStar } from "react-icons/fi";
import { AppContext } from "../context/AppStore";
import Heading from "./Heading";

const Shop = () => {
  const { items, addToCart, wishlistItems, toggleWishlist, searchTerm } =
    useContext(AppContext);

  const filteredItems = items.filter((item) =>
    item.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // top-level hook for cart hover state
  const [cartHover, setCartHover] = useState({});

  return (
    <div className="min-h-screen py-10 bg-gray-50">
      <div className="container mx-auto px-4">
        <Heading text="Our" heading="Products" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredItems.map((item) => {
            const isWishlisted = wishlistItems.find((i) => i.id === item.id);
            const isHovered = cartHover[item.id] || false;

            return (
              <div
                key={item.id}
                className="bg-gradient-to-br from-white to-gray-50 rounded-xl border border-gray-200 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="relative">
                  <img
                    src={item.imgSrc}
                    alt={item.title}
                    className="w-full h-48 object-contain p-4 rounded-t-xl transition-transform duration-300 group-hover:scale-105"
                  />

                  {/* Heart button - always visible */}
                  <button
                    onClick={() => toggleWishlist(item)}
                    className={`absolute top-3 right-3 p-2 rounded-full shadow transition-all duration-300 cursor-pointer
                      ${isWishlisted || isHovered ? "bg-red-500" : "bg-white hover:bg-red-200"}`}
                  >
                    <FiHeart
                      size={16}
                      className={`transition-colors duration-300 ${
                        isWishlisted || isHovered
                          ? "text-white"
                          : "text-gray-600 hover:text-red-600"
                      }`}
                    />
                  </button>
                </div>

                <div className="p-4">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="font-semibold text-gray-900 text-base line-clamp-1">
                        {item.title}
                      </h3>
                      <p className="text-gray-500 text-xs">{item.category}</p>
                    </div>
                    <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded-full">
                      <FiStar size={12} className="text-yellow-500" />
                      <span className="text-xs font-semibold text-yellow-700">
                        4.5
                      </span>
                    </div>
                  </div>

                  {/* Price & Add to Cart */}
                  <div className="flex items-center justify-between mt-4">
                    <span className="text-lg font-bold text-gray-900">
                      ${item.price}
                    </span>

                    <button
                      onClick={() => addToCart(item)}
                      onMouseEnter={() =>
                        setCartHover((prev) => ({ ...prev, [item.id]: true }))
                      }
                      onMouseLeave={() =>
                        setCartHover((prev) => ({ ...prev, [item.id]: false }))
                      }
                      className="px-4 py-2 rounded-lg shadow-md flex items-center gap-2 transition-all duration-300
                        bg-gray-900 hover:bg-gray-100 cursor-pointer hover:text-gray-900 text-white"
                    >
                      <FiShoppingCart
                        size={16}
                        className="transition-colors duration-300"
                      />
                      <span className="hidden sm:block text-xs font-medium ">
                        Add
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Shop;
