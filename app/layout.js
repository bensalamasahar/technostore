// app/layout.js

import "./globals.css";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "TechStore – High-Tech & Innovation",
  description:
    "Découvrez les meilleurs produits technologiques au meilleur prix.",
  keywords: "high-tech, innovation, technologie, produits technologiques",
  authors: [{ name: "TechStore" }],
  openGraph: {
    title: "TechStore – High-Tech & Innovation",
    description:
      "Découvrez les meilleurs produit technologiques au meilleur prix.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        <div className="layout-container">
          <Header />
          <Navbar />

          <main className="main-content">{children}</main>

          <Footer />
        </div>
      </body>
    </html>
  );
}
