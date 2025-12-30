import React, { useEffect, useState } from "react";
import "./ProductDetails.css";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import offerImg from "../../../assets/Banner Images/offer.jpg";


const ProductDetails = () => {
  const { id } = useParams();
  const productId = id;
  const [product, setProduct] = useState(null);
  const [similarProducts, setSimilarProducts] = useState([]);

  useEffect(() => {
    const fetchProduct = async () => {
      const res = await axios.get(`http://localhost:5000/api/product/${id}`);
      setProduct(res.data);

      const resSimilar = await axios.get(
        `http://localhost:5000/api/product/Category/${res.data.Category}`
      );
      console.log(resSimilar.data);
      setSimilarProducts(resSimilar.data.products);
    };
    fetchProduct();
  }, [id]);
  const navigate = useNavigate();
  const handleBuy = () => {
    navigate('/payment', { state: { mode: 'single', product } });
  };


  if (!product) return <div>Loading...</div>;

  const handleWishlist = async () => {
    const token = localStorage.getItem("token");
    try {
      const res = await axios.post(
        `http://localhost:5000/api/wishlist/add`,
        { productId },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      toast.success("✅ Product added to wishlist!");
      return res.data;
    } catch (err) {
      console.error("Wishlist error:", err.response || err.message);

      if (err.response?.status === 400) {
        toast.info("ℹ️ Product already in wishlist!");
      } else if (err.response?.status === 401) {
        toast.error("🔑 Please login to add items to wishlist.");
      } else {
        toast.error("❌ Failed to add product to wishlist.");
      }

      throw err.response?.data || "Error adding to wishlist";
    }
  };

  const handleAddToCart = async () => {
    const token = localStorage.getItem("token");
    try {
      const res = await axios.post(
        `http://localhost:5000/api/cart`,
        { productId: id, quantity: 1 },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      toast.success("✅ Product added to cart!");
      return res.data;
    } catch (err) {
      console.error("Cart error:", err.response || err.message);

      if (err.response?.status === 400) {
        toast.info("ℹ️ Product already in cart!");
      } else if (err.response?.status === 401) {
        toast.error("🔑 Please login to add items to cart.");
      } else {
        toast.error("❌ Failed to add product to cart.");
      }

      throw err.response?.data || "Error adding to cart";
    }
  };
  // const handleOrderClick = async () => {
  //   const token = localStorage.getItem("token");
  //   if (!token) {
  //     toast.error("🔑 Please login to add items to wishlist.");
  //     return;
  //   }
  //   try {
  //     const res = axios.post(
  //       `http://localhost:5000/api/yourorder/place`,
  //       { productId , quantity: 1},
  //       { headers: { Authorization: `Bearer ${token}` } }
  //     );
  //     toast.success("✅ Order Placed Successfully!");
  //     return res.data;
  //   } catch (err) {
  //     console.error("Order error:", err.response || err.message);
  //     toast.error("❌ Failed to place order.");
  //     throw err.response?.data || "Error placing order";
  //   }
    
  // };

  return (
    <div className="productDetails_container">
      {/* LEFT SECTION */}
      <div className="productDetails_left">
        <div className="productDetails_header">
          <img
            src={"http://localhost:5000" + product.ImageUrl}
            alt={product.Name}
            className="productDetails_img"
          />
          <div className="productDetails_info">
            <h1>{product.Name}</h1>
            <p>{product.ShortDescription}</p>
            <h2 className="price">₹{product.Price}</h2>
            <h2 className="discountPrice">₹{product.DiscountPrice}</h2>
            <p className="category">Category: {product.Category}</p>
            <p className="stock">
              {product.IsActive ? "In Stock" : "Out of Stock"}
            </p>
            <div className="buttons">
              <button className="btn addCart" onClick={handleAddToCart}>
                Add to Cart
              </button>
              <button
                className="btn buyNow"
                onClick={handleBuy}
              >
                Buy Now
              </button>
              <button className="btn wishlist" onClick={handleWishlist}>
                Add to Wishlist
              </button>
            </div>
          </div>
        </div>

        <div className="productDetails_desc">
          <h3>Product Details</h3>

          <p>Brand: {product.Brand}</p>

          <h3 className="p_desc">Decription</h3>
          <p>{product.LongDescription}</p>
        </div>

        <div className="productDetails_reviews">
          <h3>Customer Reviews</h3>
          {product.reviews && product.reviews.length > 0 ? (
            product.reviews.map((rev, idx) => (
              <div key={idx} className="review_card">
                <h4>{rev.userName}</h4>
                <p>{rev.comment}</p>
                <span>Rating: ⭐ {rev.rating}</span>
              </div>
            ))
          ) : (
            <p>No reviews yet.</p>
          )}
        </div>
      </div>

      <div className="productDetails_sidebar">
        <div className="sidebar_box">
          <h3>Why Shop With Us?</h3>
          <ul>
            <li>🚚 Free & Fast Delivery</li>
            <li>🔒 100% Secure Payments</li>
            <li>💳 Cash on Delivery Available</li>
            <li>↩️ Easy Returns Policy</li>
          </ul>
        </div>

        <div className="sidebar_box">
          <h3>Trending Now</h3>
          {similarProducts.slice(0, 3).map((sp) => (
            <div key={sp._id} className="sidebar_product">
              <img src={"http://localhost:5000" + sp.ImageUrl} alt={sp.Name} />
              <div>
                <p >{sp.Name}</p>
                <span>₹{sp.Price}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="sidebar_banner">
          <img src={offerImg} alt="Offer" />
        </div>
      </div>

    </div>
  );
};

export default ProductDetails;
