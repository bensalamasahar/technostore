"use client";

import Link from "next/link";
import { useState } from "react";

// Sample blog posts data with placeholder images
const blogPosts = [
  {
    id: "1",
    title: "Les meilleurs ordinateurs portables pour 2026",
    excerpt: "Découvrez notre sélection des meilleurs ordinateurs portables pour le travail et le gaming cette année.",
    image: "https://via.placeholder.com/600x400/667eea/ffffff?text=Ordinateur+Portable",
    date: "15 Juin 2026",
    author: "Sarah Martin",
    category: "Informatique",
    readTime: "5 min",
  },
  {
    id: "2",
    title: "Comment choisir son smartphone ?",
    excerpt: "Guide complet pour choisir le smartphone parfait selon vos besoins et votre budget.",
    image: "https://via.placeholder.com/600x400/764ba2/ffffff?text=Smartphone",
    date: "10 Juin 2026",
    author: "Thomas Dubois",
    category: "Téléphonie",
    readTime: "7 min",
  },
  {
    id: "3",
    title: "Les tendances audio 2026",
    excerpt: "Casques, écouteurs et enceintes : les innovations qui vont marquer l'année.",
    image: "https://via.placeholder.com/600x400/48bb78/ffffff?text=Audio",
    date: "5 Juin 2026",
    author: "Marie Lefèvre",
    category: "Audio",
    readTime: "4 min",
  },
  {
    id: "4",
    title: "Guide du débutant pour le gaming",
    excerpt: "Tout ce que vous devez savoir pour commencer le gaming sur PC.",
    image: "https://via.placeholder.com/600x400/ed8936/ffffff?text=Gaming",
    date: "28 Mai 2026",
    author: "Lucas Petit",
    category: "Gaming",
    readTime: "8 min",
  },
  {
    id: "5",
    title: "Les accessoires indispensables",
    excerpt: "10 accessoires tech qui vont changer votre quotidien.",
    image: "https://via.placeholder.com/600x400/e53e3e/ffffff?text=Accessoires",
    date: "20 Mai 2026",
    author: "Julie Moreau",
    category: "Accessoires",
    readTime: "6 min",
  },
  {
    id: "6",
    title: "IA et technologie en 2026",
    excerpt: "Comment l'intelligence artificielle révolutionne le monde de la tech.",
    image: "https://via.placeholder.com/600x400/38b2ac/ffffff?text=IA",
    date: "15 Mai 2026",
    author: "David Bernard",
    category: "Tech",
    readTime: "10 min",
  },
];

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("Tous");
  const categories = ["Tous", ...new Set(blogPosts.map(post => post.category))];
  
  const filteredPosts = activeCategory === "Tous" 
    ? blogPosts 
    : blogPosts.filter(post => post.category === activeCategory);

  return (
    <main style={{ 
      minHeight: "100vh",
      backgroundColor: "#f8f9fa"
    }}>
      {/* Hero Section */}
      <div style={{
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        color: "white",
        padding: "80px 20px",
        textAlign: "center"
      }}>
        <h1 style={{
          fontSize: "3rem",
          marginBottom: "20px",
          fontWeight: "bold"
        }}>
          📱 Blog Tech
        </h1>
        <p style={{
          fontSize: "1.2rem",
          maxWidth: "600px",
          margin: "0 auto",
          opacity: 0.9
        }}>
          Découvrez les dernières tendances, astuces et actualités du monde de la technologie
        </p>
      </div>

      {/* Categories Filter */}
      <div style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "30px 20px",
        display: "flex",
        gap: "15px",
        flexWrap: "wrap",
        justifyContent: "center"
      }}>
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            style={{
              padding: "10px 25px",
              backgroundColor: activeCategory === category ? "#667eea" : "white",
              color: activeCategory === category ? "white" : "#333",
              border: activeCategory === category ? "none" : "2px solid #e0e0e0",
              borderRadius: "25px",
              cursor: "pointer",
              fontWeight: "500",
              transition: "all 0.3s ease",
            }}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Blog Posts Grid */}
      <div style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "20px 20px 60px",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
        gap: "30px"
      }}>
        {filteredPosts.map((post) => (
          <article key={post.id} style={{
            backgroundColor: "white",
            borderRadius: "12px",
            overflow: "hidden",
            boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
            transition: "transform 0.3s ease, box-shadow 0.3s ease",
          }}>
            <div style={{
              height: "220px",
              backgroundColor: "#667eea",
              backgroundImage: `url(${post.image})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              position: "relative"
            }}>
              <span style={{
                position: "absolute",
                top: "15px",
                left: "15px",
                backgroundColor: "#667eea",
                color: "white",
                padding: "5px 15px",
                borderRadius: "20px",
                fontSize: "0.8rem",
                fontWeight: "500"
              }}>
                {post.category}
              </span>
            </div>

            <div style={{ padding: "25px" }}>
              <div style={{
                display: "flex",
                alignItems: "center",
                gap: "15px",
                fontSize: "0.9rem",
                color: "#666",
                marginBottom: "12px"
              }}>
                <span>📅 {post.date}</span>
                <span>⏱️ {post.readTime}</span>
              </div>

              <h2 style={{
                fontSize: "1.3rem",
                marginBottom: "12px",
                color: "#333",
                fontWeight: "600",
                lineHeight: "1.4"
              }}>
                {post.title}
              </h2>

              <p style={{
                color: "#666",
                lineHeight: "1.6",
                marginBottom: "20px",
                fontSize: "0.95rem"
              }}>
                {post.excerpt}
              </p>

              <div style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                borderTop: "1px solid #f0f0f0",
                paddingTop: "20px"
              }}>
                <div style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px"
                }}>
                  <div style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "50%",
                    backgroundColor: "#667eea",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "white",
                    fontWeight: "bold",
                    fontSize: "1.1rem"
                  }}>
                    {post.author.charAt(0)}
                  </div>
                  <div>
                    <div style={{
                      fontWeight: "500",
                      color: "#333",
                      fontSize: "0.9rem"
                    }}>
                      {post.author}
                    </div>
                  </div>
                </div>

                <Link href={`/blog/${post.id}`} style={{
                  color: "#667eea",
                  textDecoration: "none",
                  fontWeight: "500",
                  fontSize: "0.95rem",
                }}>
                  Lire plus →
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Newsletter Section */}
      <div style={{
        backgroundColor: "#2d3748",
        padding: "60px 20px",
        color: "white"
      }}>
        <div style={{
          maxWidth: "600px",
          margin: "0 auto",
          textAlign: "center"
        }}>
          <h2 style={{ fontSize: "2rem", marginBottom: "15px" }}>
            💌 Abonnez-vous à notre newsletter
          </h2>
          <p style={{ opacity: 0.8, marginBottom: "30px", lineHeight: "1.6" }}>
            Recevez les derniers articles et actualités tech directement dans votre boîte mail
          </p>
          <div style={{
            display: "flex",
            gap: "15px",
            justifyContent: "center",
            flexWrap: "wrap"
          }}>
            <input
              type="email"
              placeholder="Votre email"
              style={{
                padding: "14px 20px",
                border: "none",
                borderRadius: "8px",
                fontSize: "1rem",
                flex: "1",
                minWidth: "250px",
                color: "#333"
              }}
            />
            <button style={{
              padding: "14px 30px",
              backgroundColor: "#667eea",
              color: "white",
              border: "none",
              borderRadius: "8px",
              fontSize: "1rem",
              fontWeight: "500",
              cursor: "pointer",
              transition: "background 0.3s ease"
            }}>
              S'abonner
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
