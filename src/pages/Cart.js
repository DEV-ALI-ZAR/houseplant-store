import React from "react";
import Header from "../components/Header";
import { useSelector, useDispatch } from "react-redux";
import { increase, decrease, removeItem } from "../cartSlice";
import { Link } from "react-router-dom";

export default function Cart() {
  const items = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const totalQuantity = Object.values(items).reduce((acc, item) => acc + item.quantity, 0);
  const totalCost = Object.values(items).reduce((acc, item) => acc + item.quantity * item.price, 0);

  return (
    <>
      <Header />
      <h2 style={{ textAlign: "center" }}>Shopping Cart</h2>
      <p>Total Items: {totalQuantity}</p>
      <p>Total Cost: ${totalCost}</p>

      {Object.values(items).map((item) => (
        <div key={item.id} style={{ display: "flex", alignItems: "center", gap: "20px", padding: "10px" }}>
          <img src={item.img} alt={item.name} />
          <h3>{item.name}</h3>
          <p>${item.price}</p>
          <button onClick={() => dispatch(increase(item.id))}>+</button>
          <button onClick={() => dispatch(decrease(item.id))}>-</button>
          <button onClick={() => dispatch(removeItem(item.id))}>Delete</button>
        </div>
      ))}

      <button onClick={() => alert("Coming Soon")}>Checkout</button>
      <Link to="/products"><button>Continue Shopping</button></Link>
    </>
  );
}
