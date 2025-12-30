const express = require("express");

const protect = require("../MiddleWare/AuthMiddleware");

const {
  addToCart,
  getCartList,
  removeFromCart,
  updateCart,
} = require("../controller/cart_Controller");

const router = express.Router();

router.post("/", protect, addToCart);
router.get("/", protect, getCartList);
router.delete("/:id", protect, removeFromCart);
router.put("/:id", protect, updateCart);

module.exports = router;
