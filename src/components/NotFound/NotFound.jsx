import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import "./NotFound.css";

export const NotFound = () => {
  return (
    <section className="not-found">
      <Helmet>
        <title>Página no encontrada | NEONDROP</title>
      </Helmet>

      {/* la pantallita de terminal con el error */}
      <div className="not-found-screen">
        <p className="not-found-code" aria-hidden="true">
          404
        </p>
        <p className="not-found-line">
          <span aria-hidden="true">&gt; </span>
          ERROR: ruta no encontrada
        </p>
        <h1 className="not-found-title">Esta página se desconectó</h1>
        <p className="muted">
          La dirección que buscás no existe o cambió de lugar.
        </p>
        <Link className="btn btn-primary" to="/">
          Volver al inicio
        </Link>
      </div>
    </section>
  );
};
