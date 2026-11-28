/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { createOrder } from "../services/productsService";

//creamos el contexto
const CartContext = createContext(null);

//custom hook
export const useCart = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart debe usarse dentro de un CartProvider");
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [checkoutError, setCheckoutError] = useState("");

  const isInCart = (id) => cart.some((element) => element.id === id);

  const addItem = (item) => {
    if (isInCart(item.id)) {
      toast.warning("El producto ya está en el carrito");
      return;
    }
    setCart((prev) => [...prev, item]);
    toast.success("Producto agregado al carrito");
  };

  const removeItem = (id) => {
    setCart((prev) => prev.filter((element) => element.id !== id));
    toast.info("Producto eliminado del carrito");
  };

  //vacia el carrito
  const clearCart = () => {
    setCart([]);
  };

  //no usamos quantity, asi que cada producto cuenta una sola vez
  const getTotalItems = () => cart.length;

  //paso todo a centavos porque sino los decimales dan mal
  const getCartTotal = () => {
    const totalInCents = cart.reduce(
      (acc, element) => acc + Math.round(Number(element.price) * 100),
      0,
    );
    return totalInCents / 100;
  };

  //guardamos la orden en firestore y despues vaciamos el carrito
  const checkout = async () => {
    if (cart.length === 0 || checkoutLoading) return;

    setCheckoutLoading(true);
    setCheckoutError("");

    try {
      const orderId = await createOrder({ items: cart, total: getCartTotal() });
      clearCart();
      toast.success(`¡Gracias por tu compra! Número de orden: ${orderId}`, {
        autoClose: 8000,
      });
      navigate("/");
    } catch (error) {
      console.error("Error al finalizar la compra:", error);
      setCheckoutError("No se pudo registrar la compra. Intentá nuevamente.");
    } finally {
      setCheckoutLoading(false);
    }
  };

  const values = {
    cart,
    addItem,
    removeItem,
    clearCart,
    isInCart,
    getTotalItems,
    getCartTotal,
    checkout,
    checkoutLoading,
    checkoutError,
  };

  return <CartContext.Provider value={values}>{children}</CartContext.Provider>;
};
