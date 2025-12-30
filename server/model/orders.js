const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true }, // price in smallest currency unit (e.g. paise)
  quantity: { type: Number, required: true },
});

const orderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: false, // if you’re not always logged in
    },
    paymentIntentId: { type: String, required: true, unique: true },
    items: [itemSchema],
    currency: { type: String, default: "INR" },
    amount: { type: Number, required: true }, // total amount in paise/cents
    status: {
      type: String,
      enum: ["pending", "succeeded", "canceled"],
      default: "succeeded",
    },
  },
  { timestamps: true }
);

const Order = mongoose.model("Order", orderSchema);
module.exports = Order;
