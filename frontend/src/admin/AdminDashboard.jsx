import React, { useState } from "react";
import CreateCarForm from "../components/CreateCarForm";
import "./AdminDashboard.css";

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("dashboard");

  return (
    <div className="admin-dashboard">
      <h2>Admin Dashboard</h2>
      <nav className="admin-nav">
        <button
          className={activeTab === "dashboard" ? "active" : ""}
          onClick={() => setActiveTab("dashboard")}
        >
          Dashboard
        </button>
        <button
          className={activeTab === "addCar" ? "active" : ""}
          onClick={() => setActiveTab("addCar")}
        >
          Add Car
        </button>
      </nav>
      <div className="admin-content">
        {activeTab === "dashboard" && (
          <p>Welcome, Admin! Manage products and orders here.</p>
        )}
        {activeTab === "addCar" && <CreateCarForm />}
      </div>
    </div>
  );
};

export default AdminDashboard;