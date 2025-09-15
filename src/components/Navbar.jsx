// src/components/Navbar.jsx
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const [currentUser, setCurrentUser] = useState(null);
  const nav = useNavigate();

  useEffect(() => {
    const current = JSON.parse(localStorage.getItem("currentUser"));
    setCurrentUser(current);

    // 👇 Listen for localStorage changes
    function handleStorageChange() {
      const updated = JSON.parse(localStorage.getItem("currentUser"));
      setCurrentUser(updated);
    }

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  function handleLogout() {
    localStorage.removeItem("currentUser");
    setCurrentUser(null);
    nav("/");
  }

  return (
    <nav className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="logo">EventHub</Link>
        <div className="nav-links">
          <Link to="/">Home</Link>
          {currentUser ? (
            <button onClick={handleLogout} className="btn btn-logout">
              Logout
            </button>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/signup" className="btn btn-primary">Sign Up</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
