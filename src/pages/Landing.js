import React from "react";
import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div style={{ textAlign: "center", padding: "60px", backgroundImage: "url('https://via.placeholder.com/1200')", backgroundSize: "cover", height: "100vh" }}>
      <h1>GreenLeaf Houseplants</h1>
      <p>Your trusted source for beautiful indoor plants.</p>
      <Link to="/products">
        <button style={{ padding: "10px 20px", fontSize: "18px" }}>Get Started</button>
      </Link>
    </div>
  );
}
