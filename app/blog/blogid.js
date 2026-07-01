"use client";

import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

export default function BlogDetail() {
  const { id } = useParams();
  const router = useRouter();

  const posts = [
    {
      id: "1",
      title: "Introduction à React",
      image: "https://via.placeholder.com/600x400/667eea/ffffff?text=React",
      date: "10 Janvier 2026",
      content: "React est une bibliothèque JavaScript utilisée pour créer des interfaces utilisateur modernes et dynamiques. Elle permet de construire des applications web complexes avec une gestion efficace de l'état et un rendu optimisé.",
      category: "React",
      author: "Sarah Martin",
      readTime: "5 min",
    },
    {
      id: "2",
      title: "Next.js Guide Complet",
      image: "https://via.placeholder.com/600x400/764ba2/ffffff?text=Next.js",
      date: "12 Janvier 2026",
      content: "Next.js est un framework React qui permet de créer des applications web rapides et SEO friendly. Il offre le rendu côté serveur, la génération de sites statiques et le routage basé sur les fichiers.",
      category: "Next.js",
      author: "Thomas Dubois",
      readTime: "8 min",
    },
    {
      id: "3",
      title: "JavaScript Facile",
      image: "https://via.placeholder.com/600x400/48bb78/ffffff?text=JavaScript",
      date: "15 Janvier 2026",
      content: "JavaScript permet de rendre les pages web interactives et dynamiques. C'est le langage de programmation le plus utilisé pour le développement web frontend et backend avec Node.js.",
      category: "JavaScript",
      author: "Marie Lefèvre",
      readTime: "6 min",
    },
    {
      id: "4",
      title: "CSS Moderne",
      image: "https://via.placeholder.com/600x400/ed8936/ffffff?text=CSS",
      date: "18 Janvier 2026",
      content: "CSS permet de styliser les pages web et créer des designs modernes. Avec Flexbox, Grid et les animations CSS, il est possible de réaliser des interfaces utilisateur impressionnantes.",
      category: "CSS",
      author: "Lucas Petit",
      readTime: "4 min",
    },
    {
      id: "5",
      title: "Devenir Développeur Frontend",
      image: "https://via.placeholder.com/600x400/e53e3e/ffffff?text=Frontend",
      date: "20 Janvier 2026",
      content: "Un développeur frontend crée les interfaces visibles des applications web. Il maîtrise HTML, CSS, JavaScript et les frameworks modernes comme React, Vue ou Angular.",
      category: "Carrière",
      author: "Julie Moreau",
      readTime: "10 min",
    },
  ];

  const post = posts.find((p) => p.id === id);

  if (!post) {
    return (
      <div style={styles.page}>
        <div style={styles.card}>
          <h2 style={styles.notFound}>📄 Article introuvable</h2>
          <p style={styles.notFoundText}>L'article que vous recherchez n'existe pas.</p>
          <button 
            style={styles.button} 
            onClick={() => router.push("/blog")}
          >
            ⬅ Retour au blog
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <article style={styles.card}>
        <div style={styles.categoryBadge}>
          {post.category}
        </div>

        <img 
          src={post.image} 
          alt={post.title} 
          style={styles.image} 
        />

        <h1 style={styles.title}>{post.title}</h1>

        <div style={styles.metadata}>
          <span style={styles.metadataItem}>✍️ {post.author}</span>
          <span style={styles.metadataItem}>📅 {post.date}</span>
          <span style={styles.metadataItem}>⏱️ {post.readTime}</span>
        </div>

        <p style={styles.content}>{post.content}</p>

        <div style={styles.divider} />

        <div style={styles.buttonGroup}>
          <button 
            style={styles.button} 
            onClick={() => router.push("/blog")}
          >
            ⬅ Retour au blog
          </button>
          <button 
            style={{...styles.button, ...styles.buttonSecondary}} 
            onClick={() => router.push("/")}
          >
            🏠 Accueil
          </button>
        </div>

        <div style={styles.relatedSection}>
          <h3 style={styles.relatedTitle}>Articles similaires</h3>
          <div style={styles.relatedPosts}>
            {posts
              .filter(p => p.id !== id)
              .slice(0, 3)
              .map(relatedPost => (
                <Link 
                  key={relatedPost.id} 
                  href={`/blog/${relatedPost.id}`}
                  style={styles.relatedLink}
                >
                  <div style={styles.relatedItem}>
                    <span style={styles.relatedItemTitle}>{relatedPost.title}</span>
                    <span style={styles.relatedItemDate}>{relatedPost.date}</span>
                  </div>
                </Link>
              ))
            }
          </div>
        </div>
      </article>
    </div>
  );
}

/* ================= STYLES ================= */

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    padding: "40px 20px",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  
  card: {
    background: "#ffffff",
    padding: "40px",
    borderRadius: "20px",
    maxWidth: "700px",
    width: "100%",
    boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
    position: "relative",
  },
  
  categoryBadge: {
    display: "inline-block",
    backgroundColor: "#667eea",
    color: "white",
    padding: "6px 18px",
    borderRadius: "20px",
    fontSize: "0.85rem",
    fontWeight: "600",
    marginBottom: "20px",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
  },
  
  image: {
    width: "100%",
    height: "auto",
    borderRadius: "12px",
    marginBottom: "20px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
  },
  
  title: {
    fontSize: "2rem",
    fontWeight: "700",
    color: "#2d3748",
    marginBottom: "15px",
    lineHeight: "1.3",
    textAlign: "left",
  },
  
  metadata: {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap",
    marginBottom: "20px",
    paddingBottom: "20px",
    borderBottom: "2px solid #f0f0f0",
  },
  
  metadataItem: {
    color: "#718096",
    fontSize: "0.9rem",
  },
  
  content: {
    fontSize: "1.05rem",
    lineHeight: "1.8",
    color: "#4a5568",
    margin: "20px 0",
    textAlign: "justify",
  },
  
  divider: {
    height: "2px",
    background: "linear-gradient(to right, #667eea, transparent)",
    margin: "30px 0",
  },
  
  buttonGroup: {
    display: "flex",
    gap: "15px",
    flexWrap: "wrap",
  },
  
  button: {
    flex: 1,
    padding: "12px 25px",
    background: "#667eea",
    color: "white",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    fontSize: "1rem",
    fontWeight: "600",
    transition: "all 0.3s ease",
    minWidth: "150px",
  },
  
  buttonSecondary: {
    background: "transparent",
    color: "#667eea",
    border: "2px solid #667eea",
  },
  
  notFound: {
    fontSize: "2rem",
    color: "#2d3748",
    marginBottom: "10px",
  },
  
  notFoundText: {
    color: "#718096",
    marginBottom: "20px",
  },
  
  relatedSection: {
    marginTop: "30px",
    paddingTop: "20px",
    borderTop: "2px solid #f0f0f0",
  },
  
  relatedTitle: {
    fontSize: "1rem",
    fontWeight: "600",
    color: "#2d3748",
    marginBottom: "15px",
  },
  
  relatedPosts: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  
  relatedLink: {
    textDecoration: "none",
    color: "inherit",
    transition: "all 0.2s ease",
  },
  
  relatedItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px 15px",
    backgroundColor: "#f7fafc",
    borderRadius: "8px",
    transition: "all 0.2s ease",
  },
  
  relatedItemTitle: {
    fontWeight: "500",
    color: "#2d3748",
    fontSize: "0.95rem",
  },
  
  relatedItemDate: {
    color: "#a0aec0",
    fontSize: "0.85rem",
  },
};

// Add hover effects with CSS
if (typeof document !== 'undefined') {
  const styleSheet = document.createElement("style");
  styleSheet.textContent = `
    button:hover {
      transform: translateY(-2px);
      box-shadow: 0 10px 20px rgba(102, 126, 234, 0.3);
    }
    .button-secondary:hover {
      background: #667eea;
      color: white !important;
    }
    .related-item:hover {
      background: #edf2f7 !important;
      transform: translateX(5px);
    }
  `;
  document.head.appendChild(styleSheet);
}
