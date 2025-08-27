import React, { useEffect, useState } from "react";
import { FaGasPump, FaShoppingCart, FaUsers, FaOilCan } from "react-icons/fa";

import "../styles/Dashboard.css";

const Dashboard = () => {
  const [data, setData] = useState({
    petrol: 0,
    diesel: 0,
    ordersToday: 0,
    totalCustomers: 0,
  });

  const [stock, setStock] = useState({
    petrol: 0,
    diesel: 0,
    kerosene: 0,
    lubricants: 0,
  });

  const [recentActivities, setRecentActivities] = useState([]);
  const [percent, setPercent] = useState(0);

  const maxSales = 30000; // target
  const RADIUS = 15.9155; // circle radius
  const CIRCUMFERENCE = 2 * Math.PI * RADIUS; // full length of circle stroke

  useEffect(() => {
    const fetchData = () => {
      const newData = {
        petrol: 12450,
        diesel: 82,
        ordersToday: 235,
        totalCustomers: 1324,
      };

      setData(newData);

      setStock({
        petrol: 5000,
        diesel: 7200,
        kerosene: 1500,
        lubricants: 120,
      });

      setRecentActivities([
        "Order 4523 completed for 50L Petrol",
        "Diesel stock updated: +2000L",
        "New customer registered: John Doe",
        "Payment received: Order 4512",
      ]);

      // ✅ yahin pe percent calculate karo newData se
      const totalSales = newData.petrol + newData.diesel;
      const calculatedPercent = Math.round((totalSales / maxSales) * 100);
      setPercent(calculatedPercent);
    };

    fetchData();
    const interval = setInterval(fetchData, 3000);

    return () => clearInterval(interval);
  }, []);

  const stats = [
    {
      title: "Petrol Sales (Liters)",
      value: data.petrol,
      color: "#ff9800",
      icon: <FaGasPump />,
    },
    {
      title: "Diesel Sales (Liters)",
      value: data.diesel,
      color: "#4caf50",
      icon: <FaOilCan />,
    },
    {
      title: "Orders Today",
      value: data.ordersToday,
      color: "#2196f3",
      icon: <FaShoppingCart />,
    },
    {
      title: "Total Customers",
      value: data.totalCustomers,
      color: "#9c27b0",
      icon: <FaUsers />,
    },
  ];

  return (
    <div className="main-content">
      {/* Header */}
      <div className="header">
        <h1>Petrol Station Dashboard</h1>
        <div className="profile">
          <span>Admin</span>
          <img src="https://i.pravatar.cc/40" alt="Profile" />
        </div>
      </div>

      {/* Stats Cards */}
      <div className="cards">
        {stats.map((stat, index) => (
          <div
            className="card"
            key={index}
            style={{
              borderTop: `4px solid ${stat.color}`,
              position: "relative",
            }}
          >
            <h3>{stat.title}</h3>
            <p>{stat.value.toLocaleString()}</p>
            <span className="card-top-icon">{stat.icon}</span>
          </div>
        ))}
      </div>

      {/* Overview & Activity */}
      <div className="overview-activity">
        {/* Stock Overview */}
        <div className="overview">
          <h3>Stock Overview</h3>
          <ul>
            <li>Petrol: {stock.petrol.toLocaleString()}L remaining</li>
            <li>Diesel: {stock.diesel.toLocaleString()}L remaining</li>
            <li>Kerosene: {stock.kerosene.toLocaleString()}L remaining</li>
            <li>Lubricants: {stock.lubricants.toLocaleString()} bottles</li>
          </ul>
        </div>

        {/* Total Sale Progress */}
        <div className="activity">
          <h3>Total Sale Progress</h3>
          <div className="progress-circle-container">
            <svg className="progress-circle-svg" viewBox="0 0 36 36">
              <path
                className="circle-bg"
                d="M18 2.0845
                a 15.9155 15.9155 0 0 1 0 31.831
                a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className="circle"
                strokeDasharray={CIRCUMFERENCE}
                strokeDashoffset={
                  CIRCUMFERENCE - (percent / 100) * CIRCUMFERENCE
                }
                d="M18 2.0845
                a 15.9155 15.9155 0 0 1 0 31.831
                a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <text x="18" y="20.35" className="percentage">
                {percent}%
              </text>
            </svg>
          </div>
        </div>

        {/* Recent Activities */}
        <div className="activity">
          <h3>Recent Activities</h3>
          <ul>
            {recentActivities.map((act, i) => (
              <li key={i}>{act}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
