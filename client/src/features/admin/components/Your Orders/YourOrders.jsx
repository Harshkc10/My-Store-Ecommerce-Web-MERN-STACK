import { useState, useEffect } from "react";
import axios from "axios";

const YourOrders = () => {
  const [orderlist, setOrderlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchOrders = async () => {
      if (!token) {
        setOrderlist([]);
        setLoading(false);
        return;
      }

      try {
        const res = await axios.get("http://localhost:5000/api/order", {
          headers: { Authorization: `Bearer ${token}` },
        });

        // backend sends { orders: [...] }
        const orders = Array.isArray(res.data.orders) ? res.data.orders : [];
        setOrderlist(orders);
      } catch (err) {
        console.error("Error fetching orders:", err);
        setOrderlist([]);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [token]);

  const cancelOrder = async (orderId) => {
    if (!window.confirm("Are you sure you want to cancel this order?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/order/cancle/${orderId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setOrderlist((prev) =>
      prev.map((order) =>
        order._id === orderId ? { ...order, status: "Cancelled" } : order
      )
    );
    } catch (err) {
      console.error("Failed to cancel order:", err);
      alert("Could not cancel order.");
    }
  };

  if (loading)
    return (
      <div className="wishlist-container">
        <p>Loading orders...</p>
      </div>
    );

  return (
    <div className="wishlist-container">
      <h2 className="wishlist-title">My Orders</h2>

      {orderlist.length === 0 ? (
        <p className="wishlist-empty">No orders found.</p>
      ) : (
        <div className="wishlist-grid">
          {orderlist.map((order) => (
            <div key={order._id} className="wishlist-card">
              <div className="wishlist-card-body">
                <h3 className="wishlist-card-title">
                  Order ID: {order._id.slice(-6).toUpperCase()}
                </h3>

                <p className="wishlist-card-meta">
                  Date: {new Date(order.createdAt).toLocaleString()}
                </p>
                <p className="wishlist-card-meta">
                  Status:{" "}
                  <span className={`status status-${order.status.toLowerCase()}`}>
                    {order.status}
                  </span>
                </p>

                <div className="wishlist-items">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="wishlist-item">
                      {/* <p>
                        <strong>{item.Name}</strong> — ₹{item.Price} × {item.quantity}
                      </p> */}
                    </div>
                  ))}
                </div>

                <p className="wishlist-card-price">
                  Total: <strong>₹{(order.amount / 100).toFixed(2)}</strong> ({order.currency.toUpperCase()})
                </p>

                <div className="wishlist-card-actions">
                  {order.status !== "Cancelled" && (
                    <button
                      className="btn btn-cancel"
                      onClick={() => cancelOrder(order._id)}
                    >
                      Cancel Order
                    </button>
                  )}
                  <button
                    className="btn btn-details"
                    onClick={() =>
                      alert(
                        `Order: ${order._id}\nTotal: ₹${(order.amount / 100).toFixed(2)}\nStatus: ${order.status}`
                      )
                    }
                  >
                    Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default YourOrders;
