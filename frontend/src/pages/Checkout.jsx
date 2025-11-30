import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Checkout(){
  const { cart, clearCart } = useContext(CartContext);
  const nav = useNavigate();
  const total = cart.reduce((s,i)=>s + i.price * i.qty, 0);

  const placeOrder = async ()=>{
    const res = await api.post("/orders", { items: cart, totalPrice: total });
    clearCart();
    const id = res.data?.id || res.data?._id || "";
    nav("/order/" + id);
  };

  return (
    <div>
      <h3>Checkout</h3>
      <div>Total: ₹{total}</div>
      <button onClick={placeOrder} disabled={cart.length===0}>Place Order</button>
    </div>
  );
}
