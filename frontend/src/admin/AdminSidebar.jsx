
import React from "react";
import "./AdminSidebar.css";

const AdminSidebar = () => {
  return (
    <aside className="admin-sidebar">
      <h2>Admin Panel</h2>
      <ul>
        <li>Dashboard</li>
        <li>Manage Cars</li>
        <li>Orders</li>
        <li>Users</li>
      </ul>
    </aside>
  );
};

export default AdminSidebar;
