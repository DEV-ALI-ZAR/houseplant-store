import React from "react";
import Header from "../components/Header";
import { PLANTS } from "../data/plants";
import { useSelector, useDispatch } from "react-redux";
import { addToCart } from "../cartSlice";

export default function Products() {
  const items = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  return (
    <>
      <Header />
      <h2 style={{ textAlign: "center" }}>Our Plants</h2>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", padding: "20px" }}>
        {PLANTS.map((p) => (
          <div key={p.id} style={{ border: "1px solid #ccc", padding: "10px", width: "200px" }}>
            <img src={p.img} alt={p.name} />
            <h3>{p.name}</h3>
            <p>${p.price}</p>
            <button onClick={() => dispatch(addToCart(p))} disabled={items[p.id]}>Add to Cart</button>
          </div>
        ))}
      </div>
    </>
  );
}
