// src/pages/Signup.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const nav = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    if (password !== confirm) {
      alert("Passwords do not match");
      return;
    }
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    if (users.find(u => u.email === email)) {
      alert("An account with this email already exists.");
      return;
    }
    users.push({ firstName, email, password });
    localStorage.setItem("users", JSON.stringify(users));
    alert("Account created! You can now log in.");
    nav("/login");
  }

  return (
    <section className="auth container">
      <h2>Sign Up</h2>
      <form onSubmit={handleSubmit} className="auth-form">
        <input value={firstName} onChange={e => setFirstName(e.target.value)} type="text" placeholder="First name" required />
        <input value={email} onChange={e => setEmail(e.target.value)} type="email" placeholder="Email" required />
        <input value={password} onChange={e => setPassword(e.target.value)} type="password" placeholder="Password" required />
        <input value={confirm} onChange={e => setConfirm(e.target.value)} type="password" placeholder="Confirm password" required />
        <button type="submit" className="btn btn-primary">Create account</button>
      </form>
    </section>
  );
}
