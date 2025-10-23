import React, { createContext, useContext, useEffect, useState } from "react";


const CartContext = createContext();
export const useCart = () => useContext(CartContext);


export function CartProvider({ children }) {
const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem("cart_v1")) || []);


useEffect(() => {
localStorage.setItem("cart_v1", JSON.stringify(cart));
}, [cart]);


const addToCart = (product) => {
setCart((prev) => {
const existing = prev.find((p) => p.id === product.id);
if (existing) return prev.map((p) => (p.id === product.id ? { ...p, qty: p.qty + 1 } : p));
return [...prev, { ...product, qty: 1 }];
});
};


const removeFromCart = (id) => setCart((prev) => prev.filter((p) => p.id !== id));
const updateQty = (id, qty) => setCart((prev) => prev.map((p) => (p.id === id ? { ...p, qty } : p)));
const clearCart = () => setCart([]);


return (
<CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQty, clearCart }}>
{children}
</CartContext.Provider>
);
}