import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { ProductFormUI } from "./ProductFormUI";
import { validateProduct } from "../../../utils/validateProduct";
import { uploadImage } from "../../../services/uploadImage";
import { refreshCategories, useCategories } from "../../../hooks/useCategories";
import {
  createProduct,
  getProductById,
  updateProduct,
} from "../../../services/productsService";

const emptyProduct = { name: "", price: "", category: "", description: "", image: "" };

//valor aparte del select para cuando quiere escribir una categoria nueva
const OTHER_CATEGORY = "__otra__";

//la guardamos siempre como slug: minuscula y con guiones
const toSlug = (value) => value.trim().toLowerCase().replace(/\s+/g, "-");

//el mismo form sirve para crear y para editar
//si viene id es edicion, y el key reinicia el estado al cambiar
export const ProductFormContainer = () => {
  const { id } = useParams();
  return <ProductForm key={id ?? "new"} id={id} />;
};

const ProductForm = ({ id }) => {
  const navigate = useNavigate();
  const editMode = Boolean(id);
  const [loading, setLoading] = useState(false);
  const [loadingProduct, setLoadingProduct] = useState(editMode);
  const [errors, setErrors] = useState({});
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [product, setProduct] = useState(emptyProduct);
  const [customCategory, setCustomCategory] = useState(false);

  //las categorias que ya existen en la base
  const { categories } = useCategories();

  //sumamos la del producto que estamos editando por si no esta en la lista
  const currentCategory = customCategory ? "" : product.category;
  const categoryOptions = [
    ...new Set([...categories, currentCategory].filter(Boolean)),
  ];

  //si estamos editando traemos los datos que ya tiene
  useEffect(() => {
    if (!id) return;

    getProductById(id)
      .then((data) => {
        if (!data) {
          setErrors({ general: "El producto no existe." });
          return;
        }
        setProduct({
          name: data.name || "",
          price: data.price ?? "",
          category: data.category || "",
          description: data.description || "",
          image: data.image || "",
        });
      })
      .catch((error) => setErrors({ general: error.message }))
      .finally(() => setLoadingProduct(false));
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct((prev) => ({ ...prev, [name]: value }));
  };

  //si eligio "otra" limpiamos el campo asi escribe el nombre nuevo
  const handleCategoryChange = (e) => {
    const { value } = e.target;

    if (value === OTHER_CATEGORY) {
      setCustomCategory(true);
      setProduct((prev) => ({ ...prev, category: "" }));
      return;
    }

    setCustomCategory(false);
    setProduct((prev) => ({ ...prev, category: value }));
  };

  //para ver la imagen antes de subirla
  const handleFileChange = (e) => {
    const selected = e.target.files[0] || null;
    if (preview) URL.revokeObjectURL(preview);
    setFile(selected);
    setPreview(selected ? URL.createObjectURL(selected) : "");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});

    const newErrors = validateProduct({ ...product, file });
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    try {
      //solo subimos si eligieron una imagen nueva
      const imageUrl = file ? await uploadImage(file) : product.image;
      const productData = {
        name: product.name.trim(),
        description: product.description.trim(),
        category: toSlug(product.category),
        price: Number(product.price),
        image: imageUrl,
      };

      if (editMode) {
        await updateProduct(id, productData);
        //el producto puede traer una categoria nueva, soltamos el cache
        refreshCategories();
        toast.success("Producto actualizado");
        navigate("/admin/products", { replace: true });
      } else {
        const newId = await createProduct(productData);
        refreshCategories();
        navigate(`/admin/products/success/${newId}`, { replace: true });
      }
    } catch (error) {
      console.error("Error al guardar el producto:", error);
      setErrors({ general: error.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <ProductFormUI
      product={product}
      imagePreview={preview || product.image}
      errors={errors}
      loading={loading}
      loadingProduct={loadingProduct}
      editMode={editMode}
      categories={categoryOptions}
      customCategory={customCategory}
      otherValue={OTHER_CATEGORY}
      onCategoryChange={handleCategoryChange}
      onChange={handleChange}
      onFileChange={handleFileChange}
      onSubmit={handleSubmit}
    />
  );
};
