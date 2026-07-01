import Link from "next/link";

export default function detailproduit({ params }) {
  const produits = [
    {
      id: "1",
      nom: "Ordinateur Portable",
      prix: "2500",
      image: "/ordinateurportable.png",
      description: "Ordinateur performant pour travail et gaming",
      categorie: "Informatique",
    },
    {
      id: "2",
      nom: "Smartphone",
      prix: "1200",
      image: "/R.png",
      description: "Téléphone rapide et moderne",
      categorie: "Téléphonie",
    },
    {
      id: "3",
      nom: "Casque Bluetooth",
      prix: "180",
      image: "/7.png",
      description: "Casque audio haute qualité",
      categorie: "Audio",
    },
  ];

  const produit = produit.find((p) => p.id === params.id);

  if (!produit) {
    return <h1>Produit introuvable ❌</h1>;
  }

  return (
    <div style={{ padding: "20px" }}>
      {/* NAV */}
      <nav style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <Link href="/">Accueil</Link>
        <Link href="/produits">Produits</Link>
        <Link href="/promotion">Promotion</Link>
        <Link href="/panier">Panier</Link>
      </nav>

      <h1>🛍️ Détail produit</h1>

      <div
        style={{
          border: "1px solid #ddd",
          padding: "20px",
          borderRadius: "10px",
          maxWidth: "400px",
        }}
      >
        <img src={produit.image} alt={produit.nom} width="200" />

        <h2>{produit.nom}</h2>
        <p>{produit.description}</p>
        <p>Catégorie: {produit.categorie}</p>

        <h3 style={{ color: "green" }}>{produit.prix} DT</h3>

        <button
          onClick={() => alert("Ajouté au panier 🛒")}
          style={{
            padding: "10px",
            background: "black",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
        >
          Ajouter au panier
        </button>
      </div>
    </div>
  );
}
  