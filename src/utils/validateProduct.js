export const validateProduct = (product) => {
  const errors = {};

  //los obligatorios
  if (!product.name.trim()) {
    errors.name = "El nombre es obligatorio";
  }

  if (!product.price || Number(product.price) <= 0) {
    errors.price = "El precio debe ser mayor que 0";
  }

  if (!product.description.trim()) {
    errors.description = "La descripción es obligatoria";
  }

  //ya no hay lista fija de categorias, puede escribir una nueva
  if (!product.category.trim()) {
    errors.category = "La categoría es obligatoria";
  }

  //o sube una imagen nueva o ya tenia una guardada
  if (!product.file && !product.image) {
    errors.file = "Debes seleccionar una imagen";
  }

  return errors;
};
