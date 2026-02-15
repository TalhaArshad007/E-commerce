import React from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Home from "./Pages/Home";
import AppStore from "./context/AppStore";
import Cart from "./Pages/Cart";
import Login from "./Pages/Login";
import About from "./Pages/About";
import Shop from "./Pages/Shop";
import Whishlist from "./Pages/Whishlist";
import Footer from "./Components/Footer";
import ProductDetails from "./Pages/ProductDetails";
import Signup from "./Pages/Signup";

const AppWrapper = () => {
  const location = useLocation();

  // pages jahan footer hide krna h
  const hideFooterPages = ["/shop", "/cart", "/login", "/whishlist"];
  const hideFooter = hideFooterPages.includes(location.pathname);

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/login" element={<Login />} />
        <Route path="/about" element={<About />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/whishlist" element={<Whishlist />} />
        <Route path="/product/:id" element={<ProductDetails />} />
      </Routes>

      {!hideFooter && <Footer />}
    </>
  );
};

const App = () => {
  return (
    <AppStore>
      <BrowserRouter>
        <AppWrapper />
      </BrowserRouter>
    </AppStore>
  );
};

export default App;
