import { useCart } from "../../context/CartContext";
import { formatPrice } from "../../utils/formatPrice";

export const CartSummary = () => {
  const {
    getCartTotal,
    getTotalItems,
    checkout,
    clearCart,
    checkoutLoading,
    checkoutError,
  } = useCart();

  const totalItems = getTotalItems();

  return (
    <aside className="cart-summary" aria-labelledby="cart-summary-title">
      <h2 id="cart-summary-title" className="cart-summary-title">
        Resumen
      </h2>
      <dl className="cart-summary-rows">
        <div>
          <dt>Productos</dt>
          <dd className="mono">{totalItems}</dd>
        </div>
        <div>
          <dt>Envío</dt>
          <dd>A coordinar</dd>
        </div>
        <div className="cart-summary-total">
          <dt>Total</dt>
          <dd className="mono">{formatPrice(getCartTotal())}</dd>
        </div>
      </dl>

      {checkoutError && (
        <p className="alert alert-error" role="alert">
          {checkoutError}
        </p>
      )}

      <button
        type="button"
        className="btn btn-primary btn-block"
        onClick={checkout}
        disabled={checkoutLoading}
        aria-busy={checkoutLoading}
      >
        {checkoutLoading ? "Registrando compra..." : "Finalizar compra"}
      </button>
      <button
        type="button"
        className="btn btn-ghost btn-block"
        onClick={clearCart}
        disabled={checkoutLoading}
      >
        Vaciar carrito
      </button>
    </aside>
  );
};
