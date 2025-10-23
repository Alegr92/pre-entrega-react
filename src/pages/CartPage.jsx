import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";


export default function CartPage() {
const { cart, removeFromCart, updateQty, clearCart } = useCart();
const total = cart.reduce((s, p) => s + p.price * p.qty, 0).toFixed(2);


if (cart.length === 0) return (
<div>
<h2 className="text-xl">Tu carrito está vacío</h2>
<Link to="/products" className="text-blue-600">Ver productos</Link>
</div>
);


return (
<div>
<h2 className="text-xl mb-4">Carrito</h2>
{cart.map(item => (
<div key={item.id} className="flex items-center gap-4 border p-2 mb-2 rounded">
<img src={item.image} className="w-20 h-20 object-contain" />
<div className="flex-1">
<div className="font-semibold">{item.title}</div>
<div>${item.price} x {item.qty}</div>
<input type="number" min="1" value={item.qty} onChange={(e)=>updateQty(item.id, Number(e.target.value))} className="border p-1 w-16 mt-1" />
<button onClick={()=>removeFromCart(item.id)} className="ml-2 border px-2 py-1 rounded">Eliminar</button>
</div>
</div>
))}
<div className="mt-4 flex justify-between">
<div>Total: <strong>${total}</strong></div>
<div>
<button onClick={clearCart} className="border px-3 py-1 rounded mr-2">Vaciar</button>
<button className="bg-green-100 px-3 py-1 rounded">Pagar</button>
</div>
</div>
</div>
);
}