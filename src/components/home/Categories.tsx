import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { categories } from "@/data/products";

export default function Categories() {
  return (
    <section className="py-16 lg:py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-primary text-sm font-medium tracking-widest uppercase">Browse</span>
          <h2 className="font-display text-3xl lg:text-4xl font-bold mt-2 text-foreground">
            Shop by Category
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Link
                to={`/products?category=${cat.id}`}
                className="block bg-card rounded-lg p-8 text-center hover:shadow-lg transition-all duration-300 border group"
              >
                <span className="text-4xl mb-4 block">{cat.icon}</span>
                <h3 className="font-display font-semibold text-lg text-foreground group-hover:text-primary transition-colors">
                  {cat.name}
                </h3>
                <p className="text-sm text-muted-foreground mt-1">{cat.description}</p>
                <p className="text-xs text-primary mt-2 font-medium">{cat.count} Products</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
