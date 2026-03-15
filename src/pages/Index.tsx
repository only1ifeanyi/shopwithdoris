import HeroSection from "@/components/home/HeroSection";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import Categories from "@/components/home/Categories";
import PromoSection from "@/components/home/PromoSection";
import Testimonials from "@/components/home/Testimonials";
import Newsletter from "@/components/home/Newsletter";

const Index = () => {
  return (
    <div>
      <HeroSection />
      <FeaturedProducts />
      <Categories />
      <PromoSection />
      <Testimonials />
      <Newsletter />
    </div>
  );
};

export default Index;
