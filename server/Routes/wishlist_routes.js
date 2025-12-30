const express = require("express");
const router = express.Router();
const {
  addWishlist,
  removeProductFromWishlist,
  getWishlistByUserId,
} = require("../controller/wishlist_controller");
const authMiddleware = require("../MiddleWare/AuthMiddleware");

router.post("/add", authMiddleware, addWishlist);
router.delete("/remove/:productId", authMiddleware, removeProductFromWishlist);
router.get("/", authMiddleware, getWishlistByUserId);
module.exports = router;
