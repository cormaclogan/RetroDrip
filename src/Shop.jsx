// Shop.js
import React from "react";
import { Link } from "react-router-dom";

const Shop = () => {
  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h1>Shop Page</h1>
      <p>All products will go here.</p>

      {/* Back to Home link */}
      <Link
        to="/"
        style={{
          display: "inline-block",
          marginTop: "30px",
          padding: "10px 20px",
          background: "#ff4da6",
          color: "#fff",
          borderRadius: "5px",
          textDecoration: "none",
        }}
      >
        Back to Home
      </Link>
    </div>
  );
};

export default Shop;
