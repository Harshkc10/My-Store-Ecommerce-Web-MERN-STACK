import "./SearchPage.css";
import { useLocation, useNavigate } from "react-router-dom";
import { FaHeart } from "react-icons/fa";
import axios from "axios";
import { toast } from "react-toastify";
import { useState } from "react";

const SearchPage = () => {
  const location = useLocation();
  const products = location.state?.results || [];
  const navigate = useNavigate();

  // store liked product IDs in a Set (as an array for state)
  const [likedIds, setLikedIds] = useState(() => []);

  const handleWishlist = async (productId) => {
    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("🔑 Please login to add items to wishlist.");
      return;
    }

    try {
      const res = await axios.post(
        `http://localhost:5000/api/wishlist/add`,
        { productId },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      toast.success("✅ Product added to wishlist!");
      // add to likedIds if not already present
      setLikedIds((prev) =>
        prev.includes(productId) ? prev : [...prev, productId]
      );
      return res.data;
    } catch (err) {
      console.error("Wishlist error:", err.response || err.message);

      if (err.response?.status === 400) {
        toast.info("ℹ️ Product already in wishlist!");
        // still mark it liked locally
        setLikedIds((prev) =>
          prev.includes(productId) ? prev : [...prev, productId]
        );
      } else if (err.response?.status === 401) {
        toast.error("🔑 Please login to add items to wishlist.");
      } else {
        toast.error("❌ Failed to add product to wishlist.");
      }

      throw err.response?.data || "Error adding to wishlist";
    }
  };

  const handleHeartClick = (e, productId) => {
    e.stopPropagation(); // prevent card's onClick navigation
    // call wishlist
    handleWishlist(productId).catch(() => {});
  };

  

  return (
    <div className="searchPage_container">
      {products.length === 0 ? (
        <p>No products found.</p>
      ) : (
        <div className="searchPage_grid">
          {products.map((product) => {
            const isLiked = likedIds.includes(product._id);
            return (
              <div
                key={product._id}
                className="searchPage_card"
                onClick={() => navigate(`/product/${product._id}`)}
                style={{ position: "relative" }} // ensure absolute children are positioned relative to the card
              >
                <FaHeart
                  className="ProductHeart"
                  onClick={(e) => handleHeartClick(e, product._id)}
                  style={{
                    color: isLiked ? "crimson" : "grey",
                    cursor: "pointer",
                  }}
                />
                <img
                  src={"http://localhost:5000" + product.ImageUrl}
                  alt={product.Name}
                  className="searchPage_img"
                />
                <h3>{product.Name}</h3>
                <p className="price">₹{product.Price}</p>
                <h3>₹{product.DiscountPrice}</h3>
                {/* <p className="searchPage_brand">{product.Brand}</p> */}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default SearchPage;
