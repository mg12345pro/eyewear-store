import { Product } from "@/types/product";

export const products: Product[] = [
  {
    id: "focus-one",
    slug: "focus-one",
    name: "Focus One",
    subtitle: "Daily adjustable-lens essential",
    description:
      "A lightweight frame with precision dials for smooth variable diopter adjustment. Focus One replaces multiple single-prescription readers with one pair that adapts through your day.",
    priceCents: 12900,
    diopterRange: "+0.50 to +3.00",
    features: [
      "Independent lens control for each eye",
      "Scratch-resistant coated polycarbonate lenses",
      "Featherweight frame for all-day comfort",
      "Travel case included",
    ],
    image: "/products/focus-one.jpg",
    gallery: [
      "/products/focus-one.jpg",
      "/products/adjusta-pro.jpg",
      "/products/traveler-flex.webp",
    ],
  },
  {
    id: "adjusta-pro-reader",
    slug: "adjusta-pro-reader",
    name: "Adjusta Pro Reader",
    subtitle: "Premium precision for long reading sessions",
    description:
      "Designed for professionals and avid readers who switch between print sizes. Adjusta Pro Reader delivers repeatable focus control and balanced optics across a broad variable diopter span.",
    priceCents: 17900,
    diopterRange: "+0.00 to +4.00",
    features: [
      "Wide-range diopter tuning dial",
      "Blue-light filtering lens treatment",
      "Premium acetate frame construction",
      "Microfiber sleeve and hard case",
    ],
    image: "/products/adjusta-pro.jpg",
    gallery: [
      "/products/adjusta-pro.jpg",
      "/products/focus-one.jpg",
      "/products/traveler-flex.webp",
    ],
  },
  {
    id: "traveler-flex",
    slug: "traveler-flex",
    name: "Traveler Flex",
    subtitle: "One-pair-fits-many for life on the move",
    description:
      "Built for flights, trains, and changing light, Traveler Flex combines compact durability with responsive adjustable optics. Ideal for shared households and carry-on minimalists.",
    priceCents: 14900,
    diopterRange: "+0.50 to +3.50",
    features: [
      "Fold-flat hinges for compact packing",
      "Impact-tolerant frame architecture",
      "Fast dial-to-focus mechanics",
      "Universal fit nose pads",
    ],
    image: "/products/traveler-flex.webp",
    gallery: [
      "/products/traveler-flex.webp",
      "/products/focus-one.jpg",
      "/products/adjusta-pro.jpg",
    ],
  },
  {
    id: "clarity-studio",
    slug: "clarity-studio",
    name: "Clarity Studio",
    subtitle: "Modern style with adaptive optical comfort",
    description:
      "A refined, studio-inspired silhouette paired with dial-adjustable lenses. Clarity Studio keeps your focus sharp from laptop work to craft projects without swapping frames.",
    priceCents: 19900,
    diopterRange: "+0.25 to +3.75",
    features: [
      "Premium matte finish with soft-touch temples",
      "Low-distortion variable focus lens system",
      "Balanced frame geometry for long wear",
      "Signature premium packaging",
    ],
    image: "/products/adjusta-pro.jpg",
    gallery: [
      "/products/adjusta-pro.jpg",
      "/products/traveler-flex.webp",
      "/products/focus-one.jpg",
    ],
  },
];

export const getProductBySlug = (slug: string) =>
  products.find((product) => product.slug === slug);
