import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ItemList } from "../ItemList/ItemList";
import { Hero } from "../Hero/Hero";
import { Spinner } from "../Spinner/Spinner";
import { getByCategory } from "../../services/productsService";
import {
  getCategoryDescription,
  getCategoryLabel,
} from "../../utils/categoryLabels";
import "./ItemListContainer.css";

//mismo truco del key pero con la categoria
export const ItemListContainer = () => {
  const { category } = useParams();
  return <CategoryProducts key={category ?? "all"} category={category} />;
};

const CategoryProducts = ({ category }) => {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getByCategory(category)
      .then((data) => setProducts(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [category]);

  const categoryLabel = getCategoryLabel(category);
  const categoryDescription = getCategoryDescription(category);
  const title = category
    ? `${categoryLabel} | NEONDROP`
    : "NEONDROP — Items, skins y merch para tu setup";
  //si trajo bien pero no vino nada mostramos un cartel en vez de la grilla vacia
  const isEmpty = !loading && !error && products.length === 0;

  return (
    <>
      <Helmet>
        <title>{title}</title>
      </Helmet>

      {category ? (
        <header className="catalog-header">
          <span className="eyebrow">Categoría</span>
          <h1>{categoryLabel}</h1>
          {categoryDescription && <p className="muted">{categoryDescription}</p>}
        </header>
      ) : (
        <>
          <Hero />
          <header className="catalog-header catalog-header-row" id="catalogo">
            <h2>Todos los productos</h2>
            {!loading && !error && (
              <span className="muted mono">{products.length} items</span>
            )}
          </header>
        </>
      )}

      {loading ? (
        <Spinner label="Cargando productos..." />
      ) : error ? (
        <p className="alert alert-error" role="alert">
          No pudimos cargar los productos: {error}
        </p>
      ) : isEmpty ? (
        <p className="empty-list" role="status">
          {category
            ? "Todavía no hay productos en esta categoría. Probá con otra o volvé al inicio."
            : "El catálogo está vacío por ahora. Volvé a visitarnos en el próximo drop."}
        </p>
      ) : (
        <ItemList products={products} />
      )}
    </>
  );
};
