const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  UserName: {
    type: String,
    required: true,
    trim: true,
  },
  Email: {
    type: String,
    required: true,
    trim: true,
  },
  Password: {
    type: String,
    required: true,
    trim: true,
  },
  Gender: {
    type: String,
    required: true,
  },
  Wishlist: [{ type: mongoose.Schema.Types.ObjectId, ref: "Product" }],

  Role: {
    type: String,
    enum: ["user", "admin", "seller"],
    default: "user",
  },
  SellerName: {
    type: String,
    trim: true,
    default: "",
  },
});
const User = mongoose.model("User", userSchema);
module.exports = User;
