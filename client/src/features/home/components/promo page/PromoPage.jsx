import React, { useEffect, useRef, useState } from "react";
import "./promopage.css";
import { useNavigate } from "react-router-dom";

const PromoPage = ({ imageUrl, productId }) => {
  const [visible, setVisible] = useState(false);
  const promoRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
          } else {
            setVisible(false);
          }
        });
      },
      { threshold: 0.3 }
    );

    if (promoRef.current) {
      observer.observe(promoRef.current);
    }

    return () => {
      if (promoRef.current) observer.unobserve(promoRef.current);
    };
  }, []);

  const handleShopNow = () => {
    navigate(`/product/${productId}`);
    
  };

  return (
    <div className="promo-banner" ref={promoRef}>
      <div className={`promo-left ${visible ? "fade-in" : ""}`}>
        <div className="promo-icon">⚡</div>
        <div className="promo-text-small">SALE IS ON!</div>
        <div className="promo-text-large">Up to 80% OFF</div>
        <div className="promo-text-desc">On Fire-Bolt SmartWatch</div>
        <button className="shop-btn" onClick={handleShopNow}>
          Shop Now
        </button>
      </div>
      <div className="promo-right">
        <div className="discount-badge">80% OFF</div>
        <img src={imageUrl} alt="Promo" />
      </div>
    </div>
  );
};

export default PromoPage;
