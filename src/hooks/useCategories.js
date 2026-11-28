import { useEffect, useState } from "react";
import { getCategories } from "../services/productsService";

//la promesa la guardo aca afuera del hook asi el menu, el pie y el carrito
//comparten la misma consulta y no pedimos la coleccion tres veces por pagina
let categoriesPromise = null;

const loadCategories = () => {
  if (!categoriesPromise) {
    categoriesPromise = getCategories().catch((error) => {
      //si falla la soltamos, sino el error queda pegado para siempre
      categoriesPromise = null;
      throw error;
    });
  }
  return categoriesPromise;
};

//cuando el admin crea, edita o borra un producto puede aparecer o irse
//una categoria, asi que tiramos el cache y la proxima vez se piden de nuevo
export const refreshCategories = () => {
  categoriesPromise = null;
};

//traemos las categorias que hay en la base
//asi el menu y el form siempre muestran lo que hay de verdad
export const useCategories = () => {
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    //si el componente se desmonta antes no tocamos el estado
    let vivo = true;

    loadCategories()
      .then((data) => {
        if (vivo) setCategories(data);
      })
      .catch((err) => {
        if (vivo) setError(err.message);
      })
      .finally(() => {
        if (vivo) setLoading(false);
      });

    return () => {
      vivo = false;
    };
  }, []);

  return { categories, loading, error };
};
