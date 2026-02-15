import React from "react";

const About = () => {
  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Welcome to ShopEase
            </h1>
            <p className="text-gray-700 text-lg mb-4">
              ShopEase is your one-stop online store for trending fashion, gadgets,
              and lifestyle essentials. We deliver high-quality products right to your doorstep.
            </p>
            <p className="text-gray-700 text-lg">
              Our mission is to provide an effortless shopping experience with fast
              delivery, excellent support, and products you can trust.
            </p>
          </div>
          <div className="md:w-1/2">
            <img
              src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80"
              alt="Online shopping concept"
              className="w-full rounded-xl shadow-xl"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-20 grid md:grid-cols-3 gap-8">
        <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition duration-300">
          <img
            src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=600&q=80"
            alt="Fast delivery package"
            className="w-full h-56 object-cover rounded mb-6"
            loading="lazy"
          />
          <h2 className="text-2xl font-bold mb-2">Fast Delivery</h2>
          <p className="text-gray-600">
            Enjoy fast and reliable delivery for all your orders, anywhere.
          </p>
        </div>

        <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition duration-300">
          <img
            src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=600&q=80"
            alt="Quality products on display"
            className="w-full h-56 object-cover rounded mb-6"
            loading="lazy"
          />
          <h2 className="text-2xl font-bold mb-2">Quality Products</h2>
          <p className="text-gray-600">
            We carefully select every item to ensure the best quality for our customers.
          </p>
        </div>

        <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition duration-300">
          <img
            src="https://images.unsplash.com/photo-1556740749-887f6717d7e4?auto=format&fit=crop&w=600&q=80"
            alt="Customer support representative"
            className="w-full h-56 object-cover rounded mb-6"
            loading="lazy"
          />
          <h2 className="text-2xl font-bold mb-2">24/7 Support</h2>
          <p className="text-gray-600">
            Our friendly support team is available around the clock to help you.
          </p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="bg-gray-100 py-20">
        <div className="container mx-auto px-4 md:flex md:items-center md:gap-12">
          <div className="md:w-1/2">
            <img
              src="https://images.unsplash.com/photo-1497493292307-31c376b6e479?auto=format&fit=crop&w=800&q=80"
              alt="Team collaborating"
              className="w-full rounded-xl shadow-xl mb-6 md:mb-0"
              loading="lazy"
            />
          </div>
          <div className="md:w-1/2">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
            <p className="text-gray-700 mb-4">
              ShopEase started with a vision to make online shopping simple, enjoyable,
              and reliable. We carefully curate products that add value and style to your life.
            </p>
            <p className="text-gray-700">
              Our dedicated team ensures fast delivery, high-quality products, and
              excellent customer service. We are committed to making every shopping
              experience seamless and satisfying.
            </p>
          </div>
        </div>
      </section>

      {/* Meet the Team Section */}
      
    </div>
  );
};

export default About;
