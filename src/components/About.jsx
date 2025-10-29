import React from "react";
import { Link } from "react-router-dom";

export default function About() {
  return (
    <>
      {/* Hero Section */}
      <div
        className="container-fluid d-flex align-items-center justify-content-center text-white hero-section"
        style={{
          backgroundImage:
            "url(https://img.freepik.com/free-photo/woman-out-shopping-spree-while-holding-many-shopping-bags_23-2148673211.jpg)",
          height: "60vh",
          backgroundSize: "cover",
          backgroundPosition: "center",
          position: "relative",
        }}
      >
        {/* Overlay */}
        <div className="overlay"></div>

        <h1 className="display-3 fw-bold position-relative fade-down">
          About Us
        </h1>
      </div>

      {/* Content Section */}
      <div className="container my-5 fade-up">
        <div className="row justify-content-center">
          <div className="col-lg-8 col-md-10">
            <div
              className="p-4 shadow-lg rounded glass-card"
              style={{
                background: "rgba(255, 255, 255, 0.95)",
                backdropFilter: "blur(12px)",
              }}
            >
              <h2 className="text-center mb-3 fw-bold text-primary">
                Who We Are
              </h2>
              <p className="about-text">
                Welcome to our store! We believe shopping is more than just
                buying products—it’s an experience. Our mission is to provide
                high-quality products, exceptional customer service, and a
                seamless online shopping journey that keeps you coming back.
              </p>
              <p className="about-text">
                From fashion to lifestyle, we bring you the latest trends at
                affordable prices. Whether you're searching for everyday
                essentials or unique items, we are here to make your shopping
                simple, secure, and enjoyable.
              </p>

              {/* Features */}
              <div className="row text-center my-4">
                <div className="col-md-4">
                  <div className="p-3 feature-box">
                    <i className="bi bi-bag-check-fill text-primary fs-2"></i>
                    <h5 className="mt-2">Quality Products</h5>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="p-3 feature-box">
                    <i className="bi bi-truck text-success fs-2"></i>
                    <h5 className="mt-2">Fast Delivery</h5>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="p-3 feature-box">
                    <i className="bi bi-shield-lock-fill text-warning fs-2"></i>
                    <h5 className="mt-2">Secure Shopping</h5>
                  </div>
                </div>
              </div>

              {/* Button */}
              <div className="text-center mt-4">
                <Link to={"/product"}>
                  <button className="btn explore-btn px-4 py-2 btn-lg shadow-sm">
                    Explore Products →
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Custom CSS */}
      <style>
        {`
          .hero-section {
            position: relative;
            overflow: hidden;
          }

          .overlay {
            position: absolute;
            top: 0;
            left: 0;
            height: 100%;
            width: 100%;
            background: rgba(0,0,0,0.6);
          }

          .fade-down {
            animation: fadeDown 1.2s ease-in-out;
          }

          .fade-up {
            animation: fadeUp 1.2s ease-in-out;
          }

          @keyframes fadeDown {
            from { opacity: 0; transform: translateY(-40px); }
            to { opacity: 1; transform: translateY(0); }
          }

          @keyframes fadeUp {
            from { opacity: 0; transform: translateY(40px); }
            to { opacity: 1; transform: translateY(0); }
          }

          .glass-card {
            transition: transform 0.3s ease, box-shadow 0.3s ease;
          }
          .glass-card:hover {
            transform: translateY(-8px);
            box-shadow: 0px 10px 25px rgba(0,0,0,0.15);
          }

          .about-text {
            text-align: justify;
            font-size: 1.1rem;
            line-height: 1.7;
          }

          .feature-box {
            transition: transform 0.3s ease, background 0.3s ease;
            border-radius: 10px;
          }
          .feature-box:hover {
            transform: translateY(-6px);
            background: rgba(0, 123, 255, 0.05);
          }

          .explore-btn {
            border-radius: 30px;
            background: linear-gradient(90deg, #0d6efd, #6610f2);
            color: white;
            font-weight: 600;
            transition: 0.3s;
          }
          .explore-btn:hover {
            background: linear-gradient(90deg, #6610f2, #0d6efd);
            transform: scale(1.05);
          }
        `}
      </style>
    </>
  );
}