const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  Name: {
    type: String,
    required: true,
    trim: true,
  },
  LongDescription: {
    type: String,
    required: true,
    trim: true,
  },
  ShortDescription: {
    type: String,
    required: true,
    trim: true,
  },
  Price: {
    type: Number,
    required: true,
  },
  DiscountPrice: {
    type: Number,
    required: true,
  },
  Stock: {
    type: Number,
    required: true,
  },
  Brand: {
    type: String,
    required: true,
    trim: true,
  },
  Category: {
    type: String,
    required: true,
    trim: true,
  },
  ImageUrl: {
    type: String,
    trim: true,
  },
  CreatedAt: {
    type: Date,
    default: Date.now,
  },
});

const Product = mongoose.model("Product", productSchema);
module.exports = Product;
