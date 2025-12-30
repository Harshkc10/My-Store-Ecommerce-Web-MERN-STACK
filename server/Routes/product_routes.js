const express = require("express");
const router = express.Router();

const {
  getProductById,
  addProduct,
  getAllProducts,
  SearchProducts,
  getProductsByCategory,
} = require("../controller/product_Controller");
const authMiddleware = require("../MiddleWare/AuthMiddleware");
const { upload } = require("../MiddleWare/uploadImages");

router.post(
  "/add_product",
  authMiddleware,
  upload.single("imageFile"),
  addProduct
);
router.get("/", getAllProducts);
router.get("/search", SearchProducts);
router.get("/Category/:Category", getProductsByCategory);

router.get("/:id", getProductById);

module.exports = router;
