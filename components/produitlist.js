import { produit} from "./Produit";
import produitcard from "./produit card";

export default function produitlist() {
  return (
    <div style={grid}>
      {produit.map((p) => (
        <ProduitCard key={p.id} produit={p} />
      ))}
    </div>
  );
}

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(3, 1fr)",
  gap: "10px",
  padding: "20px",
};
