"use client";

import { useState } from "react";
import Link from "next/link";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    email: "",
    adresse: "",
    contact: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.nom.trim()) {
      newErrors.nom = "Le nom est requis";
    } else if (formData.nom.length < 2) {
      newErrors.nom = "Le nom doit contenir au moins 2 caractères";
    }

    if (!formData.prenom.trim()) {
      newErrors.prenom = "Le prénom est requis";
    } else if (formData.prenom.length < 2) {
      newErrors.prenom = "Le prénom doit contenir au moins 2 caractères";
    }

    if (!formData.email.trim()) {
      newErrors.email = "L'email est requis";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Veuillez entrer un email valide";
    }

    if (!formData.adresse.trim()) {
      newErrors.adresse = "L'adresse est requise";
    }

    if (!formData.contact.trim()) {
      newErrors.contact = "Le numéro de contact est requis";
    } else if (!/^[0-9+\s-]{8,15}$/.test(formData.contact)) {
      newErrors.contact = "Veuillez entrer un numéro valide (8-15 chiffres)";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
      // Reset form after successful submission
      setFormData({
        nom: "",
        prenom: "",
        email: "",
        adresse: "",
        contact: "",
      });
    }, 1500);
  };

  const handleReset = () => {
    setFormData({
      nom: "",
      prenom: "",
      email: "",
      adresse: "",
      contact: "",
    });
    setErrors({});
    setIsSubmitted(false);
  };

  if (isSubmitted) {
    return (
      <div style={styles.successContainer}>
        <div style={styles.successCard}>
          <div style={styles.successIcon}>✅</div>
          <h1 style={styles.successTitle}>Message envoyé !</h1>
          <p style={styles.successText}>
            Merci de nous avoir contactés. Nous vous répondrons dans les plus brefs délais.
          </p>
          <div style={styles.buttonGroup}>
            <button onClick={handleReset} style={styles.buttonPrimary}>
              Envoyer un autre message
            </button>
            <Link href="/" style={styles.buttonSecondary}>
              Retour à l'accueil
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.pageContainer}>
      <div style={styles.backgroundDecoration} />
      
      <div style={styles.card}>
        {/* Header */}
        <div style={styles.header}>
          <h1 style={styles.title}>📬 Contactez-nous</h1>
          <p style={styles.subtitle}>
            Nous sommes là pour répondre à toutes vos questions
          </p>
        </div>

        <form onSubmit={handleSubmit} style={styles.form}>
          {/* Nom & Prénom - 2 columns on desktop */}
          <div style={styles.row}>
            <div style={styles.fieldGroup}>
              <label style={styles.label}>
                Nom <span style={styles.required}>*</span>
              </label>
              <input
                type="text"
                name="nom"
                value={formData.nom}
                onChange={handleChange}
                placeholder="Votre nom"
                style={{
                  ...styles.input,
                  ...(errors.nom && styles.inputError),
                }}
              />
              {errors.nom && <span style={styles.errorText}>{errors.nom}</span>}
            </div>

            <div style={styles.fieldGroup}>
              <label style={styles.label}>
                Prénom <span style={styles.required}>*</span>
              </label>
              <input
                type="text"
                name="prenom"
                value={formData.prenom}
                onChange={handleChange}
                placeholder="Votre prénom"
                style={{
                  ...styles.input,
                  ...(errors.prenom && styles.inputError),
                }}
              />
              {errors.prenom && <span style={styles.errorText}>{errors.prenom}</span>}
            </div>
          </div>

          {/* Email */}
          <div style={styles.fieldGroup}>
            <label style={styles.label}>
              Email <span style={styles.required}>*</span>
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="votre@email.com"
              style={{
                ...styles.input,
                ...(errors.email && styles.inputError),
              }}
            />
            {errors.email && <span style={styles.errorText}>{errors.email}</span>}
          </div>

          {/* Adresse */}
          <div style={styles.fieldGroup}>
            <label style={styles.label}>
              Adresse <span style={styles.required}>*</span>
            </label>
            <input
              type="text"
              name="adresse"
              value={formData.adresse}
              onChange={handleChange}
              placeholder="Votre adresse complète"
              style={{
                ...styles.input,
                ...(errors.adresse && styles.inputError),
              }}
            />
            {errors.adresse && <span style={styles.errorText}>{errors.adresse}</span>}
          </div>

          {/* Contact */}
          <div style={styles.fieldGroup}>
            <label style={styles.label}>
              Numéro de téléphone <span style={styles.required}>*</span>
            </label>
            <input
              type="tel"
              name="contact"
              value={formData.contact}
              onChange={handleChange}
              placeholder="+216 12 345 678"
              style={{
                ...styles.input,
                ...(errors.contact && styles.inputError),
              }}
            />
            {errors.contact && <span style={styles.errorText}>{errors.contact}</span>}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            style={{
              ...styles.submitButton,
              ...(isLoading && styles.submitButtonDisabled),
            }}
          >
            {isLoading ? (
              <>
                <span style={styles.spinner} /> Envoi en cours...
              </>
            ) : (
              "📩 Envoyer le message"
            )}
          </button>
        </form>

        {/* Information Display */}
        <div style={styles.infoSection}>
          <h3 style={styles.infoTitle}>📋 Aperçu des informations</h3>
          <div style={styles.infoGrid}>
            <div style={styles.infoItem}>
              <span style={styles.infoLabel}>Nom :</span>
              <span style={styles.infoValue}>{formData.nom || "—"}</span>
            </div>
            <div style={styles.infoItem}>
              <span style={styles.infoLabel}>Prénom :</span>
              <span style={styles.infoValue}>{formData.prenom || "—"}</span>
            </div>
            <div style={styles.infoItem}>
              <span style={styles.infoLabel}>Email :</span>
              <span style={styles.infoValue}>{formData.email || "—"}</span>
            </div>
            <div style={styles.infoItem}>
              <span style={styles.infoLabel}>Adresse :</span>
              <span style={styles.infoValue}>{formData.adresse || "—"}</span>
            </div>
            <div style={styles.infoItem}>
              <span style={styles.infoLabel}>Contact :</span>
              <span style={styles.infoValue}>{formData.contact || "—"}</span>
            </div>
          </div>
        </div>

        <div style={styles.footer}>
          <Link href="/" style={styles.backLink}>
            ← Retour à l'accueil
          </Link>
        </div>
      </div>
    </div>
  );
}

