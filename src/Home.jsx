// Home.js
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./App.css";

const Home = () => {
  const products = [
    {
      name: "Retro Jacket",
      image:
        "https://www.publicdomainpictures.net/pictures/440000/velka/underwear-jacket-down-jacket-1642571874o9H.jpg",
    },
    {
      name: "Vintage Sneakers",
      image:
        "https://www.gannett-cdn.com/presto/2021/04/15/PBUR/47dd7d20-1021-4662-a396-7ac63462d449-NewBalance_shoe_retirement__1.jpg?crop=799,450,x0,y0&width=2560",
    },
    {
      name: "Classic Hat",
      image:
        "https://i.etsystatic.com/25797758/r/il/085fe4/3924517107/il_794xN.3924517107_kevm.jpg",
    },
  ];

  const [showProducts] = useState(true); // conditional rendering

  return (
    <div className="home-container">
      <header className="header">
        <h1 className="logo">RetroDrip.</h1>

        <nav>
          <Link to="/" className="nav-link">
            Home
          </Link>
          <Link to="/shop" className="nav-link">
            Shop
          </Link>
          <a className="nav-link">Info</a>
        </nav>
      </header>

      <section className="hero">
        <h2>Find Your Vintage Style</h2>
        <p>Buy and Sell Vintage Clothing w/ RetroDrip</p>
        <Link to="/shop" className="btn">
          Start Shopping
        </Link>
      </section>

      <section className="featured">
        <h3>Featured Finds</h3>

        {!showProducts ? (
          <p>No featured products available.</p>
        ) : (
          <div className="products">
            {products.map((product, index) => (
              <Link key={index} to="/shop" className="product-card">
                <img src={product.image} alt={product.name} />
                <p>{product.name}</p>
              </Link>
            ))}
          </div>
        )}
      </section>

      <footer className="footer">
        <p>© 2025 RetroDrip | Vintage vibes only</p>
      </footer>
    </div>
  );
};

export default Home;
