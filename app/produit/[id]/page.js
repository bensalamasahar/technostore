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

// Make the component function async
export default async function ProductDetailPage({ params }) {
  // Await the params Promise before accessing its properties
  const { id } = await params;
  const product = produits.find(p => p.id === id);

  if (!product) {
    return (
      <main style={{ padding: "20px", textAlign: "center" }}>
        <h1>Produit non trouvé</h1>
        <p>Le produit avec l'ID {id} n'existe pas.</p>
        <a href="/produit" style={{ color: "blue", textDecoration: "underline" }}>
          Retour à la liste des produits
        </a>
      </main>
    );
  }

  return (
    <main style={{ padding: "20px" }}>
      <a href="/produit" style={{ display: "inline-block", marginBottom: "20px", color: "blue", textDecoration: "underline" }}>
        ← Retour à la liste
      </a>
      
      <div style={{ 
        display: "flex", 
        gap: "40px", 
        alignItems: "flex-start",
        flexWrap: "wrap"
      }}>
        <div style={{ flex: "1", minWidth: "300px" }}>
          <img 
            src={product.image} 
            alt={product.nom} 
            style={{ 
              width: "100%", 
              maxWidth: "400px", 
              height: "auto",
              borderRadius: "8px"
            }}
          />
        </div>
        
        <div style={{ flex: "1", minWidth: "300px" }}>
          <h1 style={{ color: "blue", fontSize: "2rem" }}>{product.nom}</h1>
          <p style={{ fontSize: "1.5rem", fontWeight: "bold", color: "#0070f3" }}>
            Prix : {product.prix} DT
          </p>
          <p style={{ fontSize: "1.1rem", margin: "20px 0" }}>
            {product.description}
          </p>
          <p style={{ 
            display: "inline-block", 
            padding: "5px 15px", 
            backgroundColor: "#f0f0f0", 
            borderRadius: "20px",
            fontSize: "0.9rem"
          }}>
            Catégorie : {product.categorie}
          </p>
          
          <button style={{ 
            marginTop: "30px", 
            padding: "12px 30px", 
            backgroundColor: "#0070f3", 
            color: "white", 
            border: "none", 
            borderRadius: "6px",
            fontSize: "1rem",
            cursor: "pointer",
            display: "block"
          }}>
            Ajouter au panier
          </button>
        </div>
      </div>
    </main>
  );
}
