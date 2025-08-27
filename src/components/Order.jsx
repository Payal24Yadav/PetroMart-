import React, { useEffect, useState } from "react";
import "../styles/Order.css";

const Order = () => {
  const [orders, setOrders] = useState([]);

  // Dynamic data fetch simulation
  useEffect(() => {
    // Normally aap API call karoge, example:
    // fetch("/api/v1/orders").then(res => res.json()).then(data => setOrders(data));

    // Abhi ke liye example static data as dynamic fetch
    const fetchOrders = async () => {
      const data = [
        {
          id: 1,
          orderId: "101",
          customerName: "Rahul Sharma",
          items: ["Petrol Can", "Oil Bottle"],
          totalQuantity: 15,
          totalPrice: 7500,
          status: "Pending",
        },
        {
          id: 2,
          orderId: "102",
          customerName: "Priya Singh",
          items: ["Diesel Can", "Water Bottle"],
          totalQuantity: 10,
          totalPrice: 5000,
          status: "Completed",
        },
        {
          id: 3,
          orderId: "103",
          customerName: "Aman Verma",
          items: ["Petrol Can", "Oil Bottle", "Water Bottle"],
          totalQuantity: 20,
          totalPrice: 12000,
          status: "Pending",
        },
      ];
      const sorted = data.sort((a, b) => {
        if (a.status === "Pending" && b.status === "Completed") return -1;
        if (a.status === "Completed" && b.status === "Pending") return 1;
        return 0;
      });
      setOrders(sorted);
    };

    fetchOrders();
  }, []);

  // Price formatting function
  const formatPrice = (price) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
    }).format(price);
  };

  return (
    <div className="orders-page">
      <h2 className="page-title">Orders List</h2>

      <div className="orders-grid">
        {orders.map((order) => (
          <div className="order-card" key={order.id}>
            <h3>Order ID: {order.orderId}</h3>
            <p>
              <strong>Customer:</strong> {order.customerName}
            </p>
            <p>
              <strong>Items:</strong> {order.items.join(", ")}
            </p>
            <p>
              <strong>Total Quantity:</strong> {order.totalQuantity}
            </p>
            <p>
              <strong>Total Price:</strong> {formatPrice(order.totalPrice)}
            </p>
            <p className={`status ${order.status.toLowerCase()}`}>
              <strong>Status:</strong> {order.status}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Order;
