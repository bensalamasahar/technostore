export default function produitcard({ produit }) {
  return (
    <div style={cardStyle}>
      <h3 style={title}>{produit.nom}</h3>

      <p style={text}>{produit.categorie}</p>

      <p style={price}>{produit.prix} €</p>
    </div>
  );
}

const cardStyle = {
  background: "white",
  padding: "10px",
  borderRadius: "8px",
  boxShadow: "0 3px 10px rgba(0,0,0,0.1)",
  textAlign: "center",
};

const title = {
  fontWeight: "bold",
  background: "#0a1937",
  color: "white",
  padding: "5px",
  borderRadius: "5px",
};

const text = {
  fontWeight: "bold",
  background: "#f4f4f4",
  padding: "5px",
  marginTop: "5px",
};

const price = {
  fontWeight: "bold",
  color: "#0a1937",
  marginTop: "5px",
};