import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { Spinner } from "../Spinner/Spinner";

export const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  //esperamos a saber si hay sesion, sino te saca de una
  if (loading) return <Spinner label="Verificando sesión..." />;

  if (!user) return <Navigate to="/admin/login" replace />;

  return children;
};
