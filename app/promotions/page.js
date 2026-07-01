"use client";

import Link from "next/link";

export default function Promotions() {
  const promos = [
    {
      id: 1,
      title: "PC Portable -20%",
      description: "Ordinateurs performants à prix réduit.",
      oldPrice: "2500 DT",
      newPrice: "2000 DT",
        image: "/ordinateurportable.png",
    },
    {
      id: 2,
      title: "Smartphone -15%",
      description: "Derniers modèles à prix cassé.",
      oldPrice: "1200 DT",
      newPrice: "1020 DT",
        image: "/R.png",
    },
    {
      id: 3,
      title: "Casque Bluetooth -30%",
      description: "Son premium et autonomie longue durée.",
      oldPrice: "180 DT",
      newPrice: "126 DT",
        image: "/7.png",
    },
  ];

  return (
    <div style={{ padding: "20px" }}>
      <nav style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <Link href="/">Accueil</Link>
        <Link href="/produit">Produit</Link>
        <Link href="/blog">Blog</Link>
        <Link href="/contact">Contact</Link>
        <Link href="/promotion">Promotion</Link>
      </nav>

      <h1 style={{ color: "blue" }}>🔥 Promotion</h1>
      <p style={{ color: "blue" }}>Profitez de nos meilleures offres du moment.</p>

      <div style={{ display: "grid", gap: "15px", marginTop: "20px" }}>
        {promos.map((item) => (
          <div
            key={item.id}
            style={{
              border: "1px solid #ddd",
              padding: "15px",
              borderRadius: "10px",
              background: "rgb(29, 59, 98)",
            }}
          >
            <img src={item.image} alt={item.title} width="200" />
            <h2 style={{ color: "blue" }}>{item.title}</h2>
            <p>{item.description}</p>

            <p style={{ textDecoration: "line-through", color: "gray" }}>
              Ancien prix: {item.oldPrice}
            </p>

            <p style={{ color: "red", fontWeight: "bold" }}>
              Nouveau prix: {item.newPrice}
            </p>

            <button
              onClick={() => {
                const cart = JSON.parse(localStorage.getItem("cart")) || [];

                cart.push({
                  title: item.title,
                  price: item.newPrice,
                });

                localStorage.setItem("cart", JSON.stringify(cart));

                alert("Ajouté au panier 🛒");
              }}
              style={{
                marginTop: "10px",
                padding: "8px 12px",
                background: "black",
                color: "white",
                border: "none",
                cursor: "pointer",
              }}
            >
              Acheter
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
