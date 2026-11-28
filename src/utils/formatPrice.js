//para mostrar los precios en pesos, siempre con dos decimales
const priceFormatter = new Intl.NumberFormat("es-AR", {
  style: "currency",
  currency: "ARS",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export const formatPrice = (value) => priceFormatter.format(Number(value) || 0);
