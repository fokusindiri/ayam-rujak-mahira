
import type { Product } from "@/types";

export const products: Product[] = [
  {
    id: "PRD001",
    name: "Produk Unggulan 01",
    slug: "produk-unggulan-01",
    price: 75000,
    image: "/images/products/product-01.jpg",
    images: [
      "/images/products/product-01.jpg",
      "/images/products/product-01-2.jpg",
      "/images/products/product-01-3.jpg",
    ],
    category: "Produk Pilihan",
    description: "Produk berkualitas untuk kebutuhan sehari-hari.",
    status: "available",
    featured: true,
  },
  {
    id: "PRD002",
    name: "Produk Unggulan 02",
    slug: "produk-unggulan-02",
    price: 95000,
    image: "/images/products/product-02.jpg",
    images: [
      "/images/products/product-02.jpg",
      "/images/products/product-02-2.jpg",
    ],
    category: "Produk Pilihan",
    description: "Pilihan produk dengan kualitas terbaik.",
    status: "available",
    featured: true,
  },

  {
    id: "PRD003",
    name: "Otak-Otak Bandeng",
    slug: "otak-otak-bandeng",
    price: 80000,
    image: "/images/products/otak-otak-bandeng.jpg",
    images: [
      "/images/products/otak-otak-bandeng.jpg",
    ],
    category: "Makanan Siap Saji / Frozen",
    description:
      "Otak-Otak Bandeng merupakan olahan khas dari Ayam Rujak Mahira dengan cita rasa tradisional yang lezat. Tersedia untuk dinikmati sebagai hidangan siap saji maupun frozen.",
    status: "available",
    featured: true,
  },
  {
    id: "PRD004",
    name: "Ayam Rujak Mahira",
    slug: "ayam-rujak-mahira",
    price: 90000,
    image: "/images/products/ayam-rujak-mahira.jpg",
    images: [
      "/images/products/ayam-rujak-mahira.jpg",
    ],
    category: "Makanan Siap Saji / Frozen",
    description:
      "Ayam Rujak Mahira menghadirkan cita rasa khas Jawa Timur dengan resep keluarga dari Surabaya. Tersedia dalam pilihan siap saji maupun frozen. Harga Rp90.000 per ekor.",
    status: "available",
    featured: true,
  },
];
