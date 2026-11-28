import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { ProductTableUI } from "./ProductTableUI";
import { deleteProduct, getProducts } from "../../../services/productsService";
import { refreshCategories } from "../../../hooks/useCategories";

export const ProductTableContainer = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    getProducts()
      .then((data) => setProducts(data))
      .catch(() => setError("No se pudieron cargar los productos"))
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (product) => {
    const confirmed = window.confirm(`¿Querés eliminar el producto "${product.name}"?`);
    if (!confirmed) return;

    setDeletingId(product.id);
    try {
      await deleteProduct(product.id);
      //si era el ultimo de su categoria esa categoria ya no existe mas
      refreshCategories();
      setProducts((prev) => prev.filter((p) => p.id !== product.id));
      toast.success("Producto eliminado");
    } catch (err) {
      setError(err.message);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <ProductTableUI
      products={products}
      loading={loading}
      error={error}
      deletingId={deletingId}
      onDelete={handleDelete}
    />
  );
};
