import { useState } from "react";
import { Link } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";
import { Nav } from "../Nav/Nav";
import { CartWidget } from "../CartWidget/CartWidget";
import "./Header.css";

export const Header = () => {
  //para abrir y cerrar el menu en celular
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" className="logo" onClick={closeMenu}>
          <span className="logo-name">
            NEON<span className="logo-glyph">DROP</span>
          </span>
          <span className="logo-tagline">Items, skins y merch para tu setup</span>
        </Link>

        <Nav open={menuOpen} onNavigate={closeMenu} />

        <div className="header-actions">
          <CartWidget onNavigate={closeMenu} />
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="main-nav"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
};
