import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function Login(){
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const { login } = useContext(AuthContext);
  const nav = useNavigate();

  const onSubmit = async (e)=>{
    e.preventDefault();
    try { await login(email,password); nav("/"); } catch (err){ alert("Login failed"); }
  };

  return (
    <form onSubmit={onSubmit} style={{maxWidth:400}}>
      <h3>Login</h3>
      <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
      <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
      <button type="submit">Login</button>
    </form>
  );
}
