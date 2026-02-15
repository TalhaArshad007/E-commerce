// src/Pages/Cart.js
import React, { useContext } from "react";
import { AppContext } from "../context/AppStore";
import { FiPlus, FiMinus, FiTrash2 } from "react-icons/fi";

const Cart = () => {
  const { cartItems, removeFromCart, incrementQty, decrementQty } = useContext(AppContext);

  const total = cartItems.reduce((sum, item) => sum + Number(item.price) * item.qty, 0);

  return (
    <div className="min-h-screen p-10 bg-gray-100">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">Your Cart</h2>

      {cartItems.length === 0 ? (
        <p className="text-gray-600">Your cart is empty.</p>
      ) : (
        <div className="space-y-6">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex flex-col sm:flex-row items-center justify-between bg-white p-4 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex items-center gap-4 flex-1 w-full">
                <img
                  src={item.imgSrc}
                  alt={item.title}
                  className="w-24 h-24 object-contain rounded"
                />
                <div>
                  <h3 className="font-semibold text-gray-900">{item.title}</h3>
                  <p className="text-gray-500">${Number(item.price).toFixed(2)}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 mt-4 sm:mt-0">
                <span className="text-gray-700 font-medium">Quantity:</span>
                <button
                  onClick={() => decrementQty(item.id)}
                  className="p-2 bg-gray-200 rounded hover:bg-gray-300 transition-colors"
                >
                  <FiMinus />
                </button>
                <span className="px-3 py-1 bg-gray-100 rounded text-gray-800 font-medium">
                  {item.qty}
                </span>
                <button
                  onClick={() => incrementQty(item.id)}
                  className="p-2 bg-gray-200 rounded hover:bg-gray-300 transition-colors"
                >
                  <FiPlus />
                </button>
              </div>

              <button
                onClick={() => removeFromCart(item.id)}
                className="mt-4 sm:mt-0 p-2 ms-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
              >
                <FiTrash2 />
              </button>
            </div>
          ))}

          <div className="text-right mt-6">
            <h3 className="text-2xl font-bold text-gray-900">
              Total: ${total.toFixed(2)}
            </h3>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
