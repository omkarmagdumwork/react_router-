import React from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{
      display: "flex",
      gap: "20px",
      padding: "15px",
      color: "white",
      background: "linear-gradient(to right, #ff416c, #8e2de2, #f7971e)"
    }}>
      <NavLink to="/">Home</NavLink>
      <NavLink to="/about">About</NavLink>
      <NavLink to="/register">Register</NavLink>
      <NavLink to="/sell">Sell Car</NavLink>
      <NavLink to="/cars">Cars</NavLink>
      
    </nav>
  );
}