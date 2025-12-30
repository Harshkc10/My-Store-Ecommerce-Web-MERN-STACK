const Cart = require("../model/cart.js");
const Product = require("../model/product.js");

const addToCart = async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    const userId = req.user.id;

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    let cartItem = await Cart.findOne({ productId, userId });

    if (cartItem) {
      cartItem.quantity += quantity || 1;
      await cartItem.save();
    } else {
      cartItem = await Cart.create({
        productId,
        userId,
        quantity: quantity || 1,
      });
    }

    res.status(201).json({
      message: "Product added to cart",
      cartItem,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getCartList = async (req, res) => {
  try {
    const userId = req.user.id;
    const cartList = await Cart.find({ userId }).populate(
      "productId",
      "Name Price DiscountPrice ImageUrl Brand Stock"
    );

    res.json({
      count: cartList.length,
      cartList,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const removeFromCart = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const cartItem = await Cart.findOneAndDelete({ _id: id, userId });
    if (!cartItem) {
      return res.status(404).json({ message: "Product not found in cart" });
    }

    res.json({ message: "Product removed from cart" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateCart = async (req, res) => {
  try {
    const { id } = req.params; // cart item id
    const userId = req.user.id;
    const { quantity } = req.body;

    if (typeof quantity === "undefined" || quantity === null) {
      return res.status(400).json({ message: "Quantity is required" });
    }

    const qtyNumber = Number(quantity);
    if (isNaN(qtyNumber) || qtyNumber < 1) {
      return res
        .status(400)
        .json({ message: "Quantity must be a number >= 1" });
    }

    const cartItem = await Cart.findOne({ _id: id, userId });
    if (!cartItem) {
      return res.status(404).json({ message: "Cart item not found" });
    }

    cartItem.quantity = qtyNumber;
    await cartItem.save();

    // Optionally populate product data back in response
    await cartItem.populate(
      "productId",
      "name price discountPrice imageUrl brand stock"
    );

    res.json({ message: "Cart updated", cartItem });
  } catch (error) {
    console.error("updateCart error:", error);
    res.status(500).json({ message: error.message });
  }
};

module.exports = { addToCart, getCartList, removeFromCart, updateCart };
