import MainRoutes from "../../routes/MainRoutes";
import Footer from "./footer/Footer";
import Header from "./header/Header";

const LayoutSite = () => {
  return (
    <div>
      <Header />
      <main>
        <MainRoutes/>
      </main>
      <Footer />
    </div>
  );
};

export default LayoutSite;
