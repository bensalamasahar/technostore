"use client";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="home-page">
      {/* Bannière */}
      <section
        style={{
          textAlign: "center",
          padding: "40px",
          background: "linear-gradient(135deg,#0a1937,#1c2d51)",
          color: "white",
          borderRadius: "10px",
          boxShadow: "0 4px 15px rgba(0,0,0,0.3)",
        }}
      >
        <h1 style={{ fontWeight: "bold" }}>Univers High-Tech</h1>

        <p style={{ fontWeight: "bold" }}>
          Découvrez les meilleurs produits technologiques
        </p>

        {/* Boutons */}
        <div>
          <Link href="/produit">
            <button
              style={{
                margin: "10px",
                padding: "10px 20px",
                border: "none",
                borderRadius: "5px",
                fontWeight: "bold",
                background: "white",
                color: "#0a1937",
                cursor: "pointer",
              }}
            >
              Produitnpm
            </button>
          </Link>

          <Link href="/inscription">
            <button
              style={{
                margin: "10px",
                padding: "10px 20px",
                border: "none",
                borderRadius: "5px",
                fontWeight: "bold",
                background: "#ffcc00",
                color: "#000",
                cursor: "pointer",
              }}
            >
              S'inscrire
            </button>
          </Link>
        </div>
      </section>

      {/* Section bienvenue */}
      <section style={{ textAlign: "center", marginTop: "30px" }}>
        <h2>Bienvenue sur TechStore</h2>

        <p
          style={{
            color: "#ffffff",
            background: "linear-gradient(135deg,#0a1937,#1c2d51)",
            fontWeight: "bold",
            padding: "10px",
            borderRadius: "8px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
            textAlign: "center",
            display: "inline-block",
          }}
        >
          Découvrez les meilleurs produits technologiques au meilleur prix.
        </p>
      </section>
    </div>
  );
}
const handleSearch = (e) => {
  if (e.key === "Enter") {
    const value = search.toLowerCase().trim();

    if (value === "produit") {
      router.push("/produit");
    } else if (value === "inscription") {
      router.push("/inscription");
    }
  }
};
const pages = {
  produit: "/produit",
  inscription: "/inscription",
  contact: "/contact",
  accueil: "/",
};
