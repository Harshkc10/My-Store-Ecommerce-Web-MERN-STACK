// Carousel.jsx
import React, { useEffect, useState } from "react";
import "./carousel.css";
import { useNavigate } from "react-router-dom";

export default function Carousel({ slides = [], autoPlayInterval = 2000 }) {
  const [index, setIndex] = useState(0);
  const navigate = useNavigate();
  useEffect(() => {
    if (slides.length <= 1) return;

    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, autoPlayInterval);

    return () => clearInterval(timer);
  }, [slides.length, autoPlayInterval]);

  if (!slides || slides.length === 0)
    return <div className="carousel-empty">No slides provided</div>;

  const { Badge = "Best Deals", Tagline = "Unbeatable prices on all products" } = slides[index] || {};

  return (
    <div className="fade-carousel">
      {slides.map((slide, i) => (
        <div
          key={i}
          className={`fade-slide ${i === index ? "active" : ""}`}
          style={{
            backgroundImage: `url(${slide.bgImage})`,
          }}
        ></div>
      ))}

      {/* Static Text Overlay */}
      <div className="hero-overlay">
        <div className="badge">{Badge}</div>
        <h1 className="headline">Incredible Prices on All Your Favorite Items</h1>
        <p className="subheadline">{Tagline}</p>
        <div className="hero-cta-row">
          {/* <button className="cta-btn" >Shop Now</button> */}
          <button className="cta-btn cta-secondary" onClick={()=> navigate("/product")}>Explore All</button>
        </div>
      </div>
    </div>
  );
}
