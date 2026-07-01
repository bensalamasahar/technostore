"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function panier() {
  const [cart, setCart] = useState([]);

  // charger le panier au démarrage
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(data);
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      {/* NAV */}
      <nav style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <Link href="/">Accueil</Link>
        <Link href="/produit">produit</Link>
        <Link href="/promotion">promotion</Link>
        <Link href="/panier">panier</Link>
      </nav>

      <h1>🛒 Mon panier</h1>

      {cart.length === 0 ? (
        <p>Ton panier est vide 😢</p>
      ) : (
        cart.map((item, index) => (
          <div
            key={index}
            style={{
              border: "1px solid #ddd",
              padding: "10px",
              marginBottom: "10px",
              borderRadius: "8px",
            }}
          >
            <h3>{item.title}</h3>
            <p>{item.price}</p>
          </div>
        ))
      )}
    </div>
  );
}
