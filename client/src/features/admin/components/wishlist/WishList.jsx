import React, { useEffect, useState } from "react";
import axios from "axios";
import "./WishList.css";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";



const WishList = () => {
  const [wishlist, setWishlist] = useState([]);
  const token = localStorage.getItem("token");
  const navigate = useNavigate();  
  useEffect(() => {
    const fetchWishlist = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/wishlist", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        console.log(res.data);
        setWishlist(res.data);
      } catch (err) {
        console.error("Error fetching wishlist:", err);
      }
    };

    fetchWishlist();
  }, [token]);

  const removeFromWishlist = async (Id) => {
    try {
      
      await axios.delete(
        `http://localhost:5000/api/wishlist/remove/${Id}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setWishlist((prev) =>
        prev.filter((item) => item.productId._id !== Id)
      );
      toast.done("Item removed from wishlist");
    } catch (err) {
      console.error("Error removing item:", err);
    }
  };

  return (
    <div className="wishlist-container">
      <h2 className="wishlist-title">My Wishlist</h2>
      {wishlist.length === 0 ? (
        <p className="wishlist-empty">No items in wishlist.</p>
      ) : (
        <div className="wishlist-grid">
          {wishlist.map((item) => (
            <div key={item._id} className="wishlist-card" >
              <img
                src={"http://localhost:5000" + item.productId?.ImageUrl }
                alt={item.productId?.Name}
                className="wishlist-img"
                onClick={() => navigate(`/product/${item.productId._id}`)}
              />
              <h3>{item.productId?.Name}</h3>
              <p className="price">₹{item.productId?.Price}</p>
              <h3>₹{item.productId?.DiscountPrice}</h3>
              <button
                className="wishlist-btn"
                onClick={() => removeFromWishlist(item.productId._id)}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default WishList;
