import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

export default function Newsletter() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast.success("Welcome to the glow fam! 💕");
      setEmail("");
    }
  };

  return (
    <section className="py-16 lg:py-24 bg-primary">
      <div className="container mx-auto px-4 text-center">
        <h2 className="font-display text-3xl lg:text-4xl font-bold text-primary-foreground mb-3">
          Join the Glow Fam ✨
        </h2>
        <p className="text-primary-foreground/80 mb-8 max-w-md mx-auto">
          Get 10% off your first order plus exclusive beauty tips, new arrivals, and special offers.
        </p>
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <Input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="bg-primary-foreground/20 border-primary-foreground/30 text-primary-foreground placeholder:text-primary-foreground/50 flex-1"
            required
          />
          <Button type="submit" className="bg-foreground text-secondary hover:bg-foreground/90 font-semibold px-8">
            Subscribe
          </Button>
        </form>
      </div>
    </section>
  );
}
