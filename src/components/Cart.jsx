import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { delCard } from "../feature/cartSlice";

export default function Cart() {
  const cartItems = useSelector((state) => state.cardItems);
  const dispatch = useDispatch();

  // calculate total
  const total = cartItems.reduce((acc, item) => acc + item.price, 0).toFixed(2);

  return (
    <div className="container py-5 fade-in">
      <h1 className="text-center fw-bold mb-4">🛒 Your Cart</h1>
      <hr />

      <div className="row">
        {/* Cart Items */}
        <div className="col-md-8 d-flex flex-wrap justify-content-center">
          {cartItems.length > 0 ? (
            cartItems.map((val) => (
              <div
                key={val.id}
                className="card shadow-sm m-3 p-3 cart-card"
                style={{ width: "18rem" }}
              >
                <div className="text-center mb-3">
                  <img
                    src={val.image}
                    alt={val.title}
                    style={{
                      width: "120px",
                      height: "120px",
                      objectFit: "contain",
                    }}
                  />
                </div>
                <h6 className="fw-bold">{val.title}</h6>
                <p className="text-success fw-bold">${val.price}</p>

                <button
                  className="btn btn-outline-danger btn-sm mt-2 remove-btn"
                  onClick={() => dispatch(delCard(val.id))}
                >
                  ❌ Remove
                </button>
              </div>
            ))
          ) : (
            <h4 className="text-muted mt-5">Your cart is empty 😢</h4>
          )}
        </div>

        {/* Cart Summary */}
        <div className="col-md-4">
          <div className="shadow p-4 rounded bg-light summary-box">
            <h4 className="fw-bold mb-3">Order Summary</h4>
            <p className="d-flex justify-content-between">
              <span>Items:</span> <span>{cartItems.length}</span>
            </p>
            <p className="d-flex justify-content-between fw-bold">
              <span>Total:</span> <span>${total}</span>
            </p>
            <button
              className="btn btn-success w-100 mt-3 checkout-btn"
              disabled={cartItems.length === 0}
            >
              ✅ Checkout
            </button>
          </div>
        </div>
      </div>

      {/* Animations & Styling */}
      <style>
        {`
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

          .cart-card {
            transition: transform 0.3s ease, box-shadow 0.3s ease;
          }
          .cart-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 10px 25px rgba(0,0,0,0.15);
          }

          .remove-btn {
            transition: all 0.2s ease;
          }
          .remove-btn:hover {
            transform: scale(1.05);
          }

          .summary-box {
            position: sticky;
            top: 100px;
          }

          .checkout-btn {
            transition: all 0.3s ease;
          }
          .checkout-btn:hover {
            background-color: #0b9c58 !important;
            transform: translateY(-2px);
          }
        `}
      </style>
    </div>
  );
}