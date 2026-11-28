import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { FiArrowLeft, FiImage } from "react-icons/fi";
import { Spinner } from "../../Spinner/Spinner";
import { getCategoryLabel } from "../../../utils/categoryLabels";
import "./ProductForm.css";

export const ProductFormUI = ({
  product,
  errors,
  loading,
  loadingProduct = false,
  editMode = false,
  imagePreview = "",
  categories = [],
  customCategory = false,
  otherValue = "",
  onCategoryChange,
  onChange,
  onFileChange,
  onSubmit,
}) => {
  const title = editMode ? "Editar producto" : "Nuevo producto";

  return (
    <section>
      <Helmet>
        <title>{`${title} | NEONDROP`}</title>
      </Helmet>

      <Link to={editMode ? "/admin/products" : "/admin/dashboard"} className="btn btn-ghost admin-back">
        <FiArrowLeft aria-hidden="true" /> {editMode ? "Volver a productos" : "Volver al panel"}
      </Link>

      <header className="admin-page-header">
        <div>
          <span className="eyebrow">Catálogo</span>
          <h1>{title}</h1>
        </div>
      </header>

      {loadingProduct ? (
        <Spinner label="Cargando producto..." />
      ) : (
        <form className="product-form admin-panel" onSubmit={onSubmit} noValidate>
          <div className="product-form-fields">
            <div className="field">
              <label htmlFor="product-name">Nombre</label>
              <input
                className="input"
                id="product-name"
                type="text"
                name="name"
                value={product.name}
                onChange={onChange}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "error-name" : undefined}
              />
              {errors.name && <p className="field-error" id="error-name">{errors.name}</p>}
            </div>

            <div className="product-form-row">
              <div className="field">
                <label htmlFor="product-price">Precio (ARS)</label>
                <input
                  className="input"
                  id="product-price"
                  type="number"
                  name="price"
                  value={product.price}
                  onChange={onChange}
                  min="0"
                  step="0.01"
                  inputMode="decimal"
                  aria-invalid={Boolean(errors.price)}
                  aria-describedby={errors.price ? "error-price" : undefined}
                />
                {errors.price && <p className="field-error" id="error-price">{errors.price}</p>}
              </div>

              <div className="field">
                <label htmlFor="product-category">Categoría</label>
                <select
                  className="input"
                  id="product-category"
                  name="category"
                  value={customCategory ? otherValue : product.category}
                  onChange={onCategoryChange}
                  aria-invalid={Boolean(errors.category)}
                  aria-describedby={errors.category ? "error-category" : undefined}
                >
                  <option value="">Elegí una categoría</option>
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {getCategoryLabel(category)}
                    </option>
                  ))}
                  <option value={otherValue}>Otra (escribir)</option>
                </select>
                {/* el input aparece solo si eligio escribir una categoria nueva */}
                {customCategory && (
                  <input
                    className="input"
                    type="text"
                    name="category"
                    value={product.category}
                    onChange={onChange}
                    placeholder="Nombre de la categoría nueva"
                    aria-label="Categoría nueva"
                    aria-invalid={Boolean(errors.category)}
                    aria-describedby={errors.category ? "error-category" : undefined}
                  />
                )}
                {errors.category && (
                  <p className="field-error" id="error-category">{errors.category}</p>
                )}
              </div>
            </div>

            <div className="field">
              <label htmlFor="product-description">Descripción</label>
              <textarea
                className="input"
                id="product-description"
                name="description"
                value={product.description}
                onChange={onChange}
                aria-invalid={Boolean(errors.description)}
                aria-describedby={errors.description ? "error-description" : undefined}
              />
              {errors.description && (
                <p className="field-error" id="error-description">{errors.description}</p>
              )}
            </div>
          </div>

          <div className="product-form-media">
            <span className="product-form-label" id="image-label">Imagen</span>
            <div className="product-form-preview" aria-hidden={!imagePreview}>
              {imagePreview ? (
                <img src={imagePreview} alt="Vista previa del producto" />
              ) : (
                <FiImage aria-hidden="true" />
              )}
            </div>
            <label className="btn btn-outline btn-sm product-form-file">
              {imagePreview ? "Cambiar imagen" : "Elegir imagen"}
              <input
                type="file"
                accept="image/*"
                onChange={onFileChange}
                aria-labelledby="image-label"
                className="visually-hidden"
              />
            </label>
            {errors.file && <p className="field-error">{errors.file}</p>}
          </div>

          <div className="product-form-actions">
            {errors.general && (
              <p className="alert alert-error" role="alert">
                {errors.general}
              </p>
            )}
            <button className="btn btn-primary" type="submit" disabled={loading}>
              {loading ? "Guardando..." : editMode ? "Guardar cambios" : "Crear producto"}
            </button>
            <Link className="btn btn-ghost" to={editMode ? "/admin/products" : "/admin/dashboard"}>
              Cancelar
            </Link>
          </div>
        </form>
      )}
    </section>
  );
};
