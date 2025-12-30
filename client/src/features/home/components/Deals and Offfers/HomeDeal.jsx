import React,{} from "react";
import "./homedeal.css";
import { useNavigate } from "react-router-dom";

const HomeDeal = () => {
  const navigate = useNavigate();
  return (
    <div className="deals-container">
      {/* Smartphone Deal */}
      <div
        className="deal-card red-bg"
        style={{
          backgroundImage:
            "url('BackGround/BG4.avif')", // replace with your image path
        }}
      >
        <div className="deal-overlay">
          <p className="deal-subtitle">Holiday Deals</p>
          <h2 className="deal-title">
            Up to <span>30% off</span>
          </h2>
          <p className="deal-description">Selected Smartphone Brands</p>
          <button className="shop-btn" onClick={()=>navigate('/product')}>Shop</button>
        </div>
      </div>

      {/* Headphone Deal */}
      <div
        className="deal-card purple-bg"
        style={{
          backgroundImage:
            "url('BackGround/BG5.avif')", // replace with your image path
        }}
      >
        <div className="deal-overlay">
          <p className="deal-subtitle">Just In</p>
          <h2 className="deal-title">Take Your Sound Anywhere</h2>
          <p className="deal-description">Top Headphone Brands</p>
          <button className="shop-btn">Shop</button>
        </div>
      </div>
    </div>
  );
};

export default HomeDeal;
