import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { FiArrowRight, FiPlus } from "react-icons/fi";
import { Spinner } from "../../Spinner/Spinner";
import { formatPrice } from "../../../utils/formatPrice";
import { formatOrderDate } from "../Orders/formatOrderDate";
import "./Dashboard.css";

export const DashboardUI = ({ userEmail, stats, recentOrders, loading, error }) => {
  //solo los tres numeros que importan, el resto esta en su propia pantalla
  const cards = [
    { label: "Productos", value: stats.products },
    { label: "Órdenes", value: stats.orders },
    { label: "Recaudado", value: formatPrice(stats.revenue) },
  ];

  return (
    <section>
      <Helmet>
        <title>Dashboard | NEONDROP</title>
      </Helmet>

      <header className="admin-page-header">
        <div>
          <span className="eyebrow">Panel</span>
          <h1>Hola{userEmail ? `, ${userEmail.split("@")[0]}` : ""}</h1>
          <p className="muted">Este es el resumen de la tienda.</p>
        </div>
        <Link to="/admin/products/new" className="btn btn-primary">
          <FiPlus aria-hidden="true" /> Nuevo producto
        </Link>
      </header>

      {error && (
        <p className="alert alert-error" role="alert">
          {error}
        </p>
      )}

      {loading ? (
        <Spinner label="Cargando métricas..." />
      ) : (
        <>
          <ul className="stat-grid">
            {cards.map(({ label, value }) => (
              <li key={label} className="stat-card">
                <span className="stat-label">{label}</span>
                <strong className="stat-value mono">{value}</strong>
              </li>
            ))}
          </ul>

          <section className="admin-panel">
            <div className="panel-heading">
              <h2>Últimas órdenes</h2>
              <Link to="/admin/orders" className="panel-link">
                Ver todas <FiArrowRight aria-hidden="true" />
              </Link>
            </div>
            {recentOrders.length === 0 ? (
              <p className="muted">Todavía no hay órdenes registradas.</p>
            ) : (
              <ul className="recent-orders">
                {recentOrders.map((order) => (
                  <li key={order.id}>
                    <div>
                      <span className="recent-order-id mono">
                        #{order.id.slice(0, 8)}
                      </span>
                      <span className="muted recent-order-date">
                        {formatOrderDate(order.createdAt)}
                      </span>
                    </div>
                    <span className={`status status-${order.status || "recibida"}`}>
                      {order.status || "recibida"}
                    </span>
                    <strong className="mono">{formatPrice(order.total)}</strong>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </>
      )}
    </section>
  );
};
