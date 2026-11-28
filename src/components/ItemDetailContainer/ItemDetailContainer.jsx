import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ItemDetail } from "../ItemDetail/ItemDetail";
import { Spinner } from "../Spinner/Spinner";
import { getProductById } from "../../services/productsService";

//el key con el id reinicia el estado cuando cambiamos de producto
export const ItemDetailContainer = () => {
  const { id } = useParams();
  return <ProductDetail key={id} id={id} />;
};

const ProductDetail = ({ id }) => {
  const [itemDetail, setItemDetail] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProductById(id)
      .then((data) => setItemDetail(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Spinner label="Cargando producto..." />;

  if (error) {
    return (
      <p className="alert alert-error" role="alert">
        No pudimos cargar el producto: {error}
      </p>
    );
  }

  if (!itemDetail) {
    return (
      <section className="detail-missing">
        <Helmet>
          <title>Producto no encontrado | NEONDROP</title>
        </Helmet>
        <h1>Producto no encontrado</h1>
        <p className="muted">Puede que ya no esté disponible.</p>
        <Link to="/" className="btn btn-primary">
          Volver al catálogo
        </Link>
      </section>
    );
  }

  return (
    <>
      <Helmet>
        <title>{`${itemDetail.name} | NEONDROP`}</title>
      </Helmet>
      <ItemDetail item={itemDetail} />
    </>
  );
};
