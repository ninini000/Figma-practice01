import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

const links = [
  { to: '/lineup',   label: '商品ラインナップ' },
  { to: '/features', label: '商品特徴' },
  { to: '/research', label: '研究開発のこだわり' },
  { to: '/sleep',    label: '眠りについて' },
  { to: '/history',  label: '研究ヒストリー' },
]

export default function Nav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()

  return (
    <>
      <header className="top-header">
        <Link to="/" className="logo">THINK SLEEP</Link>
        <nav>
          {links.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              style={{ color: location.pathname === to ? '#8c8774' : undefined }}
            >
              &gt; {label}
            </Link>
          ))}
          <Link
            to="/showroom"
            className="cta-btn"
            style={{ display: 'inline-block', width: 'auto', height: 'auto', padding: '4px 14px', fontSize: '11px', textDecoration: 'none', lineHeight: '1.5', flexShrink: 0 }}
          >
            &gt; ショールーム
          </Link>
        </nav>
        <button
          className="hamburger-btn"
          aria-label="メニューを開く"
          onClick={() => setIsMenuOpen(true)}
        >
          ☰
        </button>
      </header>

      <div
        className={`mobile-menu-backdrop ${isMenuOpen ? 'open' : ''}`}
        onClick={() => setIsMenuOpen(false)}
      />
      <div className={`mobile-menu ${isMenuOpen ? 'open' : ''}`}>
        <button className="mobile-menu-close" onClick={() => setIsMenuOpen(false)}>×</button>
        {links.map(({ to, label }) => (
          <Link key={to} to={to} onClick={() => setIsMenuOpen(false)}>&gt; {label}</Link>
        ))}
        <Link to="/showroom" onClick={() => setIsMenuOpen(false)}>&gt; ショールーム</Link>
      </div>
    </>
  )
}
