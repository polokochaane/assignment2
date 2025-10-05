// SidebarLayout.js
import React from "react";
import { Link, Outlet } from "react-router-dom";
import "../App.css";

export default function SidebarLayout() {
  return (
    <div className="dashboard-container">
      <aside className="sidebar">
        <h2>LUCT Reporting</h2>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/reports">Reports</Link>
        <Link to="/ratings">Ratings</Link>
        <Link to="/monitoring">Monitoring</Link>
        <Link to="/reportform">Submit Report</Link>
      </aside>
      <main className="main-content">
        <Outlet /> {/* nested route content will render here */}
      </main>
    </div>
  );
}
