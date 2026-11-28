import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { FiCheckCircle } from "react-icons/fi";
import "./ProductSuccess.css";

export const ProductSuccess = () => {
  const { id } = useParams();

  return (
    <section className="product-success admin-panel">
      <Helmet>
        <title>Producto creado | NEONDROP</title>
      </Helmet>
      <FiCheckCircle className="success-icon" aria-hidden="true" />
      <h1>Producto cargado con éxito</h1>
      <p className="muted">
        ID de producto: <code>{id}</code>
      </p>
      <div className="success-actions">
        <Link className="btn btn-primary" to="/admin/products/new">
          Cargar otro producto
        </Link>
        <Link className="btn btn-outline" to="/admin/products">
          Ver productos
        </Link>
        <Link className="btn btn-ghost" to={`/product/${id}`}>
          Ver en la tienda
        </Link>
      </div>
    </section>
  );
};
