import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { addCard } from "../feature/cartSlice";
import { useDispatch } from "react-redux";

export default function ViewProduct() {
  const [data, setData] = useState({});
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setData(data))
      .catch((err) => console.log(err));
  }, [id]);

  const add = (data) => {
    dispatch(addCard(data));
    navigate("/cart");
  };

  return (
    <div className="container py-5 fade-in">
      <div className="row justify-content-center align-items-center">
        {/* Product Image */}
        <div className="col-md-5 text-center mb-4 mb-md-0">
          <div className="shadow-sm p-3 rounded bg-white product-img-container">
            <img
              src={data.image}
              alt={data.title}
              className="img-fluid"
              style={{ maxHeight: "350px", objectFit: "contain" }}
            />
          </div>
        </div>

        {/* Product Details */}
        <div className="col-md-6">
          <h2 className="fw-bold mb-3">{data.title}</h2>
          <h5 className="text-muted text-capitalize mb-2">
            Category: {data.category}
          </h5>
          <p className="text-secondary">{data.description}</p>
          <h4 className="text-success fw-bold">Price: ${data.price}</h4>

          {/* Rating */}
          {data.rating && (
            <p className="mt-2">
              ⭐ {data.rating.rate} / 5 ({data.rating.count} reviews)
            </p>
          )}

          {/* Add to Cart */}
          <button
            onClick={() => add(data)}
            className="btn btn-dark btn-lg mt-3 add-btn"
          >
            🛒 Add to Cart
          </button>
        </div>
      </div>

      {/* Animations & Hover Effects */}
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

          .product-img-container {
            transition: transform 0.3s ease, box-shadow 0.3s ease;
          }
          .product-img-container:hover {
            transform: scale(1.05);
            box-shadow: 0 8px 20px rgba(0,0,0,0.2);
          }

          .add-btn {
            transition: all 0.3s ease;
          }
          .add-btn:hover {
            transform: translateY(-2px);
            background: #198754 !important;
          }
        `}
      </style>
    </div>
  );
}