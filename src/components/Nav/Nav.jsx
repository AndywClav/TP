import { NavLink } from "react-router-dom";
import { useCategories } from "../../hooks/useCategories";
import { getCategoryLabel } from "../../utils/categoryLabels";
import "./Nav.css";

const linkClass = ({ isActive }) => (isActive ? "nav-link is-active" : "nav-link");

export const Nav = ({ open = false, onNavigate }) => {
  //las categorias salen de la base
  //mientras carga o si falla dejamos solo Inicio, el header igual anda
  const { categories, loading, error } = useCategories();
  const showCategories = !loading && !error;

  return (
    <nav id="main-nav" className={open ? "main-nav is-open" : "main-nav"} aria-label="Categorías">
      <ul className="nav-list">
        <li>
          <NavLink to="/" end className={linkClass} onClick={onNavigate}>
            Inicio
          </NavLink>
        </li>
        {showCategories &&
          categories.map((category) => (
            <li key={category}>
              <NavLink
                to={`/category/${category}`}
                className={linkClass}
                onClick={onNavigate}
              >
                {getCategoryLabel(category)}
              </NavLink>
            </li>
          ))}
      </ul>
    </nav>
  );
};
