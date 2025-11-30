import React from "react";

export default function CartItem({item, onUpdate, onRemove}){
  return (
    <div style={{display:"flex",gap:12,alignItems:"center",borderBottom:"1px solid #eee",padding:"8px 0"}}>
      <img src={item.image} alt={item.name} style={{width:80,height:80,objectFit:"cover"}} />
      <div style={{flex:1}}>
        <div>{item.name}</div>
        <div>Size: {item.size}</div>
      </div>
      <div>
        <input type="number" value={item.qty} min={1} onChange={e=>onUpdate(item.product,item.size,Number(e.target.value))} style={{width:60}} />
      </div>
      <button onClick={()=>onRemove(item.product,item.size)}>Remove</button>
    </div>
  );
}
