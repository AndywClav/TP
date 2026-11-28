import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { FiArrowLeft } from "react-icons/fi";
import { useAuth } from "../../context/AuthContext";
import "./Login.css";

export const Login = () => {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loginError, setLoginError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoginError("");
    setSubmitting(true);

    try {
      await login(formData.email, formData.password);
      navigate("/admin", { replace: true });
    } catch (error) {
      console.error(error);
      setLoginError("No se pudo iniciar sesión. Revisá el correo y la contraseña.");
    } finally {
      setSubmitting(false);
    }
  };

  //si ya esta logueado lo mandamos al panel
  if (user && !submitting) return <Navigate to="/admin" replace />;

  return (
    <main className="login-page">
      <Helmet>
        <title>Ingresar | NEONDROP</title>
      </Helmet>

      <form onSubmit={handleSubmit} className="login-card">
        <Link to="/" className="btn btn-ghost login-back">
          <FiArrowLeft aria-hidden="true" /> Volver a la tienda
        </Link>

        <p className="login-brand">
          NEON<span className="logo-glyph">DROP</span>
        </p>
        <h1 className="login-title">Panel de administración</h1>
        <p className="muted">Ingresá con tu cuenta para gestionar la tienda.</p>

        {loginError && (
          <p className="alert alert-error" role="alert">
            {loginError}
          </p>
        )}

        <div className="field">
          <label htmlFor="login-email">Email</label>
          <input
            className="input"
            id="login-email"
            type="email"
            name="email"
            placeholder="admin@neondrop.com"
            value={formData.email}
            onChange={handleChange}
            autoComplete="username"
            required
          />
        </div>

        <div className="field">
          <label htmlFor="login-password">Contraseña</label>
          <input
            className="input"
            id="login-password"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            autoComplete="current-password"
            required
          />
        </div>

        <button className="btn btn-dark btn-block" type="submit" disabled={submitting}>
          {submitting ? "Ingresando..." : "Ingresar"}
        </button>
      </form>
    </main>
  );
};
