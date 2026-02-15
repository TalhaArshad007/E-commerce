import React, { useContext } from "react";
import { AppContext } from "../context/AppStore";
import { Link } from "react-router-dom";
import Heading from "./Heading";

const Homesecond = () => {
  const { items } = useContext(AppContext);

  return (
    <div className="py-8 sm:py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <Heading text="Feature" heading="Products" />

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 
                        gap-6 sm:gap-8 mt-6 justify-items-center">
          {items.slice(6, 10).map((item) => (
            <div
              key={item.id}
              className="w-full max-w-sm bg-white rounded-xl border border-gray-200 shadow-md 
                         hover:shadow-xl hover:-translate-y-1 transition-transform duration-300 group"
            >
              {/* Clickable Image */}
              <Link to={`/product/${item.id}`}>
                <div className="relative overflow-hidden rounded-t-xl">
                  <img
                    src={item.imgSrc}
                    alt={item.title}
                    className="w-full h-52 object-contain p-4 transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              </Link>

              {/* Product Info */}
              <div className="p-4">
                <h3 className="font-semibold text-gray-900 text-lg line-clamp-1 mb-1">
                  {item.title}
                </h3>
                <p className="text-gray-500 text-sm">{item.category}</p>
                <p className="text-gray-900 font-bold mt-2">${item.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Homesecond;
