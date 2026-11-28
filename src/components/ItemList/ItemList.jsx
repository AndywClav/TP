import { Link } from "react-router-dom";
import { Item } from "../Item/Item";
import "./ItemList.css";

export const ItemList = ({ products }) => {
  if (!products.length) {
    return <p className="empty-list">Todavía no hay productos en esta sección.</p>;
  }

  return (
    <ul className="products-grid">
      {products.map((product) => (
        <li key={product.id}>
          <Link to={`/product/${product.id}`} className="card-link">
            <Item {...product} />
          </Link>
        </li>
      ))}
    </ul>
  );
};
