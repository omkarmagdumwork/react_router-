import React from "react";

export default function SellCar() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Sell Your Car</h1>
      <input placeholder="Car Name" /><br /><br />
      <input placeholder="Price" /><br /><br />
      <button>Post Ad</button>
    </div>
  );
}