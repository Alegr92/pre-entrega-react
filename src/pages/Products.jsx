import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";


export default function Products() {
const [products, setProducts] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);
const { addToCart } = useCart();


useEffect(() => {
fetch('https://fakestoreapi.com/products')
.then(res => { if (!res.ok) throw new Error('Error al cargar'); return res.json(); })
.then(data => setProducts(data))
.catch(err => setError(err.message))
.finally(() => setLoading(false));
}, []);


if (loading) return <p>Cargando...</p>;
if (error) return <p className="text-red-600">Error: {error}</p>;


return (
<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
{products.map(p => (
<div key={p.id} className="border p-3 rounded">
<Link to={`/product/${p.id}`}>
<img src={p.image} alt={p.title} className="h-40 mx-auto object-contain" />
</Link>
<h3 className="font-semibold text-sm">{p.title}</h3>
<p>${p.price}</p>
<div className="flex gap-2 mt-2">
<button onClick={() => addToCart(p)} className="px-2 py-1 bg-blue-100 rounded">Agregar</button>
<Link to={`/product/${p.id}`} className="px-2 py-1 border rounded">Ver</Link>
</div>
</div>
))}
</div>
);
}