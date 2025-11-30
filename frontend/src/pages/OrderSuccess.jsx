import React, { useEffect, useState } from "react";
import api from "../services/api";
import { useParams } from "react-router-dom";

export default function OrderSuccess(){
  const { id } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(()=>{ if (id) api.get("/orders/" + id).then(r=>setOrder(r.data)); },[id]);

  if (!order) return <div>Loading...</div>;
  return (
    <div>
      <h3>Order Confirmed</h3>
      <p>Order ID: {order._id}</p>
      <p>Total: ₹{order.totalPrice}</p>
    </div>
  );
}
