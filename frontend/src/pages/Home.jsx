import HeroSection from "../components/home/HeroSection";
import FeaturedProducts from "../components/home/FeaturedProducts";
import Categories from "../components/home/Categories";
import Footer from "../components/layout/Footer";
import { Helmet } from "react-helmet-async";

const Home = () => {

  <Helmet>

  <title>
    Sharmili Bangles Shoppie Kolpewadi
  </title>

  <meta
    name="description"
    content="Sharmili bangles shopping website"
  />

</Helmet>

  return (
    <div>

      <HeroSection />

      <Categories />

      <FeaturedProducts />

      <Footer />

    </div>
  );
};

export default Home;