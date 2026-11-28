import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { FiArrowLeft, FiEdit2, FiPlus, FiTrash2 } from "react-icons/fi";
import { Spinner } from "../../Spinner/Spinner";
import { formatPrice } from "../../../utils/formatPrice";
import { getCategoryLabel } from "../../../utils/categoryLabels";
import "./Products.css";

export const ProductTableUI = ({ products, loading, error, deletingId, onDelete }) => {
  return (
    <section>
      <Helmet>
        <title>Productos | NEONDROP</title>
      </Helmet>

      <Link to="/admin/dashboard" className="btn btn-ghost admin-back">
        <FiArrowLeft aria-hidden="true" /> Volver al panel
      </Link>

      <header className="admin-page-header">
        <div>
          <span className="eyebrow">Catálogo</span>
          <h1>Productos</h1>
          {!loading && <p className="muted">{products.length} productos cargados</p>}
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
        <Spinner label="Cargando productos..." />
      ) : products.length === 0 ? (
        <div className="admin-empty">
          <h2>No hay productos</h2>
          <p className="muted">Cargá el primero para que aparezca en la tienda.</p>
        </div>
      ) : (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th scope="col">Producto</th>
                <th scope="col">Categoría</th>
                <th scope="col">Precio</th>
                <th scope="col">
                  <span className="visually-hidden">Acciones</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {products.map((prod) => (
                <tr key={prod.id}>
                  <td>
                    <div className="admin-product">
                      {prod.image && <img src={prod.image} alt="" />}
                      <span>{prod.name}</span>
                    </div>
                  </td>
                  <td>
                    <span className="chip">{getCategoryLabel(prod.category)}</span>
                  </td>
                  <td className="admin-price">{formatPrice(prod.price)}</td>
                  <td>
                    <div className="admin-row-actions">
                      <Link
                        to={`/admin/products/edit/${prod.id}`}
                        className="btn btn-outline btn-sm"
                        aria-label={`Editar ${prod.name}`}
                      >
                        <FiEdit2 aria-hidden="true" /> Editar
                      </Link>
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        onClick={() => onDelete(prod)}
                        disabled={deletingId === prod.id}
                        aria-label={`Eliminar ${prod.name}`}
                      >
                        <FiTrash2 aria-hidden="true" />
                        {deletingId === prod.id ? "Eliminando..." : "Eliminar"}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};
