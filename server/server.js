const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");
const dotenv = require("dotenv");
const Product = require("./model/product");
const productRoutes = require("./Routes/product_routes");
const userRoutes = require("./Routes/user_routes");
const wishlistRoutes = require("./Routes/wishlist_routes");
const cartRoutes = require("./Routes/cart_routes");
const Stripe = require("stripe");
const orderRoutes = require("./Routes/order_routes");

dotenv.config();

const app = express();
app.use(cors());
app.use(bodyParser.json());


const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

function computeAmount(items) {
  // items: [{ id, price, quantity }]
  // assume price is in rupees (INR) or dollars; adapt accordingly
  const total = items.reduce((sum, it) => sum + (Number(it.price) * (it.quantity || 1)), 0);
  // convert to paisa/cents
  return Math.round(total * 100);
}

// Connect to MongoDB
mongoose
  .connect(process.env.MONGODB_URL, {
    // useNewUrlParser: true,
    // useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log(err));

app.post('/api/create-payment-intent', async (req, res) => {
  try {
    const { mode, product, cartItems, currency = 'inr' } = req.body;

    let items = [];
    if (mode === 'single') {
      // product expected: { id, name, price, quantity? }
      items = [{ ...product, quantity: product.quantity || 1 }];
    } else if (mode === 'cart') {
      // cartItems expected: [{ id, name, price, quantity }]
      items = cartItems;
    } else {
      return res.status(400).json({ error: 'Invalid mode' });
    }

    const amount = computeAmount(items); // in smallest unit

    // create PaymentIntent
    const paymentIntent = await stripe.paymentIntents.create({
      amount,
      currency,
      // optional metadata to tie to your order
      metadata: {
        integration_check: 'accept_a_payment',
        mode,
        items: JSON.stringify(items.map(i => ({ id: i.id, qty: i.quantity })))
      }
    });

    res.json({
      clientSecret: paymentIntent.client_secret,
      amount,
      currency
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// Optional: simple order confirmation endpoint (call after successful payment)
app.post('/api/record-order', async (req, res) => {
  // store order in DB; verify paymentIntent status or rely on webhook
  // Minimal placeholder:
  const { paymentIntentId, items, user } = req.body;
  // TODO: persist order
  res.json({ ok: true });
});

app.use("/uploads", express.static("uploads"));

app.use("/api/product", productRoutes);

app.use("/api/auth", userRoutes);

app.use("/api/wishlist", wishlistRoutes);

app.use("/api/cart", cartRoutes);

app.use("/api/order", orderRoutes);

app.listen(process.env.PORT, () =>
  console.log("🚀 Server running on http://localhost:5000")
);
