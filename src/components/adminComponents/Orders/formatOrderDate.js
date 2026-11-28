//createdAt viene como Timestamp de firestore, no como Date
const dateFormatter = new Intl.DateTimeFormat("es-AR", {
  dateStyle: "medium",
  timeStyle: "short",
});

export const formatOrderDate = (createdAt) => {
  if (!createdAt?.toDate) return "Fecha no disponible";
  return dateFormatter.format(createdAt.toDate());
};
