
export type ProductStatus =
  | "available"
  | "out_of_stock"
  | "inactive";

export interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;

  // Foto utama produk
  image: string;

  // Kumpulan foto untuk galeri produk
  images: string[];

  category: string;
  description: string;

  // Status ketersediaan produk
  status: ProductStatus;

  featured: boolean;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  message: string;
  rating: number;
}
