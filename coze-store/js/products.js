/* CO-ZE INC — product catalog (static demo data) */

const PRODUCTS = [
  {
    id: "grid-ripstop-anorak",
    name: "Grid Ripstop Anorak",
    category: "Outerwear",
    price: 178,
    compareAt: null,
    badge: "New",
    rating: 4.8,
    reviews: 42,
    images: [
      "assets/products/anorak-olive.jpg",
    ],
    colors: [
      { name: "Olive Check", swatch: "#6b6a54" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "A boxy, storm-ready anorak cut from micro-grid ripstop with a fully adjustable hood and half-zip storm flap. Built for daily wear, styled for everything else.",
    details: [
      "Water-resistant micro-grid ripstop shell, brushed jersey lining",
      "Adjustable hood with dual toggle drawcords",
      "Zippered chest pocket, dual hand-warmer pockets",
      "Elasticated cuffs, drawcord hem",
      "Embroidered co-ze wordmark at chest",
    ],
    fit: "Relaxed, boxy fit. True to size — size down for a slimmer silhouette.",
    care: "Machine wash cold, tumble dry low. Do not iron print.",
  },
  {
    id: "ripstop-shell-jacket",
    name: "Ripstop Shell Jacket",
    category: "Outerwear",
    price: 168,
    compareAt: 198,
    badge: "Sale",
    rating: 4.9,
    reviews: 61,
    images: [
      "assets/products/shell-jacket-forest.jpg",
    ],
    colors: [
      { name: "Forest Green", swatch: "#20301f" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "Lightweight full-zip shell in a fine ripstop grid. Packable, breathable, and finished with a structured back storm flap and zip chest pocket.",
    details: [
      "Recycled ripstop nylon shell with DWR coating",
      "Full front zip, dual zippered hand pockets",
      "Structured back yoke with storm flap",
      "Adjustable hem drawcord with hook toggles",
      "co-ze wordmark embroidered at chest and back yoke",
    ],
    fit: "Regular, cropped-boxy fit. True to size.",
    care: "Machine wash cold, hang dry. Do not bleach.",
  },
  {
    id: "waffle-zip-hoodie",
    name: "Waffle Knit Zip Hoodie",
    category: "Fleece",
    price: 128,
    compareAt: null,
    badge: "New",
    rating: 4.7,
    reviews: 89,
    images: [
      "assets/products/waffle-hoodie-lavender.jpg",
      "assets/products/waffle-hoodie-colors.jpg",
    ],
    colors: [
      { name: "Lavender", swatch: "#a89fc4", image: "assets/products/waffle-hoodie-lavender.jpg" },
      { name: "Forest", swatch: "#243824", image: "assets/products/waffle-hoodie-colors.jpg" },
      { name: "Ash", swatch: "#c7c3b8", image: "assets/products/waffle-hoodie-colors.jpg" },
      { name: "Black", swatch: "#161616", image: "assets/products/waffle-hoodie-colors.jpg" },
    ],
    sizes: ["S", "M", "L", "XL"],
    description:
      "Heavyweight waffle-knit fleece with a bold puff-print logo, oversized hood, and red-tab metal zipper. Garment-washed for a broken-in, lived-in hand-feel.",
    details: [
      "13oz heavyweight waffle-knit cotton fleece, garment-dyed",
      "Oversized hood with contrast red zip pull",
      "Kangaroo pocket, ribbed cuffs and hem",
      "Puff-print co-ze logo at chest, 'inc.' at sleeve",
      "CO-ZE INC woven patch at inside collar",
    ],
    fit: "Oversized, boxy fit with dropped shoulders. Size down for a closer fit.",
    care: "Machine wash cold inside-out, tumble dry low.",
  },
  {
    id: "cropped-fleece-set",
    name: "Cropped Fleece Set",
    category: "Sets",
    price: 148,
    compareAt: null,
    badge: "Bestseller",
    rating: 4.9,
    reviews: 133,
    images: [
      "assets/products/fleece-set-ash.jpg",
    ],
    colors: [
      { name: "Ash Grey", swatch: "#c9c5bd" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "The set that started it all. A cropped crewneck and heavyweight sweatpant in brushed-back fleece, cut with curved seam panels for a shape that actually holds up.",
    details: [
      "400gsm brushed-back cotton-poly fleece",
      "Cropped crewneck with curved side seam panelling",
      "Elasticated, drawcord waistband on pant with side pockets",
      "Tapered leg with ribbed cuff",
      "Embroidered COZE logo at chest and hip",
    ],
    fit: "Cropped, relaxed fit top; relaxed tapered fit bottom. True to size.",
    care: "Machine wash cold, tumble dry low.",
  },
];

function getProduct(id) {
  return PRODUCTS.find((p) => p.id === id);
}

function formatPrice(n) {
  return "$" + n.toFixed(2).replace(/\.00$/, "");
}

function productPrimaryImage(product) {
  return product.images[0];
}
