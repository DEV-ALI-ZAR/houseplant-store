import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

export default function Header() {
  const items = useSelector((state) => state.cart.items);
  const totalCount = Object.values(items).reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header style={{ display: "flex", justifyContent: "space-between", padding: "20px", background: "#efefef" }}>
      <Link to="/products">Products</Link>
      <Link to="/cart">🛒 {totalCount}</Link>
    </header>
  );
}
