import { Link } from "react-router-dom";
import { Instagram, Facebook, Twitter, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-foreground text-secondary">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <h3 className="font-display text-2xl font-bold mb-4">
              Shop<span className="text-primary">With</span>Doris
            </h3>
            <p className="text-secondary/70 text-sm leading-relaxed mb-6">
              Your trusted destination for premium beauty and skincare products in Nigeria. Glow confidently with ShopWithDoris.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-secondary/60 hover:text-primary transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-secondary/60 hover:text-primary transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-secondary/60 hover:text-primary transition-colors"><Twitter size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-3 text-sm text-secondary/70">
              <li><Link to="/products" className="hover:text-primary transition-colors">Shop All</Link></li>
              <li><Link to="/products?category=skincare" className="hover:text-primary transition-colors">Skincare</Link></li>
              <li><Link to="/products?category=makeup" className="hover:text-primary transition-colors">Makeup</Link></li>
              <li><Link to="/products?category=haircare" className="hover:text-primary transition-colors">Hair Care</Link></li>
              <li><Link to="/products?category=tools" className="hover:text-primary transition-colors">Beauty Tools</Link></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-4">Customer Service</h4>
            <ul className="space-y-3 text-sm text-secondary/70">
              <li><Link to="/orders" className="hover:text-primary transition-colors">Track Order</Link></li>
              <li><a href="#" className="hover:text-primary transition-colors">Shipping Policy</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Return & Refund</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm text-secondary/70">
              <li className="flex items-center gap-2"><Mail size={16} /> hello@shopwithdoris.com</li>
              <li className="flex items-center gap-2"><Phone size={16} /> +234 801 234 5678</li>
              <li className="flex items-center gap-2"><MapPin size={16} /> Lagos, Nigeria</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-secondary/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-secondary/50">
            © {new Date().getFullYear()} ShopWithDoris. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-secondary/50">
            <span>Paystack</span>
            <span>Flutterwave</span>
            <span>Bank Transfer</span>
            <span>Card</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
