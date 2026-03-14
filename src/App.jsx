import React from "react";
import Header from "./layout/Header";
import Home from "./pages/Home";
import Blog from "./pages/Blog";
import Contact from "./pages/Contact";
import Productdetail from "./pages/Productdetail";

import { BrowserRouter, Route, Routes } from "react-router";
import Footer from "./layout/Footer";
import Product from "./pages/Product";

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/product" element={<Product />}/>
          <Route path="/product/:id" element={<Productdetail/>} />
        </Routes>
        <Footer/>
      </BrowserRouter>
    </>
  );
};

export default App;