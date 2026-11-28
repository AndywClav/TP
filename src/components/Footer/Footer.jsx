import { Link } from "react-router-dom";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import { useCategories } from "../../hooks/useCategories";
import { getCategoryLabel } from "../../utils/categoryLabels";
import "./Footer.css";

const socialLinks = [
  { name: "WhatsApp", href: "https://wa.me/", icon: FaWhatsapp },
  { name: "Instagram", href: "https://www.instagram.com/", icon: FaInstagram },
];

export const Footer = () => {
  const year = new Date().getFullYear();
  //mismas categorias que el menu, salen de la base
  const { categories, loading, error } = useCategories();
  const showCategories = !loading && !error;

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <p className="footer-logo">
            NEON<span className="logo-glyph">DROP</span>
          </p>
          <p className="muted">
            Items, skins y merch para tu setup. Entrega digital y envíos a todo el país.
          </p>
        </div>

        <nav aria-label="Categorías del pie">
          <p className="footer-title">Tienda</p>
          <ul className="footer-list">
            {showCategories &&
              categories.map((category) => (
                <li key={category}>
                  <Link to={`/category/${category}`}>{getCategoryLabel(category)}</Link>
                </li>
              ))}
          </ul>
        </nav>

        <nav aria-label="Redes sociales">
          <p className="footer-title">Seguinos</p>
          <ul className="footer-social">
            {socialLinks.map(({ name, href, icon: Icon }) => (
              <li key={name}>
                <a href={href} target="_blank" rel="noopener noreferrer" aria-label={name}>
                  <Icon aria-hidden="true" />
                  <span>{name}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="footer-bottom">
        <p className="mono">© {year} NEONDROP</p>
        <Link to="/admin">Acceso administración</Link>
      </div>
    </footer>
  );
};
