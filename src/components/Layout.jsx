import React from "react";
import Navbar from "./Navbar";


export default function Layout({ children }) {
return (
<div className="min-h-screen flex flex-col">
<Navbar />
<main className="container mx-auto p-4 flex-1">{children}</main>
<footer className="text-center p-4 text-sm text-gray-500">Pre-Entrega React</footer>
</div>
);
}
