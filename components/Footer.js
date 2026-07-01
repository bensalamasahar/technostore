// components/Footer.jsx
import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>TechStore</h3>
          <p>Votre partenaire high-tech depuis 2020</p>
          <div className="social-links">
            <a href="#" aria-label="Facebook">📘</a>
            <a href="#" aria-label="Twitter">🐦</a>
            <a href="#" aria-label="Instagram">📷</a>
            <a href="#" aria-label="YouTube">▶️</a>
          </div>
        </div>
        
                
        <div className="footer-section">
          <h4>Informations</h4>
          <ul>
            <li><Link href="/mentions-legales">Mentions légales</Link></li>
            <li><Link href="/confidentialite">Confidentialité</Link></li>
            <li><Link href="/cgv">CGV</Link></li>
            <li><Link href="/faq">FAQ</Link></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h4>Contact</h4>
          <p>📧 contact@techstore.fr</p>
          <p>📞 01 23 45 67 89</p>
          <p>📍 123 Rue de la Tech, 75001 Paris</p>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; 2024 TechStore. Tous droits réservés.</p>
      </div>
    </footer>
  )
}