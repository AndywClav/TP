import { Link } from "react-router-dom";
import { FiTrash2 } from "react-icons/fi";
import { useCart } from "../../context/CartContext";
import { getCategoryLabel } from "../../utils/categoryLabels";
import { formatPrice } from "../../utils/formatPrice";

//cada fila del carrito
export const CartItem = ({ item }) => {
  const { removeItem, checkoutLoading } = useCart();

  return (
    <li className="cart-item">
      <Link to={`/product/${item.id}`} className="cart-item-media">
        <img src={item.image} alt={item.name} />
      </Link>
      <div className="cart-item-info">
        <Link to={`/product/${item.id}`} className="cart-item-name">
          {item.name}
        </Link>
        <span className="muted cart-item-category">{getCategoryLabel(item.category)}</span>
      </div>
      <p className="cart-item-price mono">{formatPrice(item.price)}</p>
      <button
        type="button"
        className="btn btn-ghost cart-item-remove"
        onClick={() => removeItem(item.id)}
        disabled={checkoutLoading}
        aria-label={`Eliminar ${item.name} del carrito`}
      >
        <FiTrash2 aria-hidden="true" />
      </button>
    </li>
  );
};
