import React from "react";
import Product from "./components/Product";

export default function App() {
  return (
    <>
      {/* Hero Section */}
      <div
        className="hero-section d-flex align-items-center justify-content-center text-center text-light"
      >
        <div className="overlay"></div>
        <div className="hero-content fade-in">
          <h1 className="display-3 fw-bold">🛍️ Welcome to ShopEase</h1>
          <p className="lead">
            Discover amazing products at unbeatable prices.
          </p>
          <a href="#products">
            <button className="btn btn-warning btn-lg mt-3 explore-btn">
              Explore Products
            </button>
          </a>
        </div>
      </div>

      {/* Product Section */}
      <div
        id="products"
        className="container-fluid py-5 fade-in"
        style={{ backgroundColor: "#f8f9fa" }}
      >
        
        <hr className="w-25 mx-auto" />
        <div className="d-flex flex-wrap justify-content-center">
          <Product />
        </div>
      </div>

      {/* Styles */}
      <style>
        {`
          .hero-section {
            background-image: url('https://images.travelandleisureasia.com/wp-content/uploads/sites/5/2023/01/09213247/shopping.jpg?tr=w-1600,q-80');
            height: 90vh;
            background-size: cover;
            background-position: center;
            position: relative;
          }

          .overlay {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.5);
          }

          .hero-content {
            position: relative;
            z-index: 2;
            max-width: 700px;
            padding: 20px;
          }

          .fade-in {
            opacity: 0;
            animation: fadeInUp 1s forwards;
          }

          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          .explore-btn {
            transition: all 0.3s ease;
          }

          .explore-btn:hover {
            background-color: #ffcc00;
            color: #000;
            transform: scale(1.05);
          }
        `}
      </style>
    </>
  );
}