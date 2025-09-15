// src/pages/Login.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const nav = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const found = users.find(u => u.email === email && u.password === password);

    if (found) {
      // ✅ Save current user in localStorage
      localStorage.setItem("currentUser", JSON.stringify(found));
      alert(`Welcome back, ${found.firstName || found.email}!`);
      nav("/"); // ✅ Redirect to home
    } else {
      alert("Invalid credentials (this is a frontend demo).");
    }
  }

  return (
    <section className="auth container">
      <h2>Login</h2>
      <form onSubmit={handleSubmit} className="auth-form">
        <input
          value={email}
          onChange={e => setEmail(e.target.value)}
          type="email"
          placeholder="Email"
          required
        />
        <input
          value={password}
          onChange={e => setPassword(e.target.value)}
          type="password"
          placeholder="Password"
          required
        />
        <button type="submit" className="btn btn-primary">
          Login
        </button>
      </form>
    </section>
  );
}
