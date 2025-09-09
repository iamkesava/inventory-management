import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from "react-router-dom";
import FilterToolbar from "./pages/cogsreport";
import Login from "./pages/Auth/Login";
import Dashboard from "./pages/Dashboard";
import Admin from "./pages/Admin";

// Sidebar Link Component
function SidebarLink({ to, label, activePath, setActivePath, onClick }) {
  const isActive = activePath === to;

  return (
    <Link
      to={to}
      onClick={(e) => {
        if (onClick) {
          e.preventDefault(); // stop default navigation if custom handler exists
          onClick();
        } else {
          setActivePath(to);
        }
      }}
      style={{
        textDecoration: "none",
        color: "black",
        padding: "3px",
        borderRadius: "6px",
        backgroundColor: isActive ? "#d1d5db" : "#eceef2ff",
        textAlign: "center",
        fontSize: isActive ? "18px" : "16px",
        fontWeight: isActive ? "bold" : "normal",
        transform: isActive ? "scale(1.1)" : "scale(1)",
        border: isActive ? "3px solid grey" : "2px solid transparent",
        transition: "all 0.2s ease",
      }}
    >
      {label}
    </Link>
  );
}

export default function App() {
  const [open, setOpen] = useState(true);
  const [activePath, setActivePath] = useState("/page1");
  const [isAuthenticated, setIsAuthenticated] = useState(false); // ✅ track login

  return (
    <Router>
      {!isAuthenticated ? (
        // ✅ Show only login page if not logged in
        <Login onLoginSuccess={() => setIsAuthenticated(true)} />
      ) : (
        // ✅ Show full app only if logged in
        <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh", width: "100%" }}>
          {/* Title Bar */}
          <div
            style={{
              backgroundColor: "#060821",
              color: "white",
              padding: "12px 16px",
              fontSize: "20px",
              fontWeight: "bold",
              display: "flex",
              alignItems: "center",
            }}
          >
            {/* Hamburger Menu */}
            <button
              style={{
                backgroundColor: "transparent",
                border: "none",
                cursor: "pointer",
                marginRight: "16px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                height: "18px",
                width: "24px",
                padding: 0,
              }}
              onClick={() => setOpen(!open)}
            >
              <span style={{ height: "3px", background: "white", borderRadius: "2px" }}></span>
              <span style={{ height: "3px", background: "white", borderRadius: "2px" }}></span>
              <span style={{ height: "3px", background: "white", borderRadius: "2px" }}></span>
            </button>

            <span>COGS Report</span>
          </div>

          {/* Content Area */}
          <div style={{ display: "flex", flex: 1, width: "100%" }}>
            {/* Sidebar */}
            {open && (
              <div
                style={{
                  backgroundColor: "#060821",
                  color: "white",
                  padding: "16px",
                  width: "200px",
                  flexShrink: 0,
                }}
              >
                <nav style={{ display: "flex", flexDirection: "column", gap: "2vh" }}>
                  <SidebarLink to="/page1" label="Dashboard" activePath={activePath} setActivePath={setActivePath} />
                  <SidebarLink to="/page2" label="COGS report" activePath={activePath} setActivePath={setActivePath} />
                  <SidebarLink to="/page3" label="Admin" activePath={activePath} setActivePath={setActivePath} />
                  <SidebarLink
                    to="/"
                    label="Logout"
                    activePath={activePath}
                    setActivePath={setActivePath}
                    onClick={() => setIsAuthenticated(false)}
                  />
                </nav>
              </div>
            )}

            {/* Page Content */}
            <div style={{ flex: 1, padding: "20px", backgroundColor: "#eef0f4ff" }}>
              <Routes>
                <Route path="/page1" element={<Dashboard />} />
                <Route path="/page2" element={<FilterToolbar />} />
                <Route path="/page3" element={<Admin />} />
                {/* ✅ Always redirect "/" to Dashboard */}
                <Route path="/" element={<Navigate to="/page1" replace />} />
              </Routes>
            </div>
          </div>
        </div>
      )}
    </Router>
  );
}
