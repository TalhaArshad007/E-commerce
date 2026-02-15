import React, { useContext } from "react";
import { AppContext } from "../context/AppStore";
import { FiShoppingCart, FiX } from "react-icons/fi";

const Whishlist = () => {
  const { wishlistItems, removeFromCart, addToCart, toggleWishlist } = useContext(AppContext);

  if (wishlistItems.length === 0) return <h2 className="text-center mt-10">Your Wishlist is empty</h2>;

  return (
    <div className="min-h-screen py-10 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">My Wishlist</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {wishlistItems.map((item) => (
            <div key={item.id} className="bg-white rounded-xl border border-gray-200 shadow-md p-4">
              <img src={item.imgSrc} alt={item.title} className="w-full h-48 object-contain mb-4" />
              <h3 className="font-semibold text-gray-900">{item.title}</h3>
              <p className="text-gray-500 text-sm">{item.category}</p>
              <div className="flex justify-between mt-4">
                <span className="font-bold text-gray-900">${item.price}</span>
                <div className="flex gap-2">
                  <button
                    onClick={() => addToCart(item)}
                    className="bg-gray-900 text-white px-3 py-1 rounded-lg text-xs"
                  >
                    Add to Cart
                  </button>
                  <button
                    onClick={() => toggleWishlist(item)}
                    className="bg-red-500 text-white px-3 py-1 rounded-lg text-xs"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Whishlist;
