// Cart.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import "./cart.css";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busyItemId, setBusyItemId] = useState(null);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const api = axios.create({
    baseURL: "http://localhost:5000",
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token") || ""}`,
      "Content-Type": "application/json",
    },
  });

  useEffect(() => {
    fetchCart();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchCart = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await api.get("/api/cart");
      setCart(res.data.cartList || []);
    } catch (err) {
      console.error("fetchCart error:", err);
      setError(err?.response?.data?.message || "Failed to load cart");
    } finally {
      setLoading(false);
    }
  };

  const getProductField = (product, fieldNames) => {
    if (!product) return undefined;
    for (const n of fieldNames) {
      if (product[n] !== undefined && product[n] !== null) return product[n];
    }
    return undefined;
  };

  const updateQuantity = async (cartItemId, newQty) => {
    if (newQty < 1) return;
    setBusyItemId(cartItemId);
    try {
      setCart(prev => prev.map(item => (item._id === cartItemId ? { ...item, quantity: newQty } : item)));
      await api.put(`/api/cart/${cartItemId}`, { quantity: newQty });
    } catch (err) {
      console.error("updateQuantity error:", err);
      setError(err?.response?.data?.message || "Could not update quantity");
      fetchCart();
    } finally {
      setBusyItemId(null);
    }
  };

  const handleIncrement = (item) => {
    const product = item.productId || {};
    const stock = Number(getProductField(product, ["Stock", "stock"])) || Infinity;
    const current = Number(item.quantity) || 1;
    if (current + 1 > stock) return;
    updateQuantity(item._id, current + 1);
  };

  const handleDecrement = (item) => {
    const current = Number(item.quantity) || 1;
    if (current <= 1) return;
    updateQuantity(item._id, current - 1);
  };

  const handleQuantityInput = (item, raw) => {
    const parsed = parseInt(String(raw).replace(/\D/g, ""), 10);
    if (isNaN(parsed) || parsed < 1) return;
    const product = item.productId || {};
    const stock = Number(getProductField(product, ["Stock", "stock"])) || Infinity;
    const finalQty = parsed > stock ? stock : parsed;
    updateQuantity(item._id, finalQty);
  };

  const handleRemove = async (cartItemId) => {
    if (!window.confirm("Remove this product from cart?")) return;
    setBusyItemId(cartItemId);
    try {
      await api.delete(`/api/cart/${cartItemId}`);
      setCart(prev => prev.filter(i => i._id !== cartItemId));
    } catch (err) {
      console.error("remove error:", err);
      setError(err?.response?.data?.message || "Could not remove item");
      fetchCart();
    } finally {
      setBusyItemId(null);
    }
  };

  const computePrice = (product) => {
    const price = Number(getProductField(product, ["DiscountPrice", "discountPrice", "Discountprice", "discountprice"])) || Number(getProductField(product, ["Price", "price"])) || 0;
    return price;
  };

  const subtotal = cart.reduce((acc, item) => {
    const product = item.productId || {};
    const price = computePrice(product);
    const qty = Number(item.quantity) || 0;
    return acc + price * qty;
  }, 0);

  // Checkout: ensure payload saved to sessionStorage (fallback) and navigate with state
  const handleBuy = () => {
    if (cart.length === 0) return;
    const payload = { mode: "cart", cartItems: cart };
    try { sessionStorage.setItem("paymentPayload", JSON.stringify(payload)); } catch (e) {}
    navigate("/payment", { state: payload });
  };

  if (loading) return <div className="cart-page"><div className="cart-loading">Loading cart...</div></div>;

  return (
    <div className="cart-page">
      <h2 className="cart-title">Your Cart</h2>
      {error && <div className="cart-error">{error}</div>}
      {cart.length === 0 ? (
        <div className="cart-empty">Your cart is empty.</div>
      ) : (
        <>
          <div className="cart-grid">
            {cart.map(item => {
              const product = item.productId || {};
              const name = getProductField(product, ["Name", "name", "Title", "title"]) || "Product";
              const brand = getProductField(product, ["Brand", "brand"]) || "";
              const image = getProductField(product, ["ImageUrl", "imageUrl", "image", "Image"]) || "/placeholder.png";
              const price = computePrice(product);
              const stock = Number(getProductField(product, ["Stock", "stock"])) || Infinity;
              const qty = Number(item.quantity) || 1;
              const lineTotal = (price * qty);
              return (
                <div key={item._id} className="cart-card">
                  <img src={"http://localhost:5000" + image} alt={name} className="cart-image" />
                  <div className="cart-details">
                    <div className="cart-name">{name}</div>
                    {brand && <div className="cart-brand">{brand}</div>}
                    <div className="cart-price-row">
                      <div className="cart-price">₹{price.toFixed(2)}</div>
                      <div className="cart-stock">{stock === Infinity ? "" : `In stock: ${stock}`}</div>
                    </div>

                    <div className="cart-quantity-row">
                      <button className="qty-btn" onClick={() => handleDecrement(item)} disabled={busyItemId === item._id || qty <= 1}>−</button>
                      <input
                        className="qty-input"
                        value={qty}
                        onChange={e => setCart(prev => prev.map(it => it._id === item._id ? { ...it, quantity: e.target.value } : it))}
                        onBlur={e => handleQuantityInput(item, e.target.value)}
                        onKeyDown={e => { if (e.key === "Enter") handleQuantityInput(item, e.target.value); }}
                        disabled={busyItemId === item._id}
                      />
                      <button className="qty-btn" onClick={() => handleIncrement(item)} disabled={busyItemId === item._id || qty >= stock}>+</button>

                      <div className="cart-line-total">₹{lineTotal.toFixed(2)}</div>
                    </div>

                    <div className="cart-actions">
                      <button className="remove-btn" onClick={() => handleRemove(item._id)} disabled={busyItemId === item._id}>Remove</button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="cart-summary">
            <div className="summary-row"><div>Subtotal</div><div>₹{subtotal.toFixed(2)}</div></div>
            <div className="summary-row small">Estimated taxes & shipping calculated at checkout.</div>

            <div className="summary-actions">
              <button className="checkout-btn" onClick={handleBuy} disabled={cart.length === 0}>Buy Now</button>
              <button className="continue-btn" onClick={() => (window.location.href = "/")}>Continue Shopping</button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
