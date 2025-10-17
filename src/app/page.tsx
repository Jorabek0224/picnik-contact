import Hero from "./components/Hero";
import ProductsSection from "./components/ProductsSection";
import FaqSection from "./components/FaqSection";
import Testimonials from "./components/Testimonials";

export default function Home() {
  return (
    <div>
      <Hero />
      <ProductsSection />
      <FaqSection />
      <Testimonials />
    </div>
  );
}

