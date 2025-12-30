import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./HomeSlider.css";

const shuffleArray = (arr) => {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

export default function HomeSlider() {
  const [images, setImages] = useState([]);
  const [current, setCurrent] = useState(0);
  const navigate = useNavigate();
  const baseImageUrl = "http://localhost:5000";
  const visibleCount = 4;
  const sliderRef = useRef(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get(`${baseImageUrl}/api/product`);
        const imgs = Array.isArray(res.data)
          ? res.data.map((item) => item.ImageUrl || "").filter(Boolean)
          : [];
        const shuffled = shuffleArray(imgs).slice(0, 10);
        setImages(shuffled);
      } catch (err) {
        console.error("Failed to fetch slider images:", err);
      }
    };
    fetchProducts();
  }, []);

  
  useEffect(() => {
    if (images.length <= visibleCount) return undefined;
    const maxStart = Math.max(0, images.length - visibleCount);
    const id = setInterval(() => {
      setCurrent((prev) => {
        const next = prev + 1;
        return next > maxStart ? 0 : next;
      });
    }, 3000);
    return () => clearInterval(id);
  }, [images]);

  useEffect(() => {
    const maxStart = Math.max(0, images.length - visibleCount);
    if (current > maxStart) setCurrent(0);
  }, [images]);

  if (!images.length) return null;

  const maxStart = Math.max(0, images.length - visibleCount);
  const translateX = () => {
    if (images.length <= visibleCount) return 0;
    const index = Math.min(current, maxStart);
    return -(index * (100 / visibleCount));
  };

  const prev = (e) => {
    e.stopPropagation();
    setCurrent((s) => Math.max(0, s - 1));
  };
  const next = (e) => {
    e.stopPropagation();
    setCurrent((s) => Math.min(maxStart, s + 1));
  };

  return (
    <div className="slider-wrapper">
      {/* 🌟 HEADER ADDED HERE */}
      <h2 className="slider-header">
        CHECKOUT OUR PRODUCTS FROM TOP BRAND
      </h2>

      <div
        className="slider-container"
        role="button"
        tabIndex={0}
        onClick={() => navigate("/product")}
        onKeyDown={(e) => { if (e.key === "Enter") navigate("/product"); }}
        aria-label="Go to products page"
      >
        <button className="slider-arrow left" onClick={prev} aria-label="Previous" />
        <div className="slider-viewport">
          <div
            className="slider-track"
            style={{ transform: `translateX(${translateX()}%)` }}
            ref={sliderRef}
          >
            {images.map((img, i) => (
              <div className="slide" key={i}>
                <img src={`${baseImageUrl}${img}`} alt={`Slide ${i + 1}`} />
              </div>
            ))}
          </div>
        </div>
        <button className="slider-arrow right" onClick={next} aria-label="Next" />
      </div>
      
    </div>
  );
}
