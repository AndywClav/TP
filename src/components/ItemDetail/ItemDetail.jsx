import { useNavigate } from "react-router-dom";
import { FiArrowLeft, FiCheck, FiShoppingBag } from "react-icons/fi";
import { useCart } from "../../context/CartContext";
import { getCategoryLabel } from "../../utils/categoryLabels";
import { formatPrice } from "../../utils/formatPrice";
import "./ItemDetail.css";

export const ItemDetail = ({ item }) => {
  const { addItem, isInCart } = useCart();
  const navigate = useNavigate();
  const inCart = isInCart(item.id);
  const categoryLabel = getCategoryLabel(item.category);

  //si entraste de una por la url no hay historial, asi que volvemos al inicio
  const goBack = () => {
    if (window.history.state?.idx > 0) navigate(-1);
    else navigate("/");
  };

  return (
    <article className="detail">
      <button type="button" className="btn btn-ghost detail-back" onClick={goBack}>
        <FiArrowLeft aria-hidden="true" /> Volver
      </button>

      <div className="detail-layout">
        <div className="detail-media">
          <img src={item.image} alt={item.name} />
        </div>

        <div className="detail-info">
          {categoryLabel && <span className="chip">{categoryLabel}</span>}
          <h1 className="detail-title">{item.name}</h1>
          <p className="detail-price mono">{formatPrice(item.price)}</p>
          <p className="detail-description">{item.description}</p>

          <button
            type="button"
            className="btn btn-primary detail-cta"
            onClick={() => (inCart ? navigate("/cart") : addItem(item))}
          >
            {inCart ? (
              <>
                <FiCheck aria-hidden="true" /> En tu carrito — ver carrito
              </>
            ) : (
              <>
                <FiShoppingBag aria-hidden="true" /> Agregar al carrito
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
};
