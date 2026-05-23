import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import CategoriesSection from "@/components/CategoriesSection";
import ProductsSection from "@/components/ProductsSection";
import AboutSection from "@/components/AboutSection";
import Footer from "@/components/Footer";
import Chatbot from "@/components/Chatbot";
import MouseGlow from "@/components/MouseGlow";

export default function Home() {
  return (
    <main>
      <MouseGlow />
      <Navbar />
      <HeroSection />
      <CategoriesSection />
      <ProductsSection />
      <AboutSection />
      <Footer />
      <Chatbot />
    </main>
  );
}
