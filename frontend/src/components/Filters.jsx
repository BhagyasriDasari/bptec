import React from "react";

export default function Filters({onChange}){
  return (
    <div style={{marginBottom:12}}>
      <input placeholder="Search..." onChange={e=>onChange({search:e.target.value})} />
    </div>
  );
}
