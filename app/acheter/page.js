"use client";

import Link from "next/link";

export default function AcheterPage() {
  return (
    <div style={styles.container}>
      <h1>🛒 Achat du produit</h1>

      <div style={styles.card}>
        <h2>Ordinateur Portable</h2>

        <p>
          <strong>Prix :</strong> 2 000 DT
        </p>

        <p>
          Merci de votre intérêt pour ce produit. Cliquez sur le bouton
          ci-dessous pour confirmer votre achat.
        </p>

        <button
          style={styles.button}
          onClick={() => alert("Votre commande a été enregistrée !")}
        >
          Confirmer l'achat
        </button>

        <br />
        <br />

        <Link href="/produit">← Retour aux produits</Link>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    background: "#f5f5f5",
  },
  card: {
    width: "400px",
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
    textAlign: "center",
  },
  button: {
    padding: "10px 20px",
    background: "#0070f3",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};
