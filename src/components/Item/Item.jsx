import { getCategoryLabel } from "../../utils/categoryLabels";
import { formatPrice } from "../../utils/formatPrice";
import "./Item.css";

//la tarjetita del producto
export const Item = ({ name, price, description, image, category }) => {
  const categoryLabel = getCategoryLabel(category);

  return (
    <article className="card">
      <div className="card-media">
        <img src={image} alt={name} loading="lazy" />
        {categoryLabel && <span className="chip card-chip">{categoryLabel}</span>}
      </div>
      <div className="card-body">
        <h3 className="card-title">{name}</h3>
        <p className="card-description">{description}</p>
        <p className="card-price mono">{formatPrice(price)}</p>
      </div>
    </article>
  );
};
