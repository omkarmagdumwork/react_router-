import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Register from "./pages/Register.jsx";
import SellCar from "./pages/SellCar.jsx";
import Cars from "./pages/Cars.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/register" element={<Register />} />
        <Route path="/sell" element={<SellCar />} />
        <Route path="/cars" element={<Cars />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}