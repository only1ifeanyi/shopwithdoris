export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  description: string;
  rating: number;
  reviews: number;
  badge?: string;
  inStock: boolean;
}

export const categories = [
  { id: "skincare", name: "Skincare", icon: "✨", description: "Glow from within", count: 45 },
  { id: "makeup", name: "Makeup", icon: "💄", description: "Express your beauty", count: 62 },
  { id: "haircare", name: "Hair Care", icon: "💇‍♀️", description: "Healthy, gorgeous hair", count: 28 },
  { id: "tools", name: "Beauty Tools", icon: "🪞", description: "Professional results", count: 34 },
];

export const products: Product[] = [
  {
    id: "1",
    name: "Radiance Glow Serum",
    price: 15500,
    originalPrice: 19000,
    image: "/placeholder.svg",
    category: "skincare",
    description: "A lightweight vitamin C serum that brightens and evens skin tone for a luminous, radiant glow. Perfect for all skin types.",
    rating: 4.8,
    reviews: 124,
    badge: "Best Seller",
    inStock: true,
  },
  {
    id: "2",
    name: "Velvet Matte Lipstick",
    price: 8500,
    image: "/placeholder.svg",
    category: "makeup",
    description: "Long-lasting matte lipstick with intense pigmentation. Enriched with shea butter for comfortable all-day wear.",
    rating: 4.6,
    reviews: 89,
    badge: "New",
    inStock: true,
  },
  {
    id: "3",
    name: "Hydrating Night Cream",
    price: 12000,
    originalPrice: 14500,
    image: "/placeholder.svg",
    category: "skincare",
    description: "Rich, nourishing night cream with hyaluronic acid and retinol. Wake up to plump, rejuvenated skin.",
    rating: 4.9,
    reviews: 203,
    badge: "Top Rated",
    inStock: true,
  },
  {
    id: "4",
    name: "Silk Hair Oil Treatment",
    price: 9800,
    image: "/placeholder.svg",
    category: "haircare",
    description: "Luxurious hair oil blend with argan and jojoba oils. Tames frizz, adds shine, and deeply nourishes from root to tip.",
    rating: 4.7,
    reviews: 67,
    inStock: true,
  },
  {
    id: "5",
    name: "Full Coverage Foundation",
    price: 11000,
    originalPrice: 13500,
    image: "/placeholder.svg",
    category: "makeup",
    description: "Buildable, full-coverage foundation with SPF 30. Available in 24 shades to match every skin tone beautifully.",
    rating: 4.5,
    reviews: 156,
    badge: "Sale",
    inStock: true,
  },
  {
    id: "6",
    name: "Rose Gold Makeup Brush Set",
    price: 18500,
    image: "/placeholder.svg",
    category: "tools",
    description: "Professional 12-piece brush set with ultra-soft synthetic bristles. Includes elegant rose gold carrying case.",
    rating: 4.8,
    reviews: 92,
    badge: "Popular",
    inStock: true,
  },
  {
    id: "7",
    name: "Brightening Eye Cream",
    price: 7500,
    image: "/placeholder.svg",
    category: "skincare",
    description: "Targets dark circles, puffiness, and fine lines. Infused with caffeine and vitamin K for visibly brighter under-eyes.",
    rating: 4.4,
    reviews: 78,
    inStock: true,
  },
  {
    id: "8",
    name: "Deep Conditioning Hair Mask",
    price: 6800,
    originalPrice: 8500,
    image: "/placeholder.svg",
    category: "haircare",
    description: "Intensive repair mask for dry, damaged hair. Infused with keratin and coconut oil for salon-worthy results at home.",
    rating: 4.6,
    reviews: 45,
    badge: "Sale",
    inStock: true,
  },
];

export const testimonials = [
  {
    id: 1,
    name: "Adaeze O.",
    location: "Lagos",
    text: "ShopWithDoris has completely transformed my skincare routine! The Radiance Glow Serum is absolutely amazing. My skin has never looked better.",
    rating: 5,
    avatar: "AO",
  },
  {
    id: 2,
    name: "Fatima B.",
    location: "Abuja",
    text: "I love how quickly my orders arrive and the quality is always top-notch. The Velvet Matte Lipstick stays on all day!",
    rating: 5,
    avatar: "FB",
  },
  {
    id: 3,
    name: "Chidinma E.",
    location: "Port Harcourt",
    text: "Finally found a beauty store that understands Nigerian women's skincare needs. The products are premium and affordable. Highly recommend!",
    rating: 5,
    avatar: "CE",
  },
];

export function formatPrice(amount: number): string {
  return `₦${amount.toLocaleString()}`;
}
