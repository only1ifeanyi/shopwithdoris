import { useState } from "react";
import { useCart } from "@/contexts/CartContext";
import { formatPrice } from "@/data/products";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Link } from "react-router-dom";
import { ArrowLeft, CreditCard, Building2, Smartphone } from "lucide-react";

export default function Checkout() {
  const { items, totalPrice, clearCart } = useCart();
  const [paymentMethod, setPaymentMethod] = useState("paystack");

  const shipping = totalPrice >= 25000 ? 0 : 2500;
  const total = totalPrice + shipping;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Order placed successfully! 🎉 You'll receive a confirmation email shortly.");
    clearCart();
  };

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-24 text-center">
        <h1 className="font-display text-2xl font-bold text-foreground mb-4">Your bag is empty</h1>
        <Button asChild className="bg-primary text-primary-foreground">
          <Link to="/products">Continue Shopping</Link>
        </Button>
      </div>
    );
  }

  const paymentMethods = [
    { id: "paystack", name: "Paystack", icon: CreditCard, desc: "Card / Bank / USSD" },
    { id: "flutterwave", name: "Flutterwave", icon: Smartphone, desc: "Card / Mobile Money" },
    { id: "transfer", name: "Bank Transfer", icon: Building2, desc: "Direct bank transfer" },
  ];

  return (
    <div className="container mx-auto px-4 py-8 lg:py-12">
      <Link to="/products" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-6">
        <ArrowLeft size={16} /> Continue Shopping
      </Link>

      <h1 className="font-display text-3xl font-bold text-foreground mb-8">Checkout</h1>

      <form onSubmit={handlePlaceOrder} className="grid lg:grid-cols-3 gap-8">
        {/* Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Shipping Info */}
          <div className="bg-card rounded-lg border p-6">
            <h2 className="font-display text-lg font-semibold text-foreground mb-4">Shipping Information</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div><Label>First Name</Label><Input required placeholder="Adaeze" className="mt-1" /></div>
              <div><Label>Last Name</Label><Input required placeholder="Okonkwo" className="mt-1" /></div>
              <div className="sm:col-span-2"><Label>Email</Label><Input required type="email" placeholder="adaeze@email.com" className="mt-1" /></div>
              <div className="sm:col-span-2"><Label>Phone</Label><Input required placeholder="+234 801 234 5678" className="mt-1" /></div>
              <div className="sm:col-span-2"><Label>Address</Label><Input required placeholder="123 Beauty Street" className="mt-1" /></div>
              <div><Label>City</Label><Input required placeholder="Lagos" className="mt-1" /></div>
              <div><Label>State</Label><Input required placeholder="Lagos" className="mt-1" /></div>
            </div>
          </div>

          {/* Payment */}
          <div className="bg-card rounded-lg border p-6">
            <h2 className="font-display text-lg font-semibold text-foreground mb-4">Payment Method</h2>
            <div className="grid sm:grid-cols-3 gap-3">
              {paymentMethods.map((pm) => (
                <button
                  key={pm.id}
                  type="button"
                  onClick={() => setPaymentMethod(pm.id)}
                  className={`p-4 rounded-lg border-2 text-center transition-colors ${
                    paymentMethod === pm.id ? "border-primary bg-primary/5" : "border-border hover:border-primary/30"
                  }`}
                >
                  <pm.icon size={24} className="mx-auto mb-2 text-primary" />
                  <p className="font-semibold text-sm text-foreground">{pm.name}</p>
                  <p className="text-xs text-muted-foreground">{pm.desc}</p>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="bg-card rounded-lg border p-6 h-fit sticky top-24">
          <h2 className="font-display text-lg font-semibold text-foreground mb-4">Order Summary</h2>
          <div className="space-y-3 mb-4">
            {items.map((item) => (
              <div key={item.product.id} className="flex justify-between text-sm">
                <span className="text-muted-foreground">{item.product.name} × {item.quantity}</span>
                <span className="text-foreground font-medium">{formatPrice(item.product.price * item.quantity)}</span>
              </div>
            ))}
          </div>
          <div className="border-t pt-3 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="text-foreground">{formatPrice(totalPrice)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Shipping</span>
              <span className="text-foreground">{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
            </div>
            <div className="flex justify-between font-semibold text-lg border-t pt-2">
              <span className="text-foreground">Total</span>
              <span className="text-primary">{formatPrice(total)}</span>
            </div>
          </div>
          <Button type="submit" size="lg" className="w-full mt-6 bg-primary text-primary-foreground hover:bg-accent">
            Place Order — {formatPrice(total)}
          </Button>
          <p className="text-xs text-muted-foreground text-center mt-3">
            Secure checkout powered by {paymentMethod === "paystack" ? "Paystack" : paymentMethod === "flutterwave" ? "Flutterwave" : "Bank Transfer"}
          </p>
        </div>
      </form>
    </div>
  );
}
