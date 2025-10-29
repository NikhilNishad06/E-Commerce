import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <>
      <footer className="footer-section text-light pt-5 pb-3">
        <div className="container">
          <div className="row">
            {/* Company Info */}
            <div className="col-md-4 mb-4 fade-in">
              <h3 className="fw-bold">ShopEase</h3>
              <p>
                Discover the latest trends with us. Your one-stop destination
                for fashion, lifestyle, and more.
              </p>
            </div>

            {/* Links */}
            <div className="col-md-2 mb-4 fade-in">
              <h5 className="fw-bold">Quick Links</h5>
              <ul className="list-unstyled footer-links">
                <li>
                  <Link to="/" className="text-light">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/product" className="text-light">
                    Products
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="text-light">
                    About
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="text-light">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* Resources */}
            <div className="col-md-2 mb-4 fade-in">
              <h5 className="fw-bold">Resources</h5>
              <ul className="list-unstyled footer-links">
                <li>
                  <a href="#" className="text-light">
                    FAQs
                  </a>
                </li>
                <li>
                  <a href="#" className="text-light">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="text-light">
                    Terms & Conditions
                  </a>
                </li>
              </ul>
            </div>

            {/* Newsletter */}
            <div className="col-md-4 fade-in">
              <h5 className="fw-bold">Stay Updated</h5>
              <p>Subscribe to our newsletter for exclusive offers.</p>
              <div className="input-group">
                <input
                  type="email"
                  className="form-control rounded-start"
                  placeholder="Enter your email"
                />
                <button className="btn btn-primary rounded-end">Subscribe</button>
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="d-flex flex-column flex-sm-row justify-content-between align-items-center border-top pt-4 mt-4">
            <p className="mb-0">
              © {new Date().getFullYear()} ShopEase. All Rights Reserved.
            </p>
            <ul className="list-unstyled d-flex social-icons mb-0">
              <li className="ms-3">
                <a href="#" className="text-light" aria-label="Instagram">
                  <i className="bi bi-instagram"></i>
                </a>
              </li>
              <li className="ms-3">
                <a href="#" className="text-light" aria-label="Facebook">
                  <i className="bi bi-facebook"></i>
                </a>
              </li>
              <li className="ms-3">
                <a href="#" className="text-light" aria-label="Twitter">
                  <i className="bi bi-twitter"></i>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Custom Styling */}
        <style>
          {`
            .footer-section {
              background: linear-gradient(135deg, #111, #222);
            }

            .footer-links li {
              margin: 8px 0;
            }

            .footer-links a {
              text-decoration: none;
              transition: color 0.3s ease;
            }

            .footer-links a:hover {
              color: #0d6efd;
            }

            .social-icons a {
              font-size: 1.4rem;
              transition: transform 0.3s ease, color 0.3s ease;
            }

            .social-icons a:hover {
              transform: scale(1.2);
              color: #0d6efd;
            }

            /* Fade In Animation */
            .fade-in {
              opacity: 0;
              animation: fadeInUp 0.8s forwards;
            }

            @keyframes fadeInUp {
              from {
                opacity: 0;
                transform: translateY(20px);
              }
              to {
                opacity: 1;
                transform: translateY(0);
              }
            }
          `}
        </style>
      </footer>
    </>
  );
}