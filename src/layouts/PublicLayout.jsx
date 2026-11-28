import { Outlet } from "react-router-dom";
import { Header } from "../components/Header/Header";
import { Footer } from "../components/Footer/Footer";

export const PublicLayout = () => {
  //el Outlet es el lugar donde se dibuja cada ruta hija
  return (
    <>
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>
      <Header />
      <main id="contenido" className="site-main">
        <Outlet />
      </main>
      <Footer />
    </>
  );
};
