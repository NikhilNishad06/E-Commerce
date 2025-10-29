import React from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCartShopping } from "@fortawesome/free-solid-svg-icons";
import "./form.css";

export default function NavBar() {
  return (
    <>
      <nav className="navbar navbar-expand-lg sticky-top shadow-sm nav-gradient">
        <div className="container-fluid">
          {/* Brand */}
          <Link to="/" className="navbar-brand fw-bold fs-3 text-light">
            Apna <span className="text-warning">Market</span>
          </Link>

          {/* Mobile Toggler */}
          <button
            className="navbar-toggler bg-light"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Links */}
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav mx-auto">
              <li className="nav-item mx-2">
                <Link to="/" className="nav-link custom-link text-light fs-5">
                  Home
                </Link>
              </li>
              <li className="nav-item mx-2">
                <Link
                  to="/about"
                  className="nav-link custom-link text-light fs-5"
                >
                  About
                </Link>
              </li>
              <li className="nav-item mx-2">
                <Link
                  to="/product"
                  className="nav-link custom-link text-light fs-5"
                >
                  Product
                </Link>
              </li>
              <li className="nav-item mx-2">
                <Link
                  to="/contact"
                  className="nav-link custom-link text-light fs-5"
                >
                  Contact
                </Link>
              </li>
            </ul>

            {/* Right Section */}
            <div className="d-flex align-items-center">
              <Link to="/cart" className="position-relative me-3">
                <FontAwesomeIcon
                  className="fs-3 text-light cart-icon"
                  icon={faCartShopping}
                />
                {/* Badge for cart count */}
                <span className="badge bg-danger cart-badge">3</span>
              </Link>

              <Link to="/contact">
                <button className="btn btn-warning fw-bold shadow-sm px-3">
                  Sign Up
                </button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Styles */}
      <style>
        {`
          .nav-gradient {
            background: linear-gradient(90deg, #0d6efd, #6610f2);
            transition: all 0.3s ease-in-out;
          }

          .custom-link {
            position: relative;
            transition: color 0.3s;
          }

          .custom-link::after {
            content: "";
            position: absolute;
            width: 0;
            height: 2px;
            display: block;
            margin-top: 5px;
            right: 0;
            background: #ffc107;
            transition: width 0.3s ease;
            -webkit-transition: width 0.3s ease;
          }

          .custom-link:hover::after {
            width: 100%;
            left: 0;
            background: #ffc107;
          }

          .cart-icon {
            transition: transform 0.3s ease;
          }

          .cart-icon:hover {
            transform: scale(1.2);
            color: #ffc107;
          }

          .cart-badge {
            position: absolute;
            top: -5px;
            right: -10px;
            font-size: 0.7rem;
            border-radius: 50%;
          }
        `}
      </style>
    </>
  );
}