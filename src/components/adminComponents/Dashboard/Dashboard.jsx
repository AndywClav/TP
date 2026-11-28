import { useEffect, useState } from "react";
import { DashboardUI } from "./DashboardUI";
import { useAuth } from "../../../context/AuthContext";
import { getOrders, getProducts } from "../../../services/productsService";

//aca saco los numeros que van en el panel
//de nuevo los centavos, sino el total queda con muchos decimales
const buildStats = (products, orders) => {
  const activeOrders = orders.filter((order) => order.status !== "cancelada");
  const revenueInCents = activeOrders.reduce(
    (acc, order) => acc + Math.round(Number(order.total || 0) * 100),
    0,
  );

  return {
    products: products.length,
    orders: orders.length,
    revenue: revenueInCents / 100,
  };
};

export const Dashboard = () => {
  const { user } = useAuth();
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    //allSettled: si una falla igual mostramos la otra
    Promise.allSettled([getProducts(), getOrders()])
      .then(([productsResult, ordersResult]) => {
        if (productsResult.status === "fulfilled") setProducts(productsResult.value);
        if (ordersResult.status === "fulfilled") setOrders(ordersResult.value);

        if (productsResult.status === "rejected" || ordersResult.status === "rejected") {
          setError("Algunos datos no se pudieron cargar. Revisá la conexión o las reglas de Firestore.");
        }
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <DashboardUI
      userEmail={user?.email}
      stats={buildStats(products, orders)}
      recentOrders={orders.slice(0, 4)}
      loading={loading}
      error={error}
    />
  );
};
