// PaymentSuccess.jsx
import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import "./paymentsuccess.css";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function PaymentSuccess() {
  const location = useLocation();
  const navigate = useNavigate();
  const { state } = location || {};
  const [saving, setSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState(null);

  const paymentIntentId = state?.paymentIntentId;
  const items = state?.items || [];
  const currency = state?.currency || "INR";
  const amount = state?.amount || 0;

  // redirect if user accessed directly without payment
  useEffect(() => {
    if (!paymentIntentId) navigate("/");
  }, [paymentIntentId, navigate]);

  // save order summary when the page loads
  useEffect(() => {
    const saveOrder = async () => {
      setSaving(true);
      try {
        const res = await axios.post(
          `${API_BASE}/api/order/summary`,
          {
            paymentIntentId,
            items,
            currency,
            amount,
          },
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token") || ""}`,
              "Content-Type": "application/json",
            },
          }
        );
        setSaveStatus("Order saved successfully!");
        console.log("Order save response:", res.data);
      } catch (err) {
        console.error("Failed to save order summary:", err);
        setSaveStatus("Failed to save order summary");
      } finally {
        setSaving(false);
      }
    };

    if (paymentIntentId) saveOrder();
  }, [paymentIntentId, items, currency, amount]);

  return (
    <main className="payment-success-page">
      <div className="success-card">
        <h2>🎉 Payment Successful!</h2>
        <p>Payment ID: <strong>{paymentIntentId}</strong></p>

        <div className="order-summary">
          <h3>Order Summary</h3>
          {items.map((it, i) => (
            <div key={i} className="order-item">
              <div>{it.name}</div>
              <div>
                {currency.toUpperCase()} {(it.price * it.quantity).toFixed(2)} × {it.quantity}
              </div>
            </div>
          ))}
          <div className="order-total">
            <strong>Total:</strong>{" "}
            {currency.toUpperCase()} {(amount / 100).toFixed(2)}
          </div>
        </div>

        <div className="status">
          {/* {saving ? "Saving your order..." : saveStatus} */}
        </div>

        <button className="pgm-btn" onClick={() => navigate("/")}>
          Back to Home
        </button>
      </div>
    </main>
  );
}
