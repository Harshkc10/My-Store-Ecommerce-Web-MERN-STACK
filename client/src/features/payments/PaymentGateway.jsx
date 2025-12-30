// PaymentGateway.jsx
import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { loadStripe } from "@stripe/stripe-js";
import { Elements, CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import "./paymentgateway.css";

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);
const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

/* ========== CheckoutForm (unchanged logic, small cleanup) ========== */
function CheckoutForm({ clientSecret, amount, currency, items, mode }) {
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);

  const [buyer, setBuyer] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
  });

  const handleChange = (e) => setBuyer({ ...buyer, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!buyer.name || !buyer.phone || !buyer.address) {
      setErrorMsg("Please fill out all required fields.");
      return;
    }

    setLoading(true);
    if (!stripe || !elements) {
      setErrorMsg("Stripe not loaded yet. Try again in a moment.");
      setLoading(false);
      return;
    }

    const card = elements.getElement(CardElement);
    if (!card) {
      setErrorMsg("Card element not found.");
      setLoading(false);
      return;
    }

    try {
      const result = await stripe.confirmCardPayment(clientSecret, {
        payment_method: { card },
      });

      if (result.error) {
        setErrorMsg(result.error.message || "Payment failed");
        setLoading(false);
        return;
      }

      const paymentIntent = result.paymentIntent;
      if (paymentIntent && paymentIntent.status === "succeeded") {
        try {
          await axios.post(
            `${API_BASE}/api/yourorder/record`,
            {
              paymentIntentId: paymentIntent.id,
              items,
              mode,
              buyerDetails: buyer,
            },
            {
              headers: {
                Authorization: `Bearer ${localStorage.getItem("token") || ""}`,
                "Content-Type": "application/json",
              },
            }
          );
        } catch (err) {
          console.warn("Failed to record order:", err?.response?.data || err?.message || err);
        }

        // cleanup fallback storage (optional)
        try { sessionStorage.removeItem("paymentPayload"); } catch (e) {}

        navigate("/payment-success", {
          state: { paymentIntentId: paymentIntent.id, items, currency, amount },
        });
      } else {
        setErrorMsg("Payment did not complete.");
      }
    } catch (err) {
      setErrorMsg(err?.message || "Payment failed unexpectedly");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="pgm-checkout-form" onSubmit={handleSubmit}>
      <div className="pgm-address-form">
        <h4 className="pgm-subheading">Buyer Details</h4>

        <input className="pgm-input" type="text" name="name" placeholder="Full Name" value={buyer.name} onChange={handleChange} required />
        <input className="pgm-input" type="tel" maxLength="10" name="phone" placeholder="Phone Number" value={buyer.phone} onChange={handleChange} required />
        <textarea className="pgm-input" name="address" placeholder="Full Address" value={buyer.address} onChange={handleChange} required />
        <div className="pgm-address-row">
          <input className="pgm-input" type="text" name="city" placeholder="City" value={buyer.city} onChange={handleChange} />
          <input className="pgm-input" type="text" name="pincode" maxLength="6" placeholder="Pincode" value={buyer.pincode} onChange={handleChange} />
        </div>
      </div>

      <div className="pgm-amount">
        <div className="pgm-amount-label">Amount</div>
        <div className="pgm-amount-value">{currency.toUpperCase()} {(amount / 100).toFixed(2)}</div>
      </div>

      <div className="pgm-cardbox">
        <label className="pgm-card-label">Card details</label>
        <div className="pgm-card-element">
          <CardElement options={{ hidePostalCode: true }} />
        </div>
      </div>

      {errorMsg && <div className="pgm-error">{errorMsg}</div>}

      <div className="pgm-actions">
        <button type="submit" className="pgm-btn pgm-btn-primary" disabled={!stripe || loading}>
          {loading ? "Processing…" : `Pay ${(amount / 100).toFixed(2)}`}
        </button>
      </div>
    </form>
  );
}

