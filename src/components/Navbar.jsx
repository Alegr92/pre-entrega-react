import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { cart } = useCart();
  const navigate = useNavigate();

  return (
    <nav className="w-full shadow-md p-4 flex justify-between items-center bg-white">
      {/* Enlaces de navegación */}
      <div className="flex items-center gap-4">
        <Link to="/" className="text-xl font-bold">Mi eCommerce</Link>
        <Link to="/products">Productos</Link>
        <Link to="/about">Sobre</Link>
      </div>

      {/* Carrito */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate("/cart")}
          className="px-3 py-1 border rounded-lg hover:bg-gray-100 transition"
        >
          Carrito ({cart.reduce((s, p) => s + p.qty, 0)})
        </button>
      </div>
    </nav>
  );
}
