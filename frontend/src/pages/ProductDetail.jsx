import React, { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import { CartContext } from "../context/CartContext";

export default function ProductDetail(){
  const { id } = useParams();
  const [product,setProduct] = useState(null);
  const { addToCart } = useContext(CartContext);
  const [size, setSize] = useState("");
  const [qty, setQty] = useState(1);
  const nav = useNavigate();

  useEffect(()=>{ api.get("/products/" + id).then(r=>setProduct(r.data)); },[id]);

  if (!product) return <div>Loading...</div>;

  const handleAdd = ()=>{
    addToCart({ product: product._id, name: product.name, image: product.image, size, qty, price: product.price });
    nav("/cart");
  };

  return (
    <div>
      <h2>{product.name}</h2>
      <img src={product.image} alt="" style={{width:300}} />
      <p>₹{product.price}</p>
      <div>
        <select value={size} onChange={e=>setSize(e.target.value)}>
          <option value="">Select size</option>
          {product.sizes.map(s=> <option key={s} value={s}>{s}</option>)}
        </select>
      </div>
      <div>
        <input type="number" value={qty} min={1} onChange={e=>setQty(Number(e.target.value))} />
      </div>
      <button onClick={handleAdd}>Add to cart</button>
    </div>
  );
}
