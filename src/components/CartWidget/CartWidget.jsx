import { NavLink } from "react-router-dom";
import { FiShoppingBag } from "react-icons/fi";
import { useCart } from "../../context/CartContext";
import "./CartWidget.css";

export const CartWidget = ({ onNavigate }) => {
  const { getTotalItems } = useCart();
  const totalItems = getTotalItems();
  const label =
    totalItems === 1 ? "Carrito, 1 producto" : `Carrito, ${totalItems} productos`;

  return (
    <NavLink to="/cart" className="cart-widget" aria-label={label} onClick={onNavigate}>
      <FiShoppingBag aria-hidden="true" className="cart-widget-icon" />
      {totalItems > 0 && (
        <span className="cart-badge" aria-hidden="true">
          {totalItems}
        </span>
      )}
    </NavLink>
  );
};
