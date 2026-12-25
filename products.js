// products.js
const CKNS_PRODUCTS = [
  // ================= RUGS & FLOORING =================
  {
    id: "rug1",
    brand: "Momeni",
    name: "Orchard Floral Hand-Woven Jute and Wool Runner Rug",
    price: 427.14,
    comparePrice: 932.86,
    off: "54% OFF",
    img: "https://images.unsplash.com/photo-1600166898405-da9535204843?w=800&q=80",
    badge: "Best Seller",
    rating: 4.8,
    sold: "1.2k",
    stock: 4,
    sizes: [
      { name: '2\'6" x 8\'', price: 427.14 },
      { name: '2\'6" x 10\'', price: 519.00 },
      { name: '2\'6" x 12\'', price: 599.00 }
    ],
    colors: [
      { hex: "#d4c5b0", name: "Natural", img: "https://images.unsplash.com/photo-1600166898405-da9535204843?w=800&q=80" },
      { hex: "#8b7b6b", name: "Taupe", img: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80" },
      { hex: "#4d4038", name: "Espresso", img: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80" },
      { hex: "#2e2e2e", name: "Black", img: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800&q=80" }
    ],
    category: "Rugs & flooring",
    description: "Hand-woven with a blend of jute and wool, this runner brings natural texture and a subtle floral pattern to your hallway or kitchen. Durable and soft underfoot.",
    shipping: "Free shipping over $100",
    stripeLink: "#"
  },
  {
    id: "rug2",
    brand: "KAS",
    name: "Syriana Hand-Tufted Wool Floral Runner Area Rug",
    price: 319.00,
    comparePrice: 499.00,
    off: "36% OFF",
    img: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80",
    badge: "New Arrival",
    rating: 4.6,
    sold: "800+",
    stock: 12,
    sizes: [
      { name: '2\' x 6\'', price: 319.00 },
      { name: '2\' x 8\'', price: 389.00 },
      { name: '3\' x 5\'', price: 449.00 }
    ],
    colors: [
      { hex: "#e8d8c8", name: "Cream", img: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80" },
      { hex: "#4a4a4a", name: "Charcoal", img: "https://images.unsplash.com/photo-1600166898405-da9535204843?w=800&q=80" },
      { hex: "#5a7a5a", name: "Sage Green", img: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80" },
      { hex: "#2e2e2e", name: "Black", img: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80" }
    ],
    category: "Rugs & flooring",
    description: "A beautifully hand-tufted wool runner featuring a classic floral motif. The Syriana adds a touch of traditional elegance to any transitional space.",
    shipping: "Free shipping over $100",
    stripeLink: "#"
  },
  {
    id: "rug3",
    brand: "Nourison",
    name: "Sultana Floral Area Rug with Vintage Style",
    price: 653.00,
    comparePrice: 932.86,
    off: "30% OFF",
    img: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80",
    badge: "Trending",
    rating: 4.9,
    sold: "2.5k",
    stock: 3,
    sizes: [
      { name: '5\' x 8\'', price: 653.00 },
      { name: '8\' x 10\'', price: 899.00 },
      { name: '9\' x 12\'', price: 1199.00 }
    ],
    colors: [
      { hex: "#c9b8a8", name: "Beige", img: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80" },
      { hex: "#4a3a2a", name: "Brown", img: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80" },
      { hex: "#3a5a3a", name: "Forest Green", img: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80" },
      { hex: "#2e2e2e", name: "Black", img: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800&q=80" }
    ],
    category: "Rugs & flooring",
    description: "Inspired by antique Persian textiles, the Sultana features a distressed vintage look. The perfect anchor for a living room or dining area.",
    shipping: "Free shipping over $100",
    stripeLink: "#"
  },
  {
    id: "rug4",
    brand: "Chandra",
    name: "Amazon AMA-5603 Hand-Woven Wool Blend Area Rug with Tiger Print",
    price: 744.00,
    comparePrice: 1062.86,
    off: "30% OFF",
    img: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800&q=80",
    badge: "Limited Edition",
    rating: 4.7,
    sold: "450+",
    stock: 2,
    sizes: [
      { name: '5\' x 8\'', price: 744.00 },
      { name: '8\' x 10\'', price: 999.00 },
      { name: '9\' x 12\'', price: 1299.00 }
    ],
    colors: [
      { hex: "#d9c8b0", name: "Wheat", img: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800&q=80" },
      { hex: "#6b6b6b", name: "Grey", img: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80" },
      { hex: "#3a2a1a", name: "Dark Brown", img: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80" },
      { hex: "#2e2e2e", name: "Black", img: "https://images.unsplash.com/photo-1600166898405-da9535204843?w=800&q=80" }
    ],
    category: "Rugs & flooring",
    description: "Make a bold statement with this hand-woven wool blend rug featuring a striking tiger print. A conversation starter for any eclectic or modern home.",
    shipping: "Free shipping over $100",
    stripeLink: "#"
  },
  {
    id: "rug5",
    brand: "Nourison",
    name: "2000 Bordered Runner Area Rug in Beige",
    price: 803.00,
    comparePrice: 1147.14,
    off: "30% OFF",
    img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
    badge: "",
    rating: 4.5,
    sold: "300+",
    stock: 8,
    sizes: [
      { name: '2\'6" x 8\'', price: 803.00 },
      { name: '2\'6" x 10\'', price: 949.00 },
      { name: '2\'6" x 12\'', price: 1099.00 }
    ],
    colors: [
      { hex: "#e8dcc8", name: "Ivory", img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80" },
      { hex: "#a8a8a8", name: "Pewter Grey", img: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80" },
      { hex: "#3a5a3a", name: "Green", img: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80" },
      { hex: "#2e2e2e", name: "Black", img: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80" }
    ],
    category: "Rugs & flooring",
    description: "A classic bordered runner in a versatile beige tone. Ideal for high-traffic areas, offering both durability and timeless style.",
    shipping: "Free shipping over $100",
    stripeLink: "#"
  },
  {
    id: "rug6",
    brand: "Chandra",
    name: "Zara 7'9\" Round Hand-Woven Shag Area Rug in Dark Lavender",
    price: 804.00,
    comparePrice: 1200.00,
    off: "33% OFF",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    badge: "Round",
    rating: 4.8,
    sold: "600+",
    stock: 5,
    sizes: [
      { name: '5\' Round', price: 804.00 },
      { name: '7\'9" Round', price: 999.00 },
      { name: '9\' Round', price: 1249.00 }
    ],
    colors: [
      { hex: "#b8a0c0", name: "Lavender", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80" },
      { hex: "#6b6b6b", name: "Grey", img: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80" },
      { hex: "#2e2e2e", name: "Black", img: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800&q=80" },
      { hex: "#3a5a3a", name: "Green", img: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80" }
    ],
    category: "Rugs & flooring",
    description: "Add a pop of soft color and plush comfort with this round shag rug in dark lavender. Perfect for a cozy reading nook or bedroom.",
    shipping: "Free shipping over $100",
    stripeLink: "#"
  },
  {
    id: "rug7",
    brand: "Four Hands",
    name: "Mateo Leopard Print Hair-on-Hide Area Rug — Brown and Black",
    price: 519.20,
    comparePrice: 649.00,
    off: "20% OFF",
    img: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80",
    badge: "Premium",
    rating: 4.9,
    sold: "150+",
    stock: 2,
    sizes: [
      { name: '5\' x 8\'', price: 519.20 },
      { name: '8\' x 10\'', price: 719.20 }
    ],
    colors: [
      { hex: "#c9a86a", name: "Gold", img: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80" },
      { hex: "#4a3a2a", name: "Brown", img: "https://images.unsplash.com/photo-1600166898405-da9535204843?w=800&q=80" },
      { hex: "#3a2a1a", name: "Dark Brown", img: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800&q=80" },
      { hex: "#2e2e2e", name: "Black", img: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80" }
    ],
    category: "Rugs & flooring",
    description: "Exotic and luxurious, this hair-on-hide rug brings a wild touch to your decor. Each piece is unique, featuring natural leopard print variations.",
    shipping: "Free shipping over $100",
    stripeLink: "#"
  },
  {
    id: "rug8",
    brand: "Chandra",
    name: "Veleno Hand-Tufted Floral Area Rug in Charcoal Grey Beige",
    price: 934.00,
    comparePrice: 1334.29,
    off: "30% OFF",
    img: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80",
    badge: "",
    rating: 4.6,
    sold: "400+",
    stock: 7,
    sizes: [
      { name: '5\' x 8\'', price: 934.00 },
      { name: '8\' x 10\'', price: 1249.00 },
      { name: '9\' x 12\'', price: 1599.00 }
    ],
    colors: [
      { hex: "#4a4a4a", name: "Charcoal", img: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80" },
      { hex: "#8b8b8b", name: "Ash Grey", img: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80" },
      { hex: "#2e2e2e", name: "Black", img: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80" },
      { hex: "#3a5a3a", name: "Green", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80" }
    ],
    category: "Rugs & flooring",
    description: "A sophisticated hand-tufted rug featuring a subtle floral pattern in charcoal and beige. Adds depth and texture to neutral rooms.",
    shipping: "Free shipping over $100",
    stripeLink: "#"
  },
  {
    id: "rug9",
    brand: "Chandra",
    name: "Giovanna 5x7 Braided Area Rug in Multi-Tone Wool Viscose Cotton",
    price: 916.00,
    comparePrice: 1308.57,
    off: "30% OFF",
    img: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800&q=80",
    badge: "Handmade",
    rating: 4.7,
    sold: "350+",
    stock: 6,
    sizes: [
      { name: '5\' x 7\'', price: 916.00 },
      { name: '8\' x 10\'', price: 1199.00 }
    ],
    colors: [
      { hex: "#d4a878", name: "Wheat", img: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800&q=80" },
      { hex: "#6b6b6b", name: "Grey", img: "https://images.unsplash.com/photo-1600166898405-da9535204843?w=800&q=80" },
      { hex: "#3a5a3a", name: "Green", img: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800&q=80" },
      { hex: "#2e2e2e", name: "Black", img: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80" }
    ],
    category: "Rugs & flooring",
    description: "Hand-braided from a mix of wool, viscose, and cotton, this multi-tone rug brings warmth and bohemian charm to any room.",
    shipping: "Free shipping over $100",
    stripeLink: "#"
  },
  {
    id: "rug10",
    brand: "Four Hands",
    name: "Mateo Zebra Printed Hair-on-Hide Area Rug — Natural Black and White",
    price: 519.20,
    comparePrice: 649.00,
    off: "20% OFF",
    img: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80",
    badge: "Premium",
    rating: 4.8,
    sold: "200+",
    stock: 3,
    sizes: [
      { name: '5\' x 8\'', price: 519.20 },
      { name: '8\' x 10\'', price: 719.20 }
    ],
    colors: [
      { hex: "#2e2e2e", name: "Black", img: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80" },
      { hex: "#8b8b8b", name: "Grey", img: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80" },
      { hex: "#4a3a2a", name: "Brown", img: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80" },
      { hex: "#3a5a3a", name: "Green", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80" }
    ],
    category: "Rugs & flooring",
    description: "A striking zebra print hair-on-hide rug. The natural black and white contrast makes it a perfect focal point for modern interiors.",
    shipping: "Free shipping over $100",
    stripeLink: "#"
  },

  // ================= FURNISHINGS & DECOR =================
  {
    id: "f1",
    brand: "Majestic",
    name: "Illuminated Ensemble: 4 garlands + 6 Lighted Ornaments + Remote + 10 ball ornaments",
    price: 399.99,
    comparePrice: 499.99,
    off: "20% OFF",
    img: "https://images.unsplash.com/photo-1512389142860-9c449e58a543?w=800&q=80",
    badge: "Holiday Special",
    rating: 4.5,
    sold: "1k+",
    stock: 15,
    sizes: [{ name: "Standard Set", price: 399.99 }],
    colors: [
      { hex: "#d4a830", name: "Gold", img: "https://images.unsplash.com/photo-1512389142860-9c449e58a543?w=800&q=80" },
      { hex: "#2e2e2e", name: "Black", img: "https://images.unsplash.com/photo-1602928321679-560bb453f190?w=800&q=80" },
      { hex: "#3a5a3a", name: "Green", img: "https://images.unsplash.com/photo-1543589077-47d81606c1bf?w=800&q=80" },
      { hex: "#6b6b6b", name: "Grey", img: "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=800&q=80" }
    ],
    category: "Furnishings & decor",
    description: "Complete your holiday decor with this comprehensive illuminated ensemble. Includes garlands, ornaments, and a remote for easy control.",
    shipping: "Ships in 5–7 business days",
    stripeLink: "#"
  },
  {
    id: "f2",
    brand: "Norfolk",
    name: "Norfolk Pine Spray & Brown Line Vase Bundle",
    price: 175.99,
    comparePrice: 189.93,
    off: "7% OFF",
    img: "https://images.unsplash.com/photo-1602928321679-560bb453f190?w=800&q=80",
    badge: "Bundle",
    rating: 4.4,
    sold: "300+",
    stock: 20,
    sizes: [{ name: "Standard", price: 175.99 }],
    colors: [
      { hex: "#5a7a5a", name: "Pine", img: "https://images.unsplash.com/photo-1602928321679-560bb453f190?w=800&q=80" },
      { hex: "#3a5a3a", name: "Forest", img: "https://images.unsplash.com/photo-1512389142860-9c449e58a543?w=800&q=80" },
      { hex: "#2e2e2e", name: "Black", img: "https://images.unsplash.com/photo-1543589077-47d81606c1bf?w=800&q=80" },
      { hex: "#4a3a2a", name: "Brown", img: "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=800&q=80" }
    ],
    category: "Furnishings & decor",
    description: "A beautiful bundle featuring Norfolk pine sprays paired with a brown line vase. Brings a touch of nature indoors.",
    shipping: "14-day return for refund",
    stripeLink: "#"
  },
  {
    id: "f3",
    brand: "Cranberry",
    name: "Cranberry Heirloom Ensemble",
    price: 399.99,
    comparePrice: 499.99,
    off: "20% OFF",
    img: "https://images.unsplash.com/photo-1543589077-47d81606c1bf?w=800&q=80",
    badge: "Best Seller",
    rating: 4.7,
    sold: "800+",
    stock: 9,
    sizes: [{ name: "Standard Set", price: 399.99 }],
    colors: [
      { hex: "#8b2020", name: "Cranberry", img: "https://images.unsplash.com/photo-1543589077-47d81606c1bf?w=800&q=80" },
      { hex: "#6b6b6b", name: "Grey", img: "https://images.unsplash.com/photo-1602928321679-560bb453f190?w=800&q=80" },
      { hex: "#2e2e2e", name: "Black", img: "https://images.unsplash.com/photo-1512389142860-9c449e58a543?w=800&q=80" },
      { hex: "#3a5a3a", name: "Green", img: "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=800&q=80" }
    ],
    category: "Furnishings & decor",
    description: "A rich, festive ensemble featuring deep cranberry tones. Perfect for creating a warm, traditional holiday atmosphere.",
    shipping: "Ships in 5–7 business days",
    stripeLink: "#"
  },
  {
    id: "f4",
    brand: "Glass",
    name: "Square Glass Hurricanes with Antique Brass Base, Set of 2",
    price: 189.99,
    comparePrice: 250.00,
    off: "24% OFF",
    img: "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=800&q=80",
    badge: "Set of 2",
    rating: 4.8,
    sold: "500+",
    stock: 11,
    sizes: [{ name: "Set of 2", price: 189.99 }],
    colors: [
      { hex: "#c8a878", name: "Brass", img: "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=800&q=80" },
      { hex: "#2e2e2e", name: "Black", img: "https://images.unsplash.com/photo-1602928321679-560bb453f190?w=800&q=80" },
      { hex: "#6b6b6b", name: "Grey", img: "https://images.unsplash.com/photo-1543589077-47d81606c1bf?w=800&q=80" },
      { hex: "#3a5a3a", name: "Green", img: "https://images.unsplash.com/photo-1512389142860-9c449e58a543?w=800&q=80" }
    ],
    category: "Furnishings & decor",
    description: "Elegant square glass hurricanes with antique brass bases. Ideal for pillar candles, adding a warm glow to your table or mantle.",
    shipping: "14-day return for refund",
    stripeLink: "#"
  },
  {
    id: "f5",
    brand: "Candle",
    name: "Rechargeable Flameless Votive Candle Set of 4",
    price: 99.99,
    comparePrice: 129.99,
    off: "23% OFF",
    img: "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=800&q=80",
    badge: "Set of 4",
    rating: 4.6,
    sold: "1.5k+",
    stock: 25,
    sizes: [{ name: "Set of 4", price: 99.99 }],
    colors: [
      { hex: "#2e2e2e", name: "Black", img: "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=800&q=80" },
      { hex: "#6b6b6b", name: "Grey", img: "https://images.unsplash.com/photo-1602928321679-560bb453f190?w=800&q=80" },
      { hex: "#3a5a3a", name: "Green", img: "https://images.unsplash.com/photo-1543589077-47d81606c1bf?w=800&q=80" },
      { hex: "#4a3a2a", name: "Brown", img: "https://images.unsplash.com/photo-1512389142860-9c449e58a543?w=800&q=80" }
    ],
    category: "Furnishings & decor",
    description: "Enjoy the ambiance of candlelight without the worry. These rechargeable flameless votives are perfect for shelves, mantels, or dining tables.",
    shipping: "14-day return for refund",
    stripeLink: "#"
  },
  {
    id: "f6",
    brand: "Hurricane",
    name: "Hurricane Candle Holders: 3 sizes — Sold Individually",
    price: 129.99,
    comparePrice: 159.99,
    off: "18% OFF",
    img: "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=800&q=80",
    badge: "3 sizes",
    rating: 4.5,
    sold: "600+",
    stock: 14,
    sizes: [
      { name: "Small", price: 99.99 },
      { name: "Medium", price: 129.99 },
      { name: "Large", price: 159.99 }
    ],
    colors: [
      { hex: "#b8a888", name: "Natural", img: "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=800&q=80" },
      { hex: "#2e2e2e", name: "Black", img: "https://images.unsplash.com/photo-1602928321679-560bb453f190?w=800&q=80" },
      { hex: "#6b6b6b", name: "Grey", img: "https://images.unsplash.com/photo-1543589077-47d81606c1bf?w=800&q=80" },
      { hex: "#3a5a3a", name: "Green", img: "https://images.unsplash.com/photo-1512389142860-9c449e58a543?w=800&q=80" }
    ],
    category: "Furnishings & decor",
    description: "Classic hurricane candle holders available in three sizes. Sold individually, they are perfect for mixing and matching.",
    shipping: "Longer shipping time: 5–7 days",
    stripeLink: "#"
  },

  // ================= HOME CAPES =================
  {
    id: "h1",
    brand: "Four Hands",
    name: "Matthes Reclaimed Pine Console Table — Aged Black Pine",
    price: 719.20,
    comparePrice: 899.00,
    off: "20% OFF",
    img: "https://images.unsplash.com/photo-1532372320572-cda25653a694?w=800&q=80",
    badge: "Premium",
    rating: 4.8,
    sold: "120+",
    stock: 5,
    sizes: [{ name: "72\" W", price: 719.20 }],
    colors: [
      { hex: "#2e2e2e", name: "Black Pine", img: "https://images.unsplash.com/photo-1532372320572-cda25653a694?w=800&q=80" },
      { hex: "#6b6b6b", name: "Slate Grey", img: "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=800&q=80" },
      { hex: "#3a5a3a", name: "Green", img: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80" },
      { hex: "#4a3a2a", name: "Brown", img: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&q=80" }
    ],
    category: "Home capes · Four Hands",
    description: "Crafted from reclaimed pine, this console table features a distressed finish that adds character to any entryway or living room.",
    shipping: "White glove over $2,000",
    stripeLink: "#"
  },
  {
    id: "h2",
    brand: "Four Hands",
    name: "Julius Swivel Chair — Taupe Shearling",
    price: 2959.20,
    comparePrice: 3699.00,
    off: "20% OFF",
    img: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&q=80",
    badge: "Top Rated",
    rating: 4.9,
    sold: "80+",
    stock: 3,
    sizes: [{ name: "Standard", price: 2959.20 }],
    colors: [
      { hex: "#c8b8a8", name: "Taupe", img: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&q=80" },
      { hex: "#6b6b6b", name: "Grey", img: "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=800&q=80" },
      { hex: "#2e2e2e", name: "Black", img: "https://images.unsplash.com/photo-1532372320572-cda25653a694?w=800&q=80" },
      { hex: "#3a5a3a", name: "Green", img: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80" }
    ],
    category: "Home capes · Four Hands",
    description: "Upholstered in luxurious taupe shearling, the Julius swivel chair offers both comfort and style. A perfect accent piece for a modern living room.",
    shipping: "White glove over $2,000",
    stripeLink: "#"
  },
  {
    id: "h3",
    brand: "Four Hands",
    name: "Bingham Coffee Table — Distressed Iron",
    price: 1919.20,
    comparePrice: 2399.00,
    off: "20% OFF",
    img: "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=800&q=80",
    badge: "Heavy Duty",
    rating: 4.7,
    sold: "150+",
    stock: 6,
    sizes: [{ name: "Standard", price: 1919.20 }],
    colors: [
      { hex: "#3a3a3a", name: "Iron", img: "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=800&q=80" },
      { hex: "#2e2e2e", name: "Black", img: "https://images.unsplash.com/photo-1532372320572-cda25653a694?w=800&q=80" },
      { hex: "#6b6b6b", name: "Grey", img: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80" },
      { hex: "#4a3a2a", name: "Brown", img: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&q=80" }
    ],
    category: "Home capes · Four Hands",
    description: "A robust coffee table with a distressed iron finish. Its industrial aesthetic makes it a standout piece in any loft or living space.",
    shipping: "White glove over $2,000",
    stripeLink: "#"
  },
  {
    id: "h4",
    brand: "Four Hands",
    name: "Tolle Cabinet — Drifted Matte Black w/ Drifted Oak",
    price: 3439.20,
    comparePrice: 4299.00,
    off: "20% OFF",
    img: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80",
    badge: "Luxury",
    rating: 4.9,
    sold: "45+",
    stock: 2,
    sizes: [{ name: "Standard", price: 3439.20 }],
    colors: [
      { hex: "#2a2a2a", name: "Matte Black", img: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80" },
      { hex: "#6b6b6b", name: "Grey", img: "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=800&q=80" },
      { hex: "#4a3a2a", name: "Oak Brown", img: "https://images.unsplash.com/photo-1532372320572-cda25653a694?w=800&q=80" },
      { hex: "#3a5a3a", name: "Green", img: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&q=80" }
    ],
    category: "Home capes · Four Hands",
    description: "A stunning cabinet featuring a drifted matte black finish with drifted oak accents. Offers ample storage with a sophisticated, moody look.",
    shipping: "White glove over $2,000",
    stripeLink: "#"
  },
  {
    id: "h5",
    brand: "Four Hands",
    name: "Abaso Rectangular Coffee Table — Rustic Wormwood Oak",
    price: 2109.51,
    comparePrice: 2636.89,
    off: "20% OFF",
    img: "https://images.unsplash.com/photo-1532372320572-cda25653a694?w=800&q=80",
    badge: "Rustic",
    rating: 4.8,
    sold: "90+",
    stock: 4,
    sizes: [{ name: "Standard", price: 2109.51 }],
    colors: [
      { hex: "#8b6b4a", name: "Wormwood", img: "https://images.unsplash.com/photo-1532372320572-cda25653a694?w=800&q=80" },
      { hex: "#2e2e2e", name: "Black", img: "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=800&q=80" },
      { hex: "#6b6b6b", name: "Grey", img: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80" },
      { hex: "#3a5a3a", name: "Green", img: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&q=80" }
    ],
    category: "Home capes · Four Hands",
    description: "The Abaso coffee table showcases the natural beauty of rustic wormwood oak. Its clean lines and warm tones make it a versatile centerpiece.",
    shipping: "White glove over $2,000",
    stripeLink: "#"
  },
  {
    id: "h6",
    brand: "Four Hands",
    name: "Augustine Swivel Chair — Palermo Drift",
    price: 2159.20,
    comparePrice: 2699.00,
    off: "20% OFF",
    img: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&q=80",
    badge: "Comfort",
    rating: 4.7,
    sold: "110+",
    stock: 5,
    sizes: [{ name: "Standard", price: 2159.20 }],
    colors: [
      { hex: "#d4c4b0", name: "Palermo Drift", img: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&q=80" },
      { hex: "#6b6b6b", name: "Grey", img: "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=800&q=80" },
      { hex: "#2e2e2e", name: "Black", img: "https://images.unsplash.com/photo-1532372320572-cda25653a694?w=800&q=80" },
      { hex: "#3a5a3a", name: "Green", img: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80" }
    ],
    category: "Home capes · Four Hands",
    description: "With its Palermo Drift upholstery, the Augustine swivel chair offers a relaxed, contemporary feel. Perfect for open-concept living areas.",
    shipping: "White glove over $2,000",
    stripeLink: "#"
  },
  {
    id: "h7",
    brand: "Four Hands",
    name: "Redondo Media Console",
    price: 3679.20,
    comparePrice: 4599.00,
    off: "20% OFF",
    img: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80",
    badge: "Statement Piece",
    rating: 4.9,
    sold: "60+",
    stock: 2,
    sizes: [{ name: "Standard", price: 3679.20 }],
    colors: [
      { hex: "#4a3a2a", name: "Brown", img: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80" },
      { hex: "#2e2e2e", name: "Black", img: "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=800&q=80" },
      { hex: "#6b6b6b", name: "Grey", img: "https://images.unsplash.com/photo-1532372320572-cda25653a694?w=800&q=80" },
      { hex: "#3a5a3a", name: "Green", img: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&q=80" }
    ],
    category: "Home capes · Four Hands",
    description: "A substantial media console that combines form and function. Features ample storage for media components and a striking silhouette.",
    shipping: "White glove over $2,000",
    stripeLink: "#"
  },
  {
    id: "h8",
    brand: "Four Hands",
    name: "Leo 6 Drawer Dresser",
    price: 2399.20,
    comparePrice: 2999.00,
    off: "20% OFF",
    img: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80",
    badge: "Storage",
    rating: 4.8,
    sold: "75+",
    stock: 4,
    sizes: [{ name: "Standard", price: 2399.20 }],
    colors: [
      { hex: "#6b5a4a", name: "Walnut", img: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80" },
      { hex: "#2e2e2e", name: "Black", img: "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=800&q=80" },
      { hex: "#6b6b6b", name: "Grey", img: "https://images.unsplash.com/photo-1532372320572-cda25653a694?w=800&q=80" },
      { hex: "#3a5a3a", name: "Green", img: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&q=80" }
    ],
    category: "Home capes · Four Hands",
    description: "The Leo dresser offers generous storage with six spacious drawers. Its warm wood tones and clean design make it a bedroom staple.",
    shipping: "White glove over $2,000",
    stripeLink: "#"
  },
  {
    id: "h9",
    brand: "Four Hands",
    name: "Rothler Dining Chair",
    price: 559.20,
    comparePrice: 699.00,
    off: "20% OFF",
    img: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&q=80",
    badge: "Dining",
    rating: 4.6,
    sold: "300+",
    stock: 10,
    sizes: [{ name: "Standard", price: 559.20 }],
    colors: [
      { hex: "#c8b8a0", name: "Natural", img: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&q=80" },
      { hex: "#6b6b6b", name: "Grey", img: "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=800&q=80" },
      { hex: "#2e2e2e", name: "Black", img: "https://images.unsplash.com/photo-1532372320572-cda25653a694?w=800&q=80" },
      { hex: "#3a5a3a", name: "Green", img: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80" }
    ],
    category: "Home capes · Four Hands",
    description: "The Rothler dining chair combines a sleek profile with comfortable seating. A versatile addition to any dining room table.",
    shipping: "White glove over $2,000",
    stripeLink: "#"
  },
  {
    id: "h10",
    brand: "Four Hands",
    name: "Aurora Swivel Chair — Knoll Natural",
    price: 799.20,
    comparePrice: 999.00,
    off: "20% OFF",
    img: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&q=80",
    badge: "Classic",
    rating: 4.7,
    sold: "200+",
    stock: 7,
    sizes: [{ name: "Standard", price: 799.20 }],
    colors: [
      { hex: "#e0d8c8", name: "Knoll Natural", img: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&q=80" },
      { hex: "#6b6b6b", name: "Grey", img: "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=800&q=80" },
      { hex: "#2e2e2e", name: "Black", img: "https://images.unsplash.com/photo-1532372320572-cda25653a694?w=800&q=80" },
      { hex: "#3a5a3a", name: "Green", img: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80" }
    ],
    category: "Home capes · Four Hands",
    description: "The Aurora swivel chair in Knoll Natural fabric is a timeless piece. Its neutral tone and comfortable design make it a favorite for any room.",
    shipping: "White glove over $2,000",
    stripeLink: "#"
  },

  // ================= NEW CATEGORY: FLOORS =================
  {
    id: "fl1",
    brand: "CKNS",
    name: "Luxury Vinyl Plank Flooring — Waterproof Wood Look",
    price: 3.49,
    comparePrice: 4.99,
    off: "30% OFF",
    img: "https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?w=800&q=80",
    badge: "Waterproof",
    rating: 4.7,
    sold: "1k+",
    stock: 200,
    sizes: [
      { name: "Per Sq Ft", price: 3.49 },
      { name: "Box (24 Sq Ft)", price: 69.99 }
    ],
    colors: [
      { hex: "#b89b72", name: "Natural Oak", img: "https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?w=800&q=80" },
      { hex: "#6b5a4a", name: "Walnut", img: "https://images.unsplash.com/photo-1541123437800-1bb1317badc2?w=800&q=80" },
      { hex: "#8a8a8a", name: "Ash Grey", img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80" }
    ],
    category: "Floors",
    description: "100% waterproof luxury vinyl plank with realistic wood grain texture. Scratch-resistant and ideal for high-traffic areas, kitchens, and basements.",
    shipping: "Ships in 3–5 business days",
    stripeLink: "#"
  },
  {
    id: "fl2",
    brand: "CKNS",
    name: "Herringbone Engineered Hardwood Flooring",
    price: 6.99,
    comparePrice: 8.99,
    off: "22% OFF",
    img: "https://images.unsplash.com/photo-1541123437800-1bb1317badc2?w=800&q=80",
    badge: "Premium",
    rating: 4.9,
    sold: "500+",
    stock: 120,
    sizes: [
      { name: "Per Sq Ft", price: 6.99 },
      { name: "Box (20 Sq Ft)", price: 129.99 }
    ],
    colors: [
      { hex: "#c9a878", name: "Warm Oak", img: "https://images.unsplash.com/photo-1541123437800-1bb1317badc2?w=800&q=80" },
      { hex: "#4a3a2a", name: "Espresso", img: "https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?w=800&q=80" }
    ],
    category: "Floors",
    description: "Elegant herringbone engineered hardwood with a durable multi-layer core and rich real-wood veneer. Pre-finished for easy installation.",
    shipping: "Ships in 5–7 business days",
    stripeLink: "#"
  },

  // ================= NEW CATEGORY: LIGHTS =================
  {
    id: "lt1",
    brand: "CKNS",
    name: "Nordic Brass Pendant Light — Adjustable Height",
    price: 189.00,
    comparePrice: 249.00,
    off: "24% OFF",
    img: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=800&q=80",
    badge: "Best Seller",
    rating: 4.8,
    sold: "900+",
    stock: 18,
    sizes: [
      { name: "Small (12\")", price: 189.00 },
      { name: "Large (18\")", price: 249.00 }
    ],
    colors: [
      { hex: "#c8a878", name: "Brass", img: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=800&q=80" },
      { hex: "#2e2e2e", name: "Matte Black", img: "https://images.unsplash.com/photo-1540932239986-30128078f3c5?w=800&q=80" }
    ],
    category: "Lights",
    description: "Minimalist Nordic pendant light with a warm brass finish. Ideal over kitchen islands, dining tables, or entryways. E26 bulb compatible.",
    shipping: "Free shipping over $100",
    stripeLink: "#"
  },
  {
    id: "lt2",
    brand: "CKNS",
    name: "Modern Arc Floor Lamp with Marble Base",
    price: 279.00,
    comparePrice: 349.00,
    off: "20% OFF",
    img: "https://images.unsplash.com/photo-1540932239986-30128078f3c5?w=800&q=80",
    badge: "Statement",
    rating: 4.7,
    sold: "400+",
    stock: 9,
    sizes: [{ name: "Standard (78\" H)", price: 279.00 }],
    colors: [
      { hex: "#2e2e2e", name: "Black / White Marble", img: "https://images.unsplash.com/photo-1540932239986-30128078f3c5?w=800&q=80" },
      { hex: "#c8a878", name: "Brass / White Marble", img: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=800&q=80" }
    ],
    category: "Lights",
    description: "Sculptural arc floor lamp with a genuine marble base and adjustable arm. Adds a refined contemporary touch to living rooms and lounges.",
    shipping: "Ships in 5–7 business days",
    stripeLink: "#"
  },

  // ================= NEW CATEGORY: KIDS DECO =================
  {
    id: "kd1",
    brand: "CKNS Kids",
    name: "Cloud Wall Decal & Star Lamp Kids Room Set",
    price: 89.99,
    comparePrice: 119.99,
    off: "25% OFF",
    img: "https://images.unsplash.com/photo-1519689680058-324335c77eba?w=800&q=80",
    badge: "Kids Favorite",
    rating: 4.9,
    sold: "600+",
    stock: 22,
    sizes: [{ name: "Standard Set", price: 89.99 }],
    colors: [
      { hex: "#e8d8c8", name: "Warm White", img: "https://images.unsplash.com/photo-1519689680058-324335c77eba?w=800&q=80" },
      { hex: "#8bb8d8", name: "Sky Blue", img: "https://images.unsplash.com/photo-1519689680058-324335c77eba?w=800&q=80" }
    ],
    category: "Kids Deco",
    description: "Playful cloud wall decals paired with a soft-glow star night lamp. Easy to apply and remove — perfect for nurseries and kids' bedrooms.",
    shipping: "Free shipping over $100",
    stripeLink: "#"
  },
  {
    id: "kd2",
    brand: "CKNS Kids",
    name: "Montessori Wooden Bookshelf & Toy Organizer",
    price: 229.00,
    comparePrice: 289.00,
    off: "21% OFF",
    img: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=800&q=80",
    badge: "Montessori",
    rating: 4.8,
    sold: "350+",
    stock: 10,
    sizes: [
      { name: "3-Tier", price: 229.00 },
      { name: "4-Tier", price: 279.00 }
    ],
    colors: [
      { hex: "#d4c5b0", name: "Natural Birch", img: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=800&q=80" },
      { hex: "#ffffff", name: "White", img: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=800&q=80" }
    ],
    category: "Kids Deco",
    description: "Low-profile Montessori bookshelf crafted from solid birch wood. Encourages independent play and keeps books and toys neatly displayed.",
    shipping: "Ships in 5–7 business days",
    stripeLink: "#"
  }
];
