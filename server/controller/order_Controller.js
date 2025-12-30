const { get } = require("mongoose");
const Order = require("../model/orders");

 const saveOrderSummary = async (req, res) => {
  try {
    const { paymentIntentId, items, currency, amount } = req.body;
    const userId = req.user?.id || null; // optional if JWT auth middleware is used

    if (!paymentIntentId || !items || !amount) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    // prevent duplicate entries for same payment
    const existing = await Order.findOne({ paymentIntentId });
    if (existing) {
      return res.status(200).json({ message: "Order already recorded" });
    }

    const order = new Order({
      user: userId,
      paymentIntentId,
      items,
      currency,
      amount,
      status: "succeeded",
    });

    await order.save();

    res.status(201).json({
      success: true,
      message: "Order summary saved successfully",
      order,
    });
  } catch (err) {
    console.error("Error saving order:", err);
    res.status(500).json({ message: "Failed to save order", error: err.message });
  }
};


const getUserOrders = async (req, res) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }   
    const orders = await Order.find({ user: userId }).sort({ createdAt: -1 });
    res.json({ orders });
  } catch (err) {
    console.error("Error fetching user orders:", err);
    res.status(500).json({ message: "Failed to fetch orders", error: err.message });
  }
};

const cancleOrder = async (req, res) => { 
  try {
    const userId = req.user?.id;
    const orderId = req.params.id;
    if (!userId) {  
      return res.status(401).json({ message: "Unauthorized" });
    }
    const order = await Order.findOne({ _id: orderId, user: userId });
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    } 
    if (order.status === "canceled") {
      return res.status(400).json({ message: "Order already canceled" });
    }
    order.status = "canceled";
    await order.save();
    res.json({ message: "Order canceled successfully" });
  }
  catch (err) {
    console.error("Error canceling order:", err);
    res.status(500).json({ message: "Failed to cancel order", error: err.message });
  }
};


module.exports = { saveOrderSummary ,getUserOrders,cancleOrder};