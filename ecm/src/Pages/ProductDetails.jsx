import React, { useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppStore";
import { FiHeart, FiShoppingCart, FiPlus, FiMinus } from "react-icons/fi";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { items, cartItems, toggleWishlist, wishlistItems, addToCart, incrementQty, decrementQty } =
    useContext(AppContext);

  const product = items.find((item) => item.id === parseInt(id));
  if (!product)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-600">Product not found</h2>
          <button
            onClick={() => navigate("/")}
            className="mt-4 px-6 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );

  const isWishlisted = wishlistItems.some((item) => item.id === product.id);

  // Get current quantity from cart
  const cartProduct = cartItems.find((item) => item.id === product.id);
  const quantity = cartProduct ? cartProduct.qty : 0;

  // Handle increment/decrement
  const handleIncrement = () => {
    if (!cartProduct) {
      addToCart(product);
    } else {
      incrementQty(product.id);
    }
  };

  const handleDecrement = () => {
    if (cartProduct) decrementQty(product.id);
  };

  return (
    <div className="min-h-screen bg-gray-100 py-4">
      <div className="max-w-4xl mx-auto px-4">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-600 mb-4">
          <button onClick={() => navigate("/")} className="hover:text-blue-600">Home</button>
          <span>/</span>
          <span className="text-gray-900">{product.name}</span>
        </nav>

        <div className="bg-white rounded-lg shadow-sm p-6 flex flex-col lg:flex-row gap-8">
          {/* Product Image */}
          <div className="flex-1">
            <img
              src={product.imgSrc}
              alt={product.name}
              className="w-full h-96 object-contain rounded-lg"
            />
          </div>

          {/* Product Info */}
          <div className="flex-1 flex flex-col gap-4">
            <h1 className="text-2xl font-medium text-gray-900">{product.name}</h1>

            {/* Price */}
            <div className="text-3xl font-light text-gray-900">${product.price}</div>

            {/* Description */}
            <p className="text-gray-600 text-sm leading-relaxed">{product.description}</p>

            {/* Quantity Selector */}
            <div className="flex items-center gap-4">
              <label className="text-sm font-medium">Quantity:</label>
              <div className="flex items-center border border-gray-300 rounded">
                <button
                  onClick={handleDecrement}
                  className="px-3 py-2 hover:bg-gray-100 transition-colors"
                >
                  <FiMinus size={14} />
                </button>
                <span className="px-4 py-2 border-l border-r border-gray-300 min-w-12 text-center">
                  {quantity}
                </span>
                <button
                  onClick={handleIncrement}
                  className="px-3 py-2 hover:bg-gray-100 transition-colors"
                >
                  <FiPlus size={14} />
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3 pt-4">
              <button
                onClick={() => addToCart(product)}
                className="flex-1 bg-orange-500 hover:bg-orange-600 text-white py-3 px-6 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
              >
                <FiShoppingCart size={20} />
                {quantity > 0 ? "Update Cart" : "Add to Cart"}
              </button>

              <div
                onClick={() => toggleWishlist(product)}
                className={`p-3 rounded-full border cursor-pointer transition-colors duration-300 ${
                  isWishlisted ? "bg-red-500 text-white border-red-500" : "border-gray-300 text-gray-700 hover:bg-gray-100"
                }`}
              >
                <FiHeart size={20} fill={isWishlisted ? "currentColor" : "none"} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
