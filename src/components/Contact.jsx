import React from "react";
import "./form.css";

export default function Contact() {
  return (
    <>
      {/* Full Page Background */}
      <div
        className="d-flex align-items-center justify-content-center"
        style={{
          minHeight: "100vh",
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(https://img.freepik.com/free-photo/modern-office-desk-with-computer-accessories_23-2149309641.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Glass Effect Form */}
        <form
          className="shadow-lg p-4 rounded fade-in"
          style={{
            width: "100%",
            maxWidth: "400px",
            background: "rgba(255, 255, 255, 0.15)",
            backdropFilter: "blur(12px)",
            color: "white",
          }}
        >
          <h2 className="text-center mb-4 fw-bold">Sign In</h2>

          {/* Email */}
          <div className="form-floating mb-3">
            <input
              type="email"
              className="form-control"
              id="floatingInput"
              placeholder="name@example.com"
              style={{
                background: "rgba(255, 255, 255, 0.8)",
                border: "none",
                borderRadius: "8px",
              }}
            />
            <label htmlFor="floatingInput">Email address</label>
          </div>

          {/* Password */}
          <div className="form-floating mb-3">
            <input
              type="password"
              className="form-control"
              id="floatingPassword"
              placeholder="Password"
              style={{
                background: "rgba(255, 255, 255, 0.8)",
                border: "none",
                borderRadius: "8px",
              }}
            />
            <label htmlFor="floatingPassword">Password</label>
          </div>

          {/* Remember me */}
          <div className="form-check text-start mb-3">
            <input
              className="form-check-input"
              type="checkbox"
              value="remember-me"
              id="checkDefault"
            />
            <label className="form-check-label" htmlFor="checkDefault">
              Remember me
            </label>
          </div>

          {/* Button */}
          <button
            className="btn w-100 py-2"
            type="submit"
            style={{
              backgroundColor: "#111",
              color: "white",
              borderRadius: "25px",
              fontWeight: "500",
              transition: "all 0.3s ease",
            }}
            onMouseOver={(e) => {
              e.target.style.backgroundColor = "#333";
              e.target.style.transform = "scale(1.05)";
            }}
            onMouseOut={(e) => {
              e.target.style.backgroundColor = "#111";
              e.target.style.transform = "scale(1)";
            }}
          >
            Sign In
          </button>

          {/* Footer */}
          <p className="mt-4 mb-0 text-center text-light small">
            © 2025 – 2026 | All Rights Reserved
          </p>
        </form>
      </div>

      {/* Animations */}
      <style>
        {`
          .fade-in {
            animation: fadeIn 1s ease-in-out;
          }

          @keyframes fadeIn {
            0% {
              opacity: 0;
              transform: translateY(30px);
            }
            100% {
              opacity: 1;
              transform: translateY(0);
            }
          }

          .form-control:focus {
            box-shadow: 0 0 8px rgba(0,123,255,0.6);
            transform: scale(1.02);
            transition: 0.3s;
          }
        `}
      </style>
    </>
  );
}
