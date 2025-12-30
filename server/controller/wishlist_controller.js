const Wishlist = require("../model/wishllist");
const User = require("../model/user");

const addWishlist = async (req, res) => {
  try {
    const { productId } = req.body;
    const user = await User.findById(req.user.id).select("-Password"); // exclude password

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    const userId = user._id;
    const existing = await Wishlist.findOne({ userId, productId });
    if (existing) {
      return res.status(400).json({ message: "Product already in wishlist" });
    }

    const newWishlist = new Wishlist({ userId, productId });
    await newWishlist.save();

    res.status(201).json(newWishlist);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const removeProductFromWishlist = async (req, res) => {
  try {
    const { productId } = req.params;
    const user = await User.findById(req.user.id).select("-Password"); // exclude password
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    const userId = user._id;

    const deleted = await Wishlist.findOneAndDelete({ userId, productId });
    if (!deleted) {
      return res.status(404).json({ message: "Product not found in wishlist" });
    }
    res.json({ message: "Product removed from wishlist" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getWishlistByUserId = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-Password"); // exclude password
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    const userId = user._id;
    const wishlist = await Wishlist.find({ userId }).populate("productId");
    res.json(wishlist);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  addWishlist,
  removeProductFromWishlist,
  getWishlistByUserId,
};
