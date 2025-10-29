import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./form.css";

export default function Product() {
  const [data, setData] = useState([]);
  const [range, setRange] = useState(1000);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState([]);
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("");

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setData(data))
      .catch((err) => console.log(err));
  }, []);

  // search + price + category + sort filter
  useEffect(() => {
    let filterData = data.filter(
      (val) =>
        val.title.toLowerCase().includes(search.toLowerCase()) &&
        val.price <= range &&
        (category === "all" || val.category === category)
    );

    // Sorting
    if (sort === "lowToHigh") {
      filterData.sort((a, b) => a.price - b.price);
    } else if (sort === "highToLow") {
      filterData.sort((a, b) => b.price - a.price);
    }

    setFilter(filterData);
  }, [data, search, range, category, sort]);

  return (
    <>
      <h1 className="text-center mt-4 fw-bold">Our Products</h1>
      <hr />

      {/* Filter Bar */}
      <div
        className="container d-flex flex-wrap align-items-center justify-content-center bg-light shadow-sm rounded p-3 mb-4"
        style={{ gap: "20px" }}
      >
        {/* Price Range */}
        <div className="d-flex align-items-center gap-2">
          <label className="fw-bold">Price: </label>
          <span className="text-success fw-bold">${range}</span>
          <input
            type="range"
            min={50}
            max={1000}
            value={range}
            onChange={(e) => setRange(e.target.value)}
            className="form-range"
            style={{ width: "200px" }}
          />
        </div>

        {/* Search */}
        <input
          type="text"
          onChange={(e) => setSearch(e.target.value)}
          value={search}
          placeholder="Search products..."
          className="form-control w-50"
        />

        {/* Category Filter */}
        <select
          className="form-select w-auto"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="all">All Categories</option>
          <option value="men's clothing">Men's Clothing</option>
          <option value="women's clothing">Women's Clothing</option>
          <option value="electronics">Electronics</option>
          <option value="jewelery">Jewelery</option>
        </select>

        {/* Sorting */}
        <select
          className="form-select w-auto"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="">Sort By</option>
          <option value="lowToHigh">Price: Low to High</option>
          <option value="highToLow">Price: High to Low</option>
        </select>
      </div>

      {/* Products Grid */}
      <div className="container">
        <div className="row justify-content-center">
          {filter.map((item) => (
            <div
              key={item.id}
              className="col-md-3 col-sm-6 mb-4 fade-in"
              style={{ animationDelay: `${item.id * 0.05}s` }}
            >
              <div
                className="card h-100 shadow-sm border-0 product-card"
                style={{
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                }}
              >
                <img
                  src={item.image}
                  className="card-img-top p-3"
                  alt={item.title}
                  style={{
                    height: "200px",
                    objectFit: "contain",
                  }}
                />
                <div className="card-body d-flex flex-column">
                  <h6 className="card-title" style={{ minHeight: "40px" }}>
                    {item.title.length > 40
                      ? item.title.slice(0, 40) + "..."
                      : item.title}
                  </h6>
                  <p className="text-success fw-bold">Price: ${item.price}</p>
                  <p className="mb-2">
                    ⭐ {item.rating?.rate} ({item.rating?.count} reviews)
                  </p>
                  <Link to={`/viewProduct/${item.id}`} className="mt-auto">
                    <button className="btn btn-dark w-100">View Product</button>
                  </Link>
                </div>
              </div>
            </div>
          ))}

          {/* Empty State */}
          {filter.length === 0 && (
            <p className="text-center text-muted mt-5">
              No products found. Try adjusting filters.
            </p>
          )}
        </div>
      </div>

      {/* Animations + Hover Effects */}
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

          .product-card:hover {
            transform: scale(1.05);
            box-shadow: 0 8px 20px rgba(0,0,0,0.2);
          }
        `}
      </style>
    </>
  );
}