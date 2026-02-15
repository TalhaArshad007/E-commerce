import React from 'react';
import Heading from './Heading';

const Homecenter = () => {
  return (
    <div className="w-full bg-gray-50 py-12 px-4 flex flex-col items-center">

      {/* Section Heading */}
     <Heading text="Why Choose" heading="Our Prodcuts"/>

      {/* Feature 1 */}
      <div className="flex flex-col md:flex-row items-center bg-white rounded-xl shadow-md p-6 mb-8 w-full gap-6">
        <img
          src="https://picsum.photos/id/1018/400/300"
          alt="Fast Delivery"
          className="md:w-2/5 w-full rounded-lg object-cover h-48"
        />
        <div className="md:w-3/5 text-center md:text-left">
          <h2 className="text-xl font-semibold text-gray-800 mb-3">Fast Delivery</h2>
          <p className="text-gray-600 mb-4 text-sm leading-relaxed">
            Get your orders delivered quickly and safely with our reliable shipping service. 
            We ensure timely delivery with real-time tracking.
          </p>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 transition-colors shadow-sm">
            Learn More
          </button>
        </div>
      </div>

      {/* Feature 2 */}
      <div className="flex flex-col md:flex-row-reverse items-center bg-white rounded-xl shadow-md p-6 w-full gap-6">
        <img
          src="https://picsum.photos/id/1025/400/300"
          alt="Premium Quality"
          className="md:w-2/5 w-full rounded-lg object-cover h-48"
        />
        <div className="md:w-3/5 text-center md:text-left">
          <h2 className="text-xl font-semibold text-gray-800 mb-3">Premium Quality</h2>
          <p className="text-gray-600 mb-4 text-sm leading-relaxed">
            We provide top-quality products that are stylish, durable, and reliable. 
            Each item undergoes rigorous quality checks.
          </p>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 transition-colors shadow-sm">
            Learn More
          </button>
        </div>
      </div>

    </div>
  );
};

export default Homecenter;