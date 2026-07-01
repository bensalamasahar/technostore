// components/Header.jsx
import Link from 'next/link'

export default function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <Link href="/" className="logo">
          <h1>TechStore</h1>
          <span className="tagline">High-Tech & Innovation</span>
        </Link>
        <div className="header-actions">
          <button className="search-btn">🔍</button>
          <button className="cart-btn">🛒</button>
          <button className="user-btn">👤</button>
        </div>
      </div>
    </header>
  )
}