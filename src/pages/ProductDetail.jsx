import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";


export default function ProductDetail() {
const { id } = useParams();
const [product, setProduct] = useState(null);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);
const { addToCart } = useCart();


useEffect(() => {
fetch(`https://fakestoreapi.com/products/${id}`)
.then(res => { if (!res.ok) throw new Error('No encontrado'); return res.json(); })
.then(data => setProduct(data))
.catch(err => setError(err.message))
.finally(() => setLoading(false));
}, [id]);


if (loading) return <p>Cargando...</p>;
if (error) return <p className="text-red-600">{error}</p>;


return (
<div className="grid md:grid-cols-2 gap-4">
<img src={product.image} alt={product.title} className="max-h-80 object-contain" />
<div>
<h2 className="text-xl font-bold">{product.title}</h2>
<p className="text-lg mt-2">${product.price}</p>
<p className="mt-4">{product.description}</p>
<button onClick={() => addToCart(product)} className="mt-4 px-3 py-2 bg-blue-100 rounded">Agregar al carrito</button>
</div>
</div>
);
}