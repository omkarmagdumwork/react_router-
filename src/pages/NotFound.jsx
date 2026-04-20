import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div style={{ textAlign: "center", padding: "50px" }}>
      <h1 style={{ fontSize: "50px" }}>404</h1>
      <h2>Page Not Found ❌</h2>
      <p>The page you are looking for does not exist.</p>

      <Link to="/">
        <button style={{
          marginTop: "20px",
          padding: "10px 20px",
          border: "none",
          borderRadius: "10px",
          color: "white",
          background: "linear-gradient(to right, #ff416c, #8e2de2)"
        }}>
          Go Home
        </button>
      </Link>
    </div>
  );
}