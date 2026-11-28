//el nombre lindo de cada categoria
//ojo: esto NO decide que categorias existen, eso sale de la base
export const CATEGORY_LABELS = {
  "items-del-juego": "Items del juego",
  merchandising: "Merchandising",
};

export const CATEGORY_DESCRIPTIONS = {
  "items-del-juego":
    "Skins, sets y objetos para llevar tu cuenta al siguiente nivel.",
  merchandising:
    "Remeras, tazas, posters y accesorios para armar tu setup gamer.",
};

//si la categoria no esta en el mapa la armamos a mano
//sacamos los guiones y le ponemos mayuscula a la primera letra
const prettifySlug = (slug) => {
  const texto = slug.replace(/[-_]+/g, " ").trim();
  if (!texto) return "";
  return texto.charAt(0).toUpperCase() + texto.slice(1);
};

//nunca devuelve undefined, siempre algo que se pueda mostrar
export const getCategoryLabel = (category) => {
  if (!category) return "";
  return CATEGORY_LABELS[category] || prettifySlug(category) || category;
};

//solo algunas categorias tienen texto propio, el resto no muestra nada
export const getCategoryDescription = (category) => {
  if (!category) return "";
  return CATEGORY_DESCRIPTIONS[category] || "";
};