/* ================= STYLES ================= */

const styles = {
  pageContainer: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "40px 20px",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    position: "relative",
  },

  backgroundDecoration: {
    position: "absolute",
    top: "-50%",
    right: "-50%",
    width: "100%",
    height: "100%",
    background: "radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)",
    pointerEvents: "none",
  },

  card: {
    maxWidth: "700px",
    width: "100%",
    backgroundColor: "white",
    borderRadius: "24px",
    padding: "45px",
    boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
    position: "relative",
    zIndex: 1,
  },

  header: {
    textAlign: "center",
    marginBottom: "30px",
  },

  title: {
    fontSize: "2.2rem",
    fontWeight: "700",
    color: "#2d3748",
    marginBottom: "8px",
  },

  subtitle: {
    color: "#718096",
    fontSize: "1rem",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },

  row: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "20px",
  },

  fieldGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },

  label: {
    fontSize: "0.95rem",
    fontWeight: "600",
    color: "#2d3748",
  },

  required: {
    color: "#e53e3e",
  },

  input: {
    padding: "12px 16px",
    border: "2px solid #e2e8f0",
    borderRadius: "10px",
    fontSize: "1rem",
    transition: "all 0.3s ease",
    outline: "none",
    backgroundColor: "#f7fafc",
    color: "#2d3748",
  },

  inputError: {
    borderColor: "#fc8181",
    backgroundColor: "#fff5f5",
  },

  errorText: {
    color: "#e53e3e",
    fontSize: "0.85rem",
    marginTop: "4px",
  },

  submitButton: {
    padding: "14px 20px",
    backgroundColor: "#667eea",
    color: "white",
    border: "none",
    borderRadius: "10px",
    fontSize: "1.05rem",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.3s ease",
    marginTop: "10px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "10px",
  },

  submitButtonDisabled: {
    opacity: 0.7,
    cursor: "not-allowed",
  },

  spinner: {
    display: "inline-block",
    width: "20px",
    height: "20px",
    border: "3px solid rgba(255,255,255,0.3)",
    borderRadius: "50%",
    borderTopColor: "white",
    animation: "spin 0.8s linear infinite",
  },

  infoSection: {
    marginTop: "30px",
    paddingTop: "25px",
    borderTop: "2px solid #e2e8f0",
  },

  infoTitle: {
    fontSize: "1.1rem",
    fontWeight: "600",
    color: "#2d3748",
    marginBottom: "15px",
  },

  infoGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "10px",
  },

  infoItem: {
    display: "flex",
    flexDirection: "column",
    padding: "8px 12px",
    backgroundColor: "#f7fafc",
    borderRadius: "8px",
  },

  infoLabel: {
    fontSize: "0.75rem",
    fontWeight: "600",
    color: "#a0aec0",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
  },

  infoValue: {
    fontSize: "0.95rem",
    color: "#2d3748",
    fontWeight: "500",
    marginTop: "2px",
  },

  footer: {
    marginTop: "20px",
    textAlign: "center",
  },

  backLink: {
    color: "#667eea",
    textDecoration: "none",
    fontWeight: "500",
    transition: "color 0.3s ease",
  },

  // Success page styles
  successContainer: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "40px 20px",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  },

  successCard: {
    maxWidth: "500px",
    width: "100%",
    backgroundColor: "white",
    borderRadius: "24px",
    padding: "50px 40px",
    textAlign: "center",
    boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
  },

  successIcon: {
    fontSize: "4rem",
    marginBottom: "20px",
  },

  successTitle: {
    fontSize: "2rem",
    fontWeight: "700",
    color: "#2d3748",
    marginBottom: "12px",
  },

  successText: {
    color: "#718096",
    fontSize: "1.05rem",
    lineHeight: "1.6",
    marginBottom: "30px",
  },

  buttonGroup: {
    display: "flex",
    gap: "15px",
    flexDirection: "column",
  },

  buttonPrimary: {
    padding: "14px 20px",
    backgroundColor: "#667eea",
    color: "white",
    border: "none",
    borderRadius: "10px",
    fontSize: "1rem",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.3s ease",
  },

  buttonSecondary: {
    padding: "14px 20px",
    backgroundColor: "transparent",
    color: "#667eea",
    border: "2px solid #667eea",
    borderRadius: "10px",
    fontSize: "1rem",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.3s ease",
    textDecoration: "none",
    textAlign: "center",
  },
};

// Add CSS animations
if (typeof document !== 'undefined') {
  const styleSheet = document.createElement("style");
  styleSheet.textContent = `
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
    
    input:focus {
      border-color: #667eea !important;
      box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.2) !important;
      background-color: white !important;
    }
    
    button:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 10px 20px rgba(102, 126, 234, 0.3);
    }
    
    .button-secondary:hover {
      background: #667eea !important;
      color: white !important;
    }
    
    .back-link:hover {
      color: #5a67d8 !important;
      text-decoration: underline !important;
    }

    @media (max-width: 640px) {
      .row {
        grid-template-columns: 1fr !important;
        gap: 15px !important;
      }
      
      .info-grid {
        grid-template-columns: 1fr !important;
      }
    }
  `;
  document.head.appendChild(styleSheet);
}
