import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  NavLink,
} from "react-router-dom";
import "../styles/Admin.css";

import {
  FaTachometerAlt,
  FaPlus,
  FaEye,
  FaShoppingCart,
  FaSignOutAlt,
} from "react-icons/fa";

import Dashboard from "./Dashboard";
import Items from "./Items";
import Add from "./Add";
import Order from "./Order";

const Admin = () => {
  return (
    <Router>
      <div className="dashboard-container">
        {/* Sidebar */}
        <div className="sidebar">
          <h2>M-Petro Admin</h2>
          <NavLink
            to="/dashboard"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            <FaTachometerAlt /> Dashboard
          </NavLink>
          <NavLink
            to="/add"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            <FaPlus /> Add Item
          </NavLink>
          <NavLink
            to="/items"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            <FaEye /> View Item
          </NavLink>
          <NavLink
            to="/order"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            <FaShoppingCart /> Order Item
          </NavLink>

          {/* <NavLink
            to="/logout"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            <FaSignOutAlt /> Logout
          </NavLink> */}

          <button className="logout-btn">
            <FaSignOutAlt /> Logout
          </button>

          <div className="sidebar-bottom">
            <img src="/images/twenty.png" alt="Sidebar Logo" />
          </div>
        </div>

        {/* Main content */}
        <div className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/add" element={<Add />} />
            <Route path="/items" element={<Items />} />
            <Route path="/order" element={<Order />} />
            <Route path="/dashboard" element={<Dashboard />} />
            {/* Add routes for settings, support, logout if needed */}
          </Routes>
        </div>
      </div>
    </Router>
  );
};

export default Admin;
