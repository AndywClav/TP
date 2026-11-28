import { Navigate, Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import { PublicLayout } from "./layouts/PublicLayout";
import { AdminLayout } from "./layouts/AdminLayout";
import { ItemListContainer } from "./components/ItemListContainer/ItemListContainer";
import { ItemDetailContainer } from "./components/ItemDetailContainer/ItemDetailContainer";
import { CartView } from "./components/Cart/CartView";
import { NotFound } from "./components/NotFound/NotFound";
import { Login } from "./components/Login/Login";
import { ProtectedRoute } from "./components/ProtectedRoute/ProtectedRoute";
import { Dashboard } from "./components/adminComponents/Dashboard/Dashboard";
import { ProductTableContainer } from "./components/adminComponents/Products/ProductTableContainer";
import { ProductFormContainer } from "./components/adminComponents/ProductForm/ProductFormContainer";
import { ProductSuccess } from "./components/adminComponents/ProductSuccess/ProductSuccess";
import { OrdersBoardContainer } from "./components/adminComponents/Orders/OrdersBoardContainer";

function App() {
  return (
    <>
      <Routes>
        {/* las rutas publicas, van con header y footer */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<ItemListContainer />} />
          <Route path="/category/:category" element={<ItemListContainer />} />
          <Route path="/product/:id" element={<ItemDetailContainer />} />
          <Route path="/cart" element={<CartView />} />
          <Route path="*" element={<NotFound />} />
        </Route>

        {/* el login va aparte, sino no podriamos entrar nunca */}
        <Route path="/admin/login" element={<Login />} />

        {/* el panel solo si ya estas logueado */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="products" element={<ProductTableContainer />} />
          <Route path="products/new" element={<ProductFormContainer />} />
          <Route path="products/edit/:id" element={<ProductFormContainer />} />
          <Route path="products/success/:id" element={<ProductSuccess />} />
          <Route path="orders" element={<OrdersBoardContainer />} />
        </Route>
      </Routes>

      <ToastContainer theme="dark" position="bottom-right" newestOnTop />
    </>
  );
}

export default App;
