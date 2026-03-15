import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import promoSkincare from "@/assets/promo-skincare.jpg";
import promoMakeup from "@/assets/promo-makeup.jpg";

export default function PromoSection() {
  return (
    <section className="py-16 lg:py-24">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="relative rounded-lg overflow-hidden min-h-[300px] group">
            <img src={promoSkincare} alt="Skincare collection" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-foreground/40" />
            <div className="relative z-10 p-8 flex flex-col justify-end h-full">
              <span className="text-primary-foreground/70 text-sm uppercase tracking-widest">Collection</span>
              <h3 className="font-display text-2xl lg:text-3xl font-bold text-primary-foreground mt-1 mb-3">
                Glow Skincare
              </h3>
              <Button asChild size="sm" className="w-fit bg-primary text-primary-foreground hover:bg-accent">
                <Link to="/products?category=skincare">Shop Skincare</Link>
              </Button>
            </div>
          </div>

          <div className="relative rounded-lg overflow-hidden min-h-[300px] group">
            <img src={promoMakeup} alt="Makeup collection" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-foreground/40" />
            <div className="relative z-10 p-8 flex flex-col justify-end h-full">
              <span className="text-primary-foreground/70 text-sm uppercase tracking-widest">New Arrivals</span>
              <h3 className="font-display text-2xl lg:text-3xl font-bold text-primary-foreground mt-1 mb-3">
                Makeup Essentials
              </h3>
              <Button asChild size="sm" className="w-fit bg-primary text-primary-foreground hover:bg-accent">
                <Link to="/products?category=makeup">Shop Makeup</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
