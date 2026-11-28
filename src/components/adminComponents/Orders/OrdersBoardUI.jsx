import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { FiArrowLeft, FiXCircle } from "react-icons/fi";
import { Spinner } from "../../Spinner/Spinner";
import { formatPrice } from "../../../utils/formatPrice";
import { formatOrderDate } from "./formatOrderDate";
import "./Orders.css";

export const OrdersBoardUI = ({ orders, loading, error, cancellingId, onCancel }) => {
  return (
    <section>
      <Helmet>
        <title>Órdenes | NEONDROP</title>
      </Helmet>

      <Link to="/admin/dashboard" className="btn btn-ghost admin-back">
        <FiArrowLeft aria-hidden="true" /> Volver al panel
      </Link>

      <header className="admin-page-header">
        <div>
          <span className="eyebrow">Ventas</span>
          <h1>Órdenes de compra</h1>
          <p className="muted">Compras registradas en la tienda, las más recientes primero.</p>
        </div>
      </header>

      {error && (
        <p className="alert alert-error" role="alert">
          {error}
        </p>
      )}

      {loading ? (
        <Spinner label="Cargando órdenes..." />
      ) : orders.length === 0 ? (
        <div className="admin-empty">
          <h2>Todavía no hay órdenes</h2>
          <p className="muted">Las compras confirmadas aparecerán en esta lista.</p>
        </div>
      ) : (
        <ul className="order-list">
          {orders.map((order) => {
            const status = order.status || "recibida";
            const cancelled = status === "cancelada";

            return (
              <li key={order.id} className={cancelled ? "order-card is-cancelled" : "order-card"}>
                <header className="order-card-header">
                  <div>
                    <h2 className="order-id">Orden #{order.id}</h2>
                    <p className="muted">{formatOrderDate(order.createdAt)}</p>
                  </div>
                  <span className={`status status-${status}`}>{status}</span>
                </header>

                <ul className="order-items">
                  {(order.items || []).map((item, index) => (
                    <li key={`${item.productId}-${index}`}>
                      {item.image && <img src={item.image} alt="" />}
                      <span>{item.name}</span>
                      <span className="order-item-price">{formatPrice(item.price)}</span>
                    </li>
                  ))}
                </ul>

                <footer className="order-card-footer">
                  <p className="order-total">
                    Total <strong>{formatPrice(order.total)}</strong>
                  </p>
                  {!cancelled && (
                    <button
                      type="button"
                      className="btn btn-danger btn-sm"
                      onClick={() => onCancel(order.id)}
                      disabled={cancellingId === order.id}
                    >
                      <FiXCircle aria-hidden="true" />
                      {cancellingId === order.id ? "Cancelando..." : "Cancelar orden"}
                    </button>
                  )}
                </footer>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
};
