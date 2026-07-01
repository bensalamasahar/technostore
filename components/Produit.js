export default function produitpage() {
  return <h1>produit</h1>;
}
export const produit = [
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


const produit = {
  id: 1,
  nom: "Casque Audio Pro",
  description: "Son haute fidélité",
  prix: 89.99,
  categorie: "Audio"
};

// Créer les éléments
const container = document.createElement("div");
document.body.appendChild(container);

// Titre
const titre = document.createElement("h1");
titre.textContent = produit.nom;
titre.style.background = "#0a1937";
titre.style.color = "white";
titre.style.fontWeight = "bold";
titre.style.padding = "10px";
titre.style.borderRadius = "8px";
titre.style.boxShadow = "0 3px 10px rgba(0,0,0,0.2)";

// Description
const desc = document.createElement("p");
desc.textContent = produit.description;
desc.style.background = "#f4f4f4";
desc.style.color = "#333";
desc.style.fontWeight = "bold";
desc.style.padding = "8px";
desc.style.borderRadius = "8px";
desc.style.marginTop = "10px";
desc.style.boxShadow = "0 2px 8px rgba(0,0,0,0.1)";

// Prix
const prix = document.createElement("p");
prix.textContent = produit.prix + " €";
prix.style.fontWeight = "bold";
prix.style.color = "#0a1937";
prix.style.marginTop = "10px";

// Ajouter au container
container.appendChild(titre);
container.appendChild(desc);
container.appendChild(prix);
import ProduitList from "./produitlist";

export default function ProduitPage() {
  return (
    <div>
      <h1 style={title}>Nos Produit</h1>
      <ProduitList />
    </div>
  );
}

const title = {
  textAlign: "center",
  background: "#0a1937",
  color: "white",
  padding: "10px",
  fontWeight: "bold",
};
 // FILTRE SIMPLE EN TEMPS RÉEL
  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={styles.page}>

      <h2>Produit</h2>

      {/* 🔎 BARRE DE RECHERCHE */}
      <input
        type="text"
        placeholder="Rechercher un produit..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={styles.input}
      />

      {/* LISTE PRODUITS */}
      <div style={styles.grid}>
        {filteredProducts.length > 0 ? (
          filteredProducts.map((p) => (
            <div key={p.id} style={styles.card}>
              <h3>{p.name}</h3>
              <p>{p.price} €</p>
            </div>
          ))
        ) : (
          <p>Aucun produit trouvé</p>
        )}
      </div>

    </div>
  );


const styles = {
  page: {
    padding: "30px",
    fontFamily: "Arial",
  },
  input: {
    width: "100%",
    padding: "10px",
    margin: "15px 0",
    borderRadius: "8px",
    border: "1px solid #ddd",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: "15px",
  },
  card: {
    padding: "15px",
    background: "#fff",
    borderRadius: "10px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
  },
};