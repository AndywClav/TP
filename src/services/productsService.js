import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from "firebase/firestore";
import { db } from "../firebase/config";

//las dos colecciones que usamos de firestore
//las armamos una sola vez aca y las reusan todas las funciones
const productsRef = collection(db, "products");
const ordersRef = collection(db, "orders");

//el snapshot no nos da el objeto directo, hay que mapearlo y meterle el id
const formatProducts = (snapshot) => {
  return snapshot.docs.map((productDoc) => ({
    id: productDoc.id,
    ...productDoc.data(),
  }));
};

//productos

export const getProducts = async () => {
  try {
    const snapshot = await getDocs(productsRef);
    return formatProducts(snapshot);
  } catch (error) {
    console.error("Error al traer los productos:", error);
    throw error;
  }
};

export const getProductById = async (id) => {
  try {
    const snapshot = await getDoc(doc(productsRef, id));

    if (snapshot.exists()) {
      return { id: snapshot.id, ...snapshot.data() };
    }
    return null;
  } catch (error) {
    console.error("Error al traer el producto por ID:", error);
    throw error;
  }
};

//si viene categoria filtramos, si no traemos todo
export const getByCategory = async (category) => {
  try {
    const queryRef = category
      ? query(productsRef, where("category", "==", category))
      : productsRef;

    const snapshot = await getDocs(queryRef);
    return formatProducts(snapshot);
  } catch (error) {
    console.error("Error al filtrar los productos:", error);
    throw error;
  }
};

//traemos las categorias que hay en la base, sin repetir y ordenadas
export const getCategories = async () => {
  try {
    const snapshot = await getDocs(productsRef);
    const categories = formatProducts(snapshot)
      .map((product) => (product.category || "").trim())
      .filter(Boolean);

    //el Set nos saca las repetidas
    return [...new Set(categories)].sort((a, b) => a.localeCompare(b));
  } catch (error) {
    console.error("Error al traer las categorías:", error);
    throw error;
  }
};

export const createProduct = async (productData) => {
  try {
    const docRef = await addDoc(productsRef, productData);
    return docRef.id;
  } catch (error) {
    console.error("Error al crear el producto:", error);
    throw error;
  }
};

export const updateProduct = async (id, productData) => {
  try {
    await updateDoc(doc(productsRef, id), productData);
  } catch (error) {
    console.error("Error al actualizar el producto:", error);
    throw error;
  }
};

export const deleteProduct = async (id) => {
  try {
    await deleteDoc(doc(productsRef, id));
  } catch (error) {
    console.error("Error al eliminar el producto:", error);
    throw error;
  }
};

//ordenes

//guardamos la compra y devolvemos el id que le pone firestore
export const createOrder = async ({ items, total }) => {
  try {
    const orderRef = await addDoc(ordersRef, {
      items: items.map(({ id, name, price, image }) => ({
        productId: id,
        name,
        price: Number(price),
        image,
      })),
      total: Number(total),
      status: "recibida",
      createdAt: serverTimestamp(),
    });
    return orderRef.id;
  } catch (error) {
    console.error("Error al guardar la orden de compra:", error);
    throw error;
  }
};

//con orderBy nos vienen las ultimas primero
export const getOrders = async () => {
  try {
    const ordersQuery = query(ordersRef, orderBy("createdAt", "desc"));
    const snapshot = await getDocs(ordersQuery);
    return snapshot.docs.map((orderDoc) => ({
      id: orderDoc.id,
      ...orderDoc.data(),
    }));
  } catch (error) {
    console.error("Error al traer las órdenes de compra:", error);
    throw error;
  }
};

export const cancelOrder = async (id) => {
  try {
    await updateDoc(doc(ordersRef, id), { status: "cancelada" });
  } catch (error) {
    console.error("Error al cancelar la orden de compra:", error);
    throw error;
  }
};
