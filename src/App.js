// App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import "./App.css";
import Products from "./Components/Products";
import About from "./Components/About";
import Contact from "./Components/Contact";

function Home() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h2>Modern Ecommerce Website</h2>
        <p>Buy the latest products at amazing prices.</p>
        <button>Shop Now</button>
      </div>
    </section>
  );
}

function App() {

  return (
    <Router>
      <div className="app">

        {/* Navbar */}
        <nav className="navbar">
          <h1 className="logo">ShopEase</h1>

          <ul className="nav-links">
            <li>
              <Link to="/">Home</Link>
            </li>

            <li>
              <Link to="/products">Products</Link>
            </li>

            <li>
              <Link to="/about">About</Link>
            </li>

            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>

          <button className="cart-btn">Cart</button>
        </nav>

        {/* Pages */}
        <Routes>
          <Route path="/" element={<Home />} />

          <Route
            path="/products"
            element={<Products />}
          />

          <Route
            path="/about"
            element={<About />}
          />

          <Route
            path="/contact"
            element={<Contact />}
          />
        </Routes>


        <div>
          <Products/>
          <About/>
          <Contact/>
        </div>

        {/* Footer */}
        <footer className="footer">
          <p>© 2026 ShopEase. All Rights Reserved.</p>
        </footer>

      </div>
    </Router>
  );
}

export default App;