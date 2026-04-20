import React from "react";

const cars = [
  {
    name: "Maruti Swift",
    price: "₹5,00,000",
    img: "https://imgd.aeplcdn.com/664x374/n/cw/ec/159099/swift-exterior-right-front-three-quarter.jpeg"
  },
  {
    name: "Hyundai i20",
    price: "₹6,50,000",
    img: "https://imgd.aeplcdn.com/664x374/n/cw/ec/40535/i20-exterior-right-front-three-quarter-5.jpeg"
  },
  {
    name: "Tata Nexon",
    price: "₹8,00,000",
    img: "https://imgd.aeplcdn.com/664x374/n/cw/ec/40432/nexon-exterior-right-front-three-quarter.jpeg"
  },
  {
    name: "Mahindra Thar",
    price: "₹12,00,000",
    img: "https://imgd.aeplcdn.com/664x374/n/cw/ec/40087/thar-exterior-right-front-three-quarter.jpeg"
  }
];

export default function Home() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>🚗 IndiCar - Buy Cars</h1>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        gap: "20px"
      }}>
        {cars.map((car, index) => (
          <div key={index} style={{
            borderRadius: "15px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
            overflow: "hidden"
          }}>
            <img src={car.img} alt={car.name} style={{ width: "100%" }} />
            <div style={{ padding: "10px" }}>
              <h3>{car.name}</h3>
              <p>{car.price}</p>
              <button style={{
                width: "100%",
                padding: "10px",
                color: "white",
                border: "none",
                borderRadius: "10px",
                background: "linear-gradient(to right, #ff416c, #8e2de2)"
              }}>
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}