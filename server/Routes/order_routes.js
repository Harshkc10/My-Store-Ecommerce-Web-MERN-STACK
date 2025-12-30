const express = require("express");
const { saveOrderSummary, getUserOrders, cancleOrder } = require("../controller/order_Controller.js");
const authMiddleware = require("../MiddleWare/AuthMiddleware.js");


const router = express.Router();

// router.post("/summary", verifyToken, saveOrderSummary);
router.post("/summary",authMiddleware, saveOrderSummary);
router.get("/",authMiddleware, getUserOrders);
router.delete("/cancle/:id",authMiddleware, cancleOrder);

module.exports = router;
