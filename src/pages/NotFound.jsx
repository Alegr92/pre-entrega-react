import React from "react";
import { Link } from "react-router-dom";
export default function NotFound() {
return (
<div>
<h2 className="text-xl font-semibold">404 - No encontrado</h2>
<Link to="/" className="text-blue-600">Volver al inicio</Link>
</div>
);
}