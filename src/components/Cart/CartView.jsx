import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { useCart } from "../../context/CartContext";
import { useCategories } from "../../hooks/useCategories";
import { getCategoryLabel } from "../../utils/categoryLabels";
import { CartList } from "./CartList";
import { CartSummary } from "./CartSummary";
import "./Cart.css";

export const CartView = () => {
  const { cart } = useCart();
  //atajos a las categorias que hay en la base
  const { categories, loading, error } = useCategories();
  const showCategories = !loading && !error;

  return (
    <section className="cart-page">
      <Helmet>
        <title>Carrito | NEONDROP</title>
      </Helmet>

      <h1>Tu carrito</h1>

      {cart.length ? (
        <div className="cart-layout">
          <CartList />
          <CartSummary />
        </div>
      ) : (
        <div className="cart-empty">
          <p className="cart-empty-title" role="status">
            Tu carrito está vacío
          </p>
          <p className="muted">Explorá el catálogo y elegí tu próximo drop.</p>
          <div className="cart-empty-actions">
            <Link className="btn btn-primary" to="/">
              Ver catálogo
            </Link>
            {showCategories &&
              categories.map((category) => (
                <Link
                  key={category}
                  className="btn btn-outline"
                  to={`/category/${category}`}
                >
                  {getCategoryLabel(category)}
                </Link>
              ))}
          </div>
        </div>
      )}
    </section>
  );
};
