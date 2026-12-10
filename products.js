// products.js
const CKNS_PRODUCTS = [
  {
    id: "rug1",
    brand: "Momeni",
    name: "Orchard Floral Hand-Woven Jute and Wool Runner Rug",
    price: 427.14,
    comparePrice: 932.86, // Added a compare price to show a massive discount
    off: "54% OFF",
    img: "https://images.unsplash.com/photo-1600166898405-da9535204843?w=800&q=80",
    badge: "Best Seller",
    rating: 4.8, // ADDED
    sold: "1.2k", // ADDED
    stock: 4, // ADDED (Shows "Only 4 left")
    colors: [
      { hex: "#d4c5b0", name: "Natural", img: "https://images.unsplash.com/photo-1600166898405-da9535204843?w=800&q=80" },
      { hex: "#8b7b6b", name: "Taupe", img: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80" },
      { hex: "#4d4038", name: "Espresso", img: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80" },
      { hex: "#2e2e2e", name: "Black", img: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800&q=80" }
    ],
    category: "Rugs & flooring",
    description: "Hand-woven with a blend of jute and wool, this runner brings natural texture and a subtle floral pattern to your hallway or kitchen.",
    shipping: "Free shipping over $100",
    stripeLink: "#" 
  },
  // ... ADD rating, sold, and stock to ALL other products in your file ...
];
