import { Link, NavLink, Outlet } from "react-router-dom";
import {
  FiBox,
  FiClipboard,
  FiGrid,
  FiLogOut,
  FiPlusCircle,
  FiShoppingBag,
} from "react-icons/fi";
import { useAuth } from "../context/AuthContext";
import "./AdminLayout.css";

const links = [
  { to: "/admin/dashboard", label: "Dashboard", icon: FiGrid },
  { to: "/admin/products", label: "Productos", icon: FiBox, end: true },
  { to: "/admin/products/new", label: "Nuevo producto", icon: FiPlusCircle },
  { to: "/admin/orders", label: "Órdenes", icon: FiClipboard },
];

export const AdminLayout = () => {
  const { user, logout } = useAuth();

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <Link to="/admin/dashboard" className="admin-brand">
          <span className="admin-brand-name">NEONDROP</span>
          <span className="admin-brand-tag">Panel</span>
        </Link>

        <nav className="admin-nav" aria-label="Panel de administración">
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                isActive ? "admin-nav-link is-active" : "admin-nav-link"
              }
            >
              <Icon aria-hidden="true" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="admin-sidebar-footer">
          {user?.email && <p className="admin-user">{user.email}</p>}
          <Link to="/" className="admin-nav-link">
            <FiShoppingBag aria-hidden="true" />
            <span>Ver tienda</span>
          </Link>
          <button type="button" className="admin-nav-link admin-logout" onClick={logout}>
            <FiLogOut aria-hidden="true" />
            <span>Cerrar sesión</span>
          </button>
        </div>
      </aside>

      <main className="admin-main">
        <Outlet />
      </main>
    </div>
  );
};
