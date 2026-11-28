import { useCart } from "../../context/CartContext";
import { CartItem } from "./CartItem";

export const CartList = () => {
  const { cart } = useCart();

  return (
    <ul className="cart-list" aria-label="Productos en el carrito">
      {cart.map((element) => (
        <CartItem item={element} key={element.id} />
      ))}
    </ul>
  );
};
