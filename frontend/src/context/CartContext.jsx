import React, { createContext, useState, useEffect } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("cart")) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (item) => {
    setCart((prev) => {
      const exists = prev.find(
        (i) => i.product === item.product && i.size === item.size
      );
      if (exists)
        return prev.map((i) =>
          i.product === item.product && i.size === item.size ? { ...i, qty: i.qty + item.qty } : i
        );
      return [...prev, item];
    });
  };

  const updateQty = (product, size, qty) => {
    setCart((prev) => prev.map((i) => (i.product === product && i.size === size ? { ...i, qty } : i)));
  };

  const removeItem = (product, size) => {
    setCart((prev) => prev.filter((i) => !(i.product === product && i.size === size)));
  };

  const clearCart = () => setCart([]);

  return (
    <CartContext.Provider value={{ cart, addToCart, updateQty, removeItem, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};
