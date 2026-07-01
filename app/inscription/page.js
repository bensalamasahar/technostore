"use client";

import { useState } from "react";
import link from "next/link";

export default function Inscription() {
  const [form, setForm] = useState({
    nom: "",
    prenom: "",
    email: "",
    password: "",
    confirm: "",
    accept: false,
  });

  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const submit = (e) => {
    e.preventDefault();

    setError("");
    setMsg("");

    // validation simple
    if (
      !form.nom ||
      !form.prenom ||
      !form.email ||
      !form.password ||
      !form.confirm
    ) {
      setError("Tous les champs sont obligatoires");
      return;
    }

    if (form.email.indexOf("@") === -1) {
      setError("Email invalide");
      return;
    }

    if (form.password.length < 6) {
      setError("Mot de passe trop court (min 6 caractères)");
      return;
    }

    if (form.password !== form.confirm) {
      setError("Les mots de passe ne correspondent pas");
      return;
    }

    if (!form.accept) {
      setError("Vous devez accepter les conditions");
      return;
    }

    setMsg("Inscription réussie ✔ Bienvenue !");
    setForm({
      nom: "",
      prenom: "",
      email: "",
      password: "",
      confirm: "",
      accept: false,
    });
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Inscription</h2>

        <form onSubmit={submit}>

          <input
            type="text"
            name="nom"
            placeholder="Nom"
            value={form.nom}
            onChange={handleChange}
            style={styles.input}
          />

          <input
            type="text"
            name="prenom"
            placeholder="Prénom"
            value={form.prenom}
            onChange={handleChange}
            style={styles.input}
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            style={styles.input}
          />

          <input
            type="password"
            name="password"
            placeholder="Mot de passe"
            value={form.password}
            onChange={handleChange}
            style={styles.input}
          />

          <input
            type="password"
            name="confirm"
            placeholder="Confirmer mot de passe"
            value={form.confirm}
            onChange={handleChange}
            style={styles.input}
          />

          <div style={styles.checkbox}>
            <input
              type="checkbox"
              name="accept"
              checked={form.accept}
              onChange={handleChange}
            />
            <label style={{ marginLeft: "8px" }}>
              J'accepte les conditions
            </label>
          </div>

          <button type="submit" style={styles.button}>
            S'inscrire
          </button>

        </form>

        {error && <p style={styles.error}>{error}</p>}
        {msg && <p style={styles.success}>{msg}</p>}
      </div>
    </div>
  );
}

const styles = {
  page: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg,#4a6cf7,#6dd5ed)",
  },
  card: {
    background: "#fff",
    padding: "30px",
    borderRadius: "15px",
    width: "380px",
    boxShadow: "0 15px 30px rgba(0,0,0,0.2)",
    textAlign: "center",
  },
  title: {
    marginBottom: "15px",
  },
  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "8px",
    border: "1px solid #ddd",
    outline: "none",
  },
  checkbox: {
    display: "flex",
    alignItems: "center",
    margin: "10px 0",
    fontSize: "14px",
  },
  button: {
    width: "100%",
    padding: "12px",
    background: "#4a6cf7",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
  error: {
    color: "red",
    marginTop: "10px",
  },
  success: {
    color: "green",
    marginTop: "10px",
  },
};