import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import heroBanner from "@/assets/hero-banner.jpg";

export default function HeroSection() {
  return (
    <section className="relative min-h-[70vh] lg:min-h-[85vh] flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroBanner}
          alt="ShopWithDoris beauty products collection"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/70 via-foreground/40 to-transparent" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-xl"
        >
          <span className="inline-block text-primary-foreground/80 text-sm font-medium tracking-widest uppercase mb-4">
            Premium Beauty & Skincare
          </span>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-primary-foreground">
            Glow With <br />
            <span className="text-primary">ShopWithDoris</span>
          </h1>
          <p className="text-lg text-primary-foreground/80 mb-8 leading-relaxed max-w-md">
            Discover curated beauty essentials that celebrate your unique glow. Premium products delivered to your doorstep across Nigeria.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-accent text-base px-8">
              <Link to="/products">Shop Now</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 text-base px-8">
              <Link to="/products?category=skincare">Explore Skincare</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
