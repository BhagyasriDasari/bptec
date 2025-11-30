import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";

export default function Navbar(){
  const { cart } = useContext(CartContext);
  const { user } = useContext(AuthContext);

  return (
    <header className="header">
      <div className="container" style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <div style={{display:"flex",gap:16,alignItems:"center"}}>
          <Link to="/"><strong>Clothing</strong></Link>
          <Link to="/products">Products</Link>
        </div>
        <div style={{display:"flex",gap:12,alignItems:"center"}}>
          <Link to="/cart">Cart ({cart.reduce((s,i)=>s+i.qty,0)})</Link>
          {user ? <span>{user.name}</span> : <Link to="/login">Login</Link>}
        </div>
      </div>
    </header>
  );
}
