import { Link } from "react-router-dom";
import { FiArrowDown } from "react-icons/fi";
import { useCategories } from "../../hooks/useCategories";
import { getCategoryLabel } from "../../utils/categoryLabels";
import "./Hero.css";

export const Hero = () => {
  //la primera categoria que haya en la base, no hardcodeamos ningun slug
  //si todavia no hay ninguna el segundo boton no se muestra y el hero igual anda
  const { categories } = useCategories();
  const primeraCategoria = categories[0];

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <span className="eyebrow">Drop de la semana</span>
        <h1 id="hero-title" className="hero-title">
          Items, skins y merch <em>para tu setup</em>
        </h1>
        <p className="hero-text">
          Todo lo que te falta para tu cuenta y tu escritorio en un solo lugar.
          Entrega digital al instante y envíos a todo el país.
        </p>
        <div className="hero-actions">
          <a href="#catalogo" className="btn btn-primary">
            Ver catálogo <FiArrowDown aria-hidden="true" />
          </a>
          {primeraCategoria && (
            <Link to={`/category/${primeraCategoria}`} className="btn btn-outline">
              {getCategoryLabel(primeraCategoria)}
            </Link>
          )}
        </div>
      </div>

      {/* el dibujito es todo css, no hay ninguna imagen */}
      <div className="hero-visual" aria-hidden="true">
        <div className="hero-frame">
          <span className="hero-frame-tag">&gt; neondrop.store_</span>
        </div>
      </div>
    </section>
  );
};
