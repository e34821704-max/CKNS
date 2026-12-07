// products.js
const CKNS_PRODUCTS = [
  // --- RUGS ---
  {
    id: "rug1",
    brand: "Momeni",
    name: "Orchard Floral Hand-Woven Jute and Wool Runner Rug",
    price: 427.14,
    comparePrice: null,
    off: null,
    img: "https://images.unsplash.com/photo-1600166898405-da9535204843?w=800&q=80",
    badge: "New",
    colors: [
      { hex: "#d4c5b0", name: "Natural", img: "https://images.unsplash.com/photo-1600166898405-da9535204843?w=800&q=80" },
      { hex: "#b8a88a", name: "Sand", img: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80" },
      { hex: "#8b7b6b", name: "Taupe", img: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80" },
      { hex: "#5e5548", name: "Walnut", img: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800&q=80" }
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
    comparePrice: null,
    off: null,
    img: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80",
    badge: "New",
    colors: [
      { hex: "#e8d8c8", name: "Cream", img: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80" },
      { hex: "#c4b5a5", name: "Oat", img: "https://images.unsplash.com/photo-1600166898405-da9535204843?w=800&q=80" },
      { hex: "#9b8b7a", name: "Stone", img: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80" },
      { hex: "#6b5d50", name: "Mocha", img: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80" }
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
    badge: "30% OFF",
    colors: [
      { hex: "#c9b8a8", name: "Beige", img: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80" },
      { hex: "#a89480", name: "Camel", img: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80" },
      { hex: "#7d6b5a", name: "Cocoa", img: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80" },
      { hex: "#4d4038", name: "Espresso", img: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800&q=80" }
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
    badge: "30% OFF",
    colors: [
      { hex: "#d9c8b0", name: "Wheat", img: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800&q=80" },
      { hex: "#b89f80", name: "Honey", img: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80" },
      { hex: "#8a6f50", name: "Chestnut", img: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80" },
      { hex: "#5a4a3a", name: "Dark Oak", img: "https://images.unsplash.com/photo-1600166898405-da9535204843?w=800&q=80" }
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
    badge: "30% OFF",
    colors: [
      { hex: "#e8dcc8", name: "Ivory", img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80" },
      { hex: "#d4c4b0", name: "Linen", img: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80" },
      { hex: "#b8a898", name: "Flax", img: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80" },
      { hex: "#9c8878", name: "Dune", img: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80" }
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
    comparePrice: null,
    off: null,
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    badge: "Round",
    colors: [
      { hex: "#b8a0c0", name: "Lavender", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80" },
      { hex: "#9a80a0", name: "Mauve", img: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80" },
      { hex: "#7a6080", name: "Plum", img: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800&q=80" },
      { hex: "#5a4060", name: "Deep Purple", img: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80" }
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
    badge: "20% OFF",
    colors: [
      { hex: "#c9a86a", name: "Gold", img: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80" },
      { hex: "#a88450", name: "Amber", img: "https://images.unsplash.com/photo-1600166898405-da9535204843?w=800&q=80" },
      { hex: "#7a6038", name: "Bronze", img: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800&q=80" },
      { hex: "#4a3820", name: "Copper", img: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80" }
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
    badge: "30% OFF",
    colors: [
      { hex: "#4a4a4a", name: "Charcoal", img: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80" },
      { hex: "#6b6b6b", name: "Slate", img: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80" },
      { hex: "#8b8b8b", name: "Ash", img: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80" },
      { hex: "#a8a8a8", name: "Pewter", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80" }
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
    badge: "30% OFF",
    colors: [
      { hex: "#d4a878", name: "Wheat", img: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800&q=80" },
      { hex: "#b88858", name: "Honey", img: "https://images.unsplash.com/photo-1600166898405-da9535204843?w=800&q=80" },
      { hex: "#a07048", name: "Chestnut", img: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800&q=80" },
      { hex: "#806038", name: "Dark Oak", img: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80" }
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
    badge: "20% OFF",
    colors: [
      { hex: "#2e2e2e", name: "Black", img: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80" },
      { hex: "#4a4a4a", name: "Charcoal", img: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80" },
      { hex: "#6b6b6b", name: "Slate", img: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80" },
      { hex: "#9b9b9b", name: "Ash", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80" }
    ],
    category: "Rugs & flooring",
    description: "A striking zebra print hair-on-hide rug. The natural black and white contrast makes it a perfect focal point for modern interiors.",
    shipping: "Free shipping over $100",
    stripeLink: "#"
  },
  // --- FURNISHINGS & DECOR ---
  {
    id: "f1",
    brand: "Majestic",
    name: "Illuminated Ensemble: 4 garlands + 6 Lighted Ornaments + Remote + 10 ball ornaments",
    price: 399.99,
    comparePrice: 499.99,
    off: "20% OFF",
    img: "https://images.unsplash.com/photo-1512389142860-9c449e58a543?w=800&q=80",
    badge: "20% OFF",
    colors: [
      { hex: "#d4a830", name: "Gold", img: "https://images.unsplash.com/photo-1512389142860-9c449e58a543?w=800&q=80" },
      { hex: "#c89828", name: "Amber", img: "https://images.unsplash.com/photo-1602928321679-560bb453f190?w=800&q=80" },
      { hex: "#a87818", name: "Bronze", img: "https://images.unsplash.com/photo-1543589077-47d81606c1bf?w=800&q=80" },
      { hex: "#885810", name: "Copper", img: "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=800&q=80" }
    ],
    category: "Furnishings & decor",
    description: "Complete your holiday decor with this comprehensive illuminated ensemble. Includes garlands, ornaments, and a remote for easy control.",
    shipping: "Ships in 5–7 business days · Final Sale",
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
    badge: "7% OFF",
    colors: [
      { hex: "#5a7a5a", name: "Pine", img: "https://images.unsplash.com/photo-1602928321679-560bb453f190?w=800&q=80" },
      { hex: "#3a5a3a", name: "Forest", img: "https://images.unsplash.com/photo-1512389142860-9c449e58a543?w=800&q=80" },
      { hex: "#2a4a2a", name: "Evergreen", img: "https://images.unsplash.com/photo-1543589077-47d81606c1bf?w=800&q=80" },
      { hex: "#1a3a1a", name: "Deep Green", img: "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=800&q=80" }
    ],
    category: "Furnishings & decor",
    description: "A beautiful bundle featuring Norfolk pine sprays paired with a brown line vase. Brings a touch of nature indoors.",
    shipping: "14-day return for refund or store credit",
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
    badge: "20% OFF",
    colors: [
      { hex: "#8b2020", name: "Cranberry", img: "https://images.unsplash.com/photo-1543589077-47d81606c1bf?w=800&q=80" },
      { hex: "#6b1818", name: "Merlot", img: "https://images.unsplash.com/photo-1602928321679-560bb453f190?w=800&q=80" },
      { hex: "#4b1010", name: "Burgundy", img: "https://images.unsplash.com/photo-1512389142860-9c449e58a543?w=800&q=80" },
      { hex: "#3b0808", name: "Maroon", img: "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=800&q=80" }
    ],
    category: "Furnishings & decor",
    description: "A rich, festive ensemble featuring deep cranberry tones. Perfect for creating a warm, traditional holiday atmosphere.",
    shipping: "Ships in 5–7 business days · Final Sale",
    stripeLink: "#"
  },
  {
    id: "f4",
    brand: "Glass",
    name: "Square Glass Hurricanes with Antique Brass Base, Set of 2",
    price: 189.99,
    comparePrice: null,
    off: null,
    img: "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=800&q=80",
    badge: "Set of 2",
    colors: [
      { hex: "#c8a878", name: "Brass", img: "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=800&q=80" },
      { hex: "#a88858", name: "Antique Gold", img: "https://images.unsplash.com/photo-1602928321679-560bb453f190?w=800&q=80" },
      { hex: "#886838", name: "Bronze", img: "https://images.unsplash.com/photo-1543589077-47d81606c1bf?w=800&q=80" },
      { hex: "#685018", name: "Copper", img: "https://images.unsplash.com/photo-1512389142860-9c449e58a543?w=800&q=80" }
    ],
    category: "Furnishings & decor",
    description: "Elegant square glass hurricanes with antique brass bases. Ideal for pillar candles, adding a warm glow to your table or mantle.",
    shipping: "14-day return for refund or store credit",
    stripeLink: "#"
  },
  {
    id: "f5",
    brand: "Candle",
    name: "Rechargeable Flameless Votive Candle Set of 4",
    price: 99.99,
    comparePrice: null,
    off: null,
    img: "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=800&q=80",
    badge: "Set of 4",
    colors: [
      { hex: "#f0e8d8", name: "White", img: "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=800&q=80" },
      { hex: "#e0d8c8", name: "Alabaster", img: "https://images.unsplash.com/photo-1602928321679-560bb453f190?w=800&q=80" },
      { hex: "#d0c8b8", name: "Bone", img: "https://images.unsplash.com/photo-1543589077-47d81606c1bf?w=800&q=80" },
      { hex: "#c0b8a8", name: "Parchment", img: "https://images.unsplash.com/photo-1512389142860-9c449e58a543?w=800&q=80" }
    ],
    category: "Furnishings & decor",
    description: "Enjoy the ambiance of candlelight without the worry. These rechargeable flameless votives are perfect for shelves, mantels, or dining tables.",
    shipping: "14-day return for refund or store credit",
    stripeLink: "#"
  },
  {
    id: "f6",
    brand: "Hurricane",
    name: "Hurricane Candle Holders: 3 sizes — Sold Individually",
    price: 129.99,
    comparePrice: null,
    off: null,
    img: "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=800&q=80",
    badge: "3 sizes",
    colors: [
      { hex: "#b8a888", name: "Natural", img: "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=800&q=80" },
      { hex: "#a89878", name: "Sand", img: "https://images.unsplash.com/photo-1602928321679-560bb453f190?w=800&q=80" },
      { hex: "#988868", name: "Taupe", img: "https://images.unsplash.com/photo-1543589077-47d81606c1bf?w=800&q=80" },
      { hex: "#887858", name: "Walnut", img: "https://images.unsplash.com/photo-1512389142860-9c449e58a543?w=800&q=80" }
    ],
    category: "Furnishings & decor",
    description: "Classic hurricane candle holders available in three sizes. Sold individually, they are perfect for mixing and matching.",
    shipping: "Longer shipping time: 5–7 days",
    stripeLink: "#"
  },
  // --- HOME CAPES ---
  {
    id: "h1",
    brand: "Four Hands",
    name: "Matthes Reclaimed Pine Console Table — Aged Black Pine",
    price: 719.20,
    comparePrice: 899.00,
    off: "20% OFF",
    img: "https://images.unsplash.com/photo-1532372320572-cda25653a694?w=800&q=80",
    badge: "20% OFF",
    colors: [
      { hex: "#2e2e2e", name: "Black Pine", img: "https://images.unsplash.com/photo-1532372320572-cda25653a694?w=800&q=80" },
      { hex: "#4a4a4a", name: "Charcoal", img: "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=800&q=80" },
      { hex: "#6b6b6b", name: "Slate", img: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80" },
      { hex: "#8b8b8b", name: "Ash", img: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&q=80" }
    ],
    category: "Home capes · Four Hands",
    description: "Crafted from reclaimed pine, this console table features a distressed finish that adds character to any entryway or living room.",
    shipping: "Free shipping over $100 · White glove over $2,000",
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
    badge: "20% OFF",
    colors: [
      { hex: "#c8b8a8", name: "Taupe", img: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&q=80" },
      { hex: "#b8a898", name: "Oat", img: "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=800&q=80" },
      { hex: "#a89888", name: "Stone", img: "https://images.unsplash.com/photo-1532372320572-cda25653a694?w=800&q=80" },
      { hex: "#988878", name: "Mocha", img: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80" }
    ],
    category: "Home capes · Four Hands",
    description: "Upholstered in luxurious taupe shearling, the Julius swivel chair offers both comfort and style. A perfect accent piece for a modern living room.",
    shipping: "Free shipping over $100 · White glove over $2,000",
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
    badge: "20% OFF",
    colors: [
      { hex: "#3a3a3a", name: "Iron", img: "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=800&q=80" },
      { hex: "#4a4a4a", name: "Charcoal", img: "https://images.unsplash.com/photo-1532372320572-cda25653a694?w=800&q=80" },
      { hex: "#5a5a5a", name: "Slate", img: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80" },
      { hex: "#6a6a6a", name: "Ash", img: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&q=80" }
    ],
    category: "Home capes · Four Hands",
    description: "A robust coffee table with a distressed iron finish. Its industrial aesthetic makes it a standout piece in any loft or living space.",
    shipping: "Free shipping over $100 · White glove over $2,000",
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
    badge: "20% OFF",
    colors: [
      { hex: "#2a2a2a", name: "Matte Black", img: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80" },
      { hex: "#3a3a3a", name: "Drifted Oak", img: "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=800&q=80" },
      { hex: "#4a4a4a", name: "Charcoal", img: "https://images.unsplash.com/photo-1532372320572-cda25653a694?w=800&q=80" },
      { hex: "#5a5a5a", name: "Slate", img: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&q=80" }
    ],
    category: "Home capes · Four Hands",
    description: "A stunning cabinet featuring a drifted matte black finish with drifted oak accents. Offers ample storage with a sophisticated, moody look.",
    shipping: "Free shipping over $100 · White glove over $2,000",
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
    badge: "20% OFF",
    colors: [
      { hex: "#8b6b4a", name: "Wormwood", img: "https://images.unsplash.com/photo-1532372320572-cda25653a694?w=800&q=80" },
      { hex: "#7a5a3a", name: "Rustic Oak", img: "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=800&q=80" },
      { hex: "#6a4a2a", name: "Chestnut", img: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80" },
      { hex: "#5a3a1a", name: "Dark Oak", img: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&q=80" }
    ],
    category: "Home capes · Four Hands",
    description: "The Abaso coffee table showcases the natural beauty of rustic wormwood oak. Its clean lines and warm tones make it a versatile centerpiece.",
    shipping: "Free shipping over $100 · White glove over $2,000",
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
    badge: "20% OFF",
    colors: [
      { hex: "#d4c4b0", name: "Palermo Drift", img: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&q=80" },
      { hex: "#c4b4a0", name: "Linen", img: "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=800&q=80" },
      { hex: "#b4a490", name: "Flax", img: "https://images.unsplash.com/photo-1532372320572-cda25653a694?w=800&q=80" },
      { hex: "#a49480", name: "Dune", img: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80" }
    ],
    category: "Home capes · Four Hands",
    description: "With its Palermo Drift upholstery, the Augustine swivel chair offers a relaxed, contemporary feel. Perfect for open-concept living areas.",
    shipping: "Free shipping over $100 · White glove over $2,000",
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
    badge: "20% OFF",
    colors: [
      { hex: "#4a3a2a", name: "Brown", img: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80" },
      { hex: "#3a2a1a", name: "Dark Brown", img: "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=800&q=80" },
      { hex: "#2a1a0a", name: "Espresso", img: "https://images.unsplash.com/photo-1532372320572-cda25653a694?w=800&q=80" },
      { hex: "#1a0a00", name: "Ebony", img: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&q=80" }
    ],
    category: "Home capes · Four Hands",
    description: "A substantial media console that combines form and function. Features ample storage for media components and a striking silhouette.",
    shipping: "Free shipping over $100 · White glove over $2,000",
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
    badge: "20% OFF",
    colors: [
      { hex: "#6b5a4a", name: "Walnut", img: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80" },
      { hex: "#5b4a3a", name: "Mocha", img: "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=800&q=80" },
      { hex: "#4b3a2a", name: "Cocoa", img: "https://images.unsplash.com/photo-1532372320572-cda25653a694?w=800&q=80" },
      { hex: "#3b2a1a", name: "Espresso", img: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&q=80" }
    ],
    category: "Home capes · Four Hands",
    description: "The Leo dresser offers generous storage with six spacious drawers. Its warm wood tones and clean design make it a bedroom staple.",
    shipping: "Free shipping over $100 · White glove over $2,000",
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
    badge: "20% OFF",
    colors: [
      { hex: "#c8b8a0", name: "Natural", img: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&q=80" },
      { hex: "#b8a890", name: "Sand", img: "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=800&q=80" },
      { hex: "#a89880", name: "Taupe", img: "https://images.unsplash.com/photo-1532372320572-cda25653a694?w=800&q=80" },
      { hex: "#988870", name: "Mocha", img: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80" }
    ],
    category: "Home capes · Four Hands",
    description: "The Rothler dining chair combines a sleek profile with comfortable seating. A versatile addition to any dining room table.",
    shipping: "Free shipping over $100 · White glove over $2,000",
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
    badge: "20% OFF",
    colors: [
      { hex: "#e0d8c8", name: "Knoll Natural", img: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&q=80" },
      { hex: "#d0c8b8", name: "Ivory", img: "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=800&q=80" },
      { hex: "#c0b8a8", name: "Linen", img: "https://images.unsplash.com/photo-1532372320572-cda25653a694?w=800&q=80" },
      { hex: "#b0a898", name: "Flax", img: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80" }
    ],
    category: "Home capes · Four Hands",
    description: "The Aurora swivel chair in Knoll Natural fabric is a timeless piece. Its neutral tone and comfortable design make it a favorite for any room.",
    shipping: "Free shipping over $100 · White glove over $2,000",
    stripeLink: "#"
  }
];
