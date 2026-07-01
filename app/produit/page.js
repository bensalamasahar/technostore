import Link from "next/link";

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

export default function ProduitPage() {
  return (
    <main style={{ padding: "20px" }}>
      <h1>Nos Produits</h1>

      <div style={{ display: "flex", gap: "20px", marginTop: "20px", flexWrap: "wrap" }}>
        {produits.map((product) => (
          <div 
            key={product.id}
            style={{ 
              border: "1px solid #ddd", 
              padding: "15px", 
              borderRadius: "8px", 
              textAlign: "center",
              width: "250px"
            }}
          >
            <img 
              src={product.image} 
              alt={product.nom} 
              width="200" 
              height="200"
              style={{ objectFit: "contain" }}
            />
            <h2 style={{ color: "blue" }}>{product.nom}</h2>
            <p>Prix : {product.prix} DT</p>
            <p style={{ fontSize: "14px", color: "#666" }}>{product.description}</p>
            <p style={{ fontSize: "12px", color: "#999" }}>Catégorie: {product.categorie}</p>

            <Link href={`/produit/${product.id}`}>
              <button style={{ 
                marginTop: "10px", 
                padding: "8px 16px", 
                backgroundColor: "#0070f3", 
                color: "white", 
                border: "none", 
                borderRadius: "4px",
                cursor: "pointer"
              }}>
                Voir détails
              </button>
            </Link>
          </div>
        ))}
      </div>
    </main>
  );
}
