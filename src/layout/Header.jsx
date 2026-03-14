import React from "react";
import { NavLink } from "react-router-dom"; 

const Header = () => {
  return (
    <header>
      <div className="greenheader">
        <h6>
          FREE delivery &amp; 40% Discount for next 3 orders! Place your 1st
          order in.
        </h6>
      </div>

      <nav className="navbar navbar-expand-lg">
        <div className="container-fluid">
          <img
            src="https://klbtheme.com/supgor/wp-content/uploads/2025/10/logo-dark-2.png"
            alt="Bootstrap"
            className="logo"
          />
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="location">
                <i className="fa-solid fa-location-dot" />
                <h6>
                  All your <br />
                  Location
                </h6>
              </li>
              <li className="user">
                <i className="fa-solid fa-circle-user" />
              </li>
              <li className="heart">
                <i className="fa-solid fa-heart" />
              </li>
              <li className="cart">
                <i className="fa-solid fa-cart-arrow-down" />
              </li>
              <li className="change">
                <i className="fa-solid fa-rotate-right" />
              </li>
              <li className="balance">
                <h6>
                  $0.00 <br />
                  <p>Your Cart</p>
                </h6>
              </li>
            </ul>
            <form className="d-flex mx-auto" role="search">
              <input
                className="form-control me-2"
                type="search"
                placeholder="Search"
                aria-label="Search"
              />
              <button className="btn btn-outline-success" type="submit">
                Search
              </button>
            </form>
          </div>
        </div>
      </nav>

      <nav className="navbar navbar-expand-lg">
        <div className="container-fluid">
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav mx-auto">
              <li className="nav-item me-3">
                <NavLink to="/">Home</NavLink>
              </li>
               <li className="nav-item me-3">
                <NavLink to="/product">Product</NavLink>
              </li>
              <li className="nav-item me-3">
                <NavLink to="/blog">Blog</NavLink>
              </li>
              <li className="nav-item me-3">
                <NavLink to="/contact">Contact</NavLink>
              </li>
            </ul>
            <h6 className="bestSeller">%Best Seller</h6>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;