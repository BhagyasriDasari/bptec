import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import CartItem from "../components/CartItem";
import { useNavigate } from "react-router-dom";

export default function Cart(){
  const { cart, updateQty, removeItem, clearCart } = useContext(CartContext);
  const nav = useNavigate();
  const total = cart.reduce((s,i)=>s + i.price * i.qty, 0);

  return (
    <div>
      <h3>Your Cart</h3>
      {cart.length === 0 && <div>Your cart is empty.</div>}
      {cart.map(item=> <CartItem key={item.product + item.size} item={item} onUpdate={updateQty} onRemove={removeItem} />)}
      <h4>Total: ₹{total}</h4>
      <div style={{display:"flex",gap:8}}>
        <button onClick={()=>nav("/checkout")} disabled={cart.length===0}>Checkout</button>
        <button onClick={clearCart}>Clear</button>
      </div>
    </div>
  );
}
