import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { OrdersBoardUI } from "./OrdersBoardUI";
import { cancelOrder, getOrders } from "../../../services/productsService";

export const OrdersBoardContainer = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cancellingId, setCancellingId] = useState(null);

  useEffect(() => {
    getOrders()
      .then((data) => setOrders(data))
      .catch(() => setError("No se pudieron cargar las órdenes"))
      .finally(() => setLoading(false));
  }, []);

  const handleCancel = async (id) => {
    const confirmed = window.confirm("¿Cancelar esta orden?");
    if (!confirmed) return;

    setCancellingId(id);
    try {
      await cancelOrder(id);
      setOrders((prev) =>
        prev.map((order) => (order.id === id ? { ...order, status: "cancelada" } : order)),
      );
      toast.info("Orden cancelada");
    } catch (err) {
      console.error("Error al cancelar la orden:", err);
      setError("No se pudo cancelar la orden");
    } finally {
      setCancellingId(null);
    }
  };

  return (
    <OrdersBoardUI
      orders={orders}
      loading={loading}
      error={error}
      cancellingId={cancellingId}
      onCancel={handleCancel}
    />
  );
};