/* ========== PaymentGateway: robust, tolerant, and documented ========== */
export default function PaymentGateway() {
  const location = useLocation();
  const navigate = useNavigate();

  // Accept location.state OR fallback to sessionStorage (so refresh/direct-open works)
  const rawStateFromLocation = location?.state ?? null;
  const rawState = rawStateFromLocation ?? (() => {
    try {
      const s = sessionStorage.getItem("paymentPayload");
      return s ? JSON.parse(s) : null;
    } catch (e) {
      return null;
    }
  })();

  const mode = rawState?.mode;
  const product = rawState?.product;
  const incomingCart = rawState?.cartItems ?? rawState?.cart ?? [];

  const [items, setItems] = useState([]);
  const [clientSecret, setClientSecret] = useState(null);
  const [amount, setAmount] = useState(0);
  const [currency, setCurrency] = useState("inr");
  const [creatingIntent, setCreatingIntent] = useState(false);
  const [initError, setInitError] = useState(null);

  // robust normalizer (handles cart item shape with productId)
  const normalize = (raw) => {
    // raw may be: { _id, productId: {...}, quantity }
    const product = raw?.productId ?? raw ?? {};
    const id = product._id ?? product.id ?? raw._id ?? raw.id ?? "";
    const name = product.Name ?? product.name ?? product.title ?? product.productName ?? "";
    const price = Number(product.DiscountPrice ?? product.discountPrice ?? product.Price ?? product.price ?? 0) || 0;
    const quantity = Number(raw.quantity ?? raw.qty ?? product.quantity ?? 1) || 1;
    const brand = product.Brand ?? product.brand ?? product.manufacturer ?? "";
    return { id: String(id), name: String(name), price, quantity, brand };
  };

  useEffect(() => {
    if (!rawState) {
      navigate("/");
      return;
    }

    if (mode === "single") {
      setItems([normalize(product || {})]);
    } else if (mode === "cart") {
      const normalized = (incomingCart || []).map(normalize);
      setItems(normalized);
      // optional: log once for debugging
      // console.log("PaymentGateway: normalized items:", normalized);
    } else {
      navigate("/");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // run once on mount

  const grandTotalNum = items.reduce((s, it) => s + Number(it.price || 0) * Number(it.quantity || 1), 0);

  const handleProceed = async () => {
    setInitError(null);
    setCreatingIntent(true);
    const payload = mode === "single" ? { mode: "single", product: items[0] } : { mode: "cart", cartItems: items };

    try {
      const res = await axios.post(`${API_BASE}/api/create-payment-intent`, payload, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token") || ""}`,
          "Content-Type": "application/json",
        },
      });

      const { clientSecret: cs, amount: amt, currency: cur } = res.data || {};
      if (!cs) throw new Error(res?.data?.error || "No clientSecret returned from server");

      setClientSecret(cs);
      if (typeof amt === "number" && Number.isFinite(amt)) setAmount(amt);
      else setAmount(Math.round(grandTotalNum * 100));
      setCurrency(cur || "inr");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      console.error("create-payment-intent failed", err?.response?.data || err?.message || err);
      setInitError(err?.response?.data?.message || err?.message || "Failed to prepare payment");
    } finally {
      setCreatingIntent(false);
    }
  };

  if (!items || items.length === 0) {
    return (
      <main className="pgm-root">
        <div className="pgm-empty">
          <h3>Nothing to pay for</h3>
          <p>Your cart is empty or the product was not passed correctly.</p>
          <div className="pgm-empty-actions">
            <button className="pgm-btn" onClick={() => navigate("/")}>Back to shop</button>
          </div>
        </div>
      </main>
    );
  }

  if (clientSecret) {
    return (
      <main className="pgm-root">
        <div className="pgm-container">
          <section className="pgm-panel pgm-panel-left">
            <h3 className="pgm-heading">Order summary</h3>
            <div className="pgm-items">
              {items.map((it, i) => (
                <div className="pgm-item" key={i}>
                  <div className="pgm-item-info">
                    <div className="pgm-item-name">{it.name || `Product ${i + 1}`}</div>
                    <div className="pgm-item-meta">{it.brand || ""}</div>
                  </div>
                  <div className="pgm-item-right">
                    <div className="pgm-item-qty">x{it.quantity || 1}</div>
                    <div className="pgm-item-price">{(Number(it.price || 0) * Number(it.quantity || 1)).toFixed(2)}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="pgm-summary">
              <div className="pgm-row"><div>Subtotal</div><div>{grandTotalNum.toFixed(2)}</div></div>
              <div className="pgm-row"><div>Shipping</div><div>Free</div></div>
              <div className="pgm-row pgm-total"><div>Total</div><div>{currency.toUpperCase()} {(amount / 100).toFixed(2)}</div></div>
            </div>
          </section>

          <section className="pgm-panel pgm-panel-right">
            <h3 className="pgm-heading">Secure payment</h3>
            <div className="pgm-card">
              <Elements stripe={stripePromise} options={{ clientSecret }}>
                <CheckoutForm clientSecret={clientSecret} amount={amount} currency={currency} items={items} mode={mode} />
              </Elements>
            </div>
          </section>
        </div>
      </main>
    );
  }

  return (
    <main className="pgm-root">
      <div className="pgm-container">
        <section className="pgm-panel pgm-panel-left">
          <h3 className="pgm-heading">Order summary</h3>
          <div className="pgm-items">
            {items.map((it, i) => (
              <div className="pgm-item" key={i}>
                <div className="pgm-item-info">
                  <div className="pgm-item-name">{it.name || `Product ${i + 1}`}</div>
                  <div className="pgm-item-meta">{it.brand || ""}</div>
                </div>
                <div className="pgm-item-right">
                  <div className="pgm-item-qty">x{it.quantity || 1}</div>
                  <div className="pgm-item-price">{(Number(it.price || 0) * Number(it.quantity || 1)).toFixed(2)}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="pgm-summary">
            <div className="pgm-row"><div>Subtotal</div><div>{grandTotalNum.toFixed(2)}</div></div>
            <div className="pgm-row"><div>Shipping</div><div>Free</div></div>
            <div className="pgm-row pgm-total"><div>Total</div><div>{currency.toUpperCase()} {grandTotalNum.toFixed(2)}</div></div>
          </div>

          {initError && <div className="pgm-error">{initError}</div>}
        </section>

        <section className="pgm-panel pgm-panel-right">
          <h3 className="pgm-heading">Payment</h3>
          <div className="pgm-cta-card">
            <p className="pgm-cta-desc">Secure checkout. Card payments processed by Stripe.</p>

            <div className="pgm-cta-actions">
              <button className="pgm-btn pgm-btn-secondary" onClick={() => navigate(-1)}>Continue shopping</button>

              <button className="pgm-btn pgm-btn-primary" onClick={handleProceed} disabled={creatingIntent}>
                {creatingIntent ? "Preparing…" : `Proceed to pay ${currency.toUpperCase()} ${grandTotalNum.toFixed(2)}`}
              </button>
            </div>

            <div className="pgm-cta-note">
              <small>Use Stripe test card <code>4242 4242 4242 4242</code> in test mode.</small>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
