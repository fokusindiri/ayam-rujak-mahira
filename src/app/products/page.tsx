
import AddToCartButton from "@/components/cart/AddToCartButton";
import Link from "next/link";
import {
  ArrowRight,
  ShoppingBag,
} from "lucide-react";
import { products } from "@/data/products";

const formatPrice = (price: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(price);

export default function ProductsPage() {
  // Tampilkan semua produk kecuali yang berstatus inactive
  const visibleProducts = products.filter(
    (product) => product.status !== "inactive"
  );

  const categories = [
    ...new Set(visibleProducts.map((product) => product.category)),
  ];

  return (
    <main className="min-h-screen bg-white">
      <section className="bg-brand-light px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <p className="font-semibold text-brand">Koleksi Kami</p>
          <h1 className="mt-3 text-4xl font-bold text-slate-900">
            Semua Produk
          </h1>
          <p className="mt-4 max-w-xl leading-7 text-slate-600">
            Temukan berbagai produk pilihan yang sesuai dengan kebutuhanmu.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Katalog Produk
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {visibleProducts.length} produk
            </p>
          </div>

          <Link
            href="/"
            className="text-sm font-semibold text-brand hover:underline"
          >
            Kembali ke Beranda
          </Link>
        </div>

        {categories.length > 0 && (
          <div className="mb-8 flex flex-wrap gap-2">
            {categories.map((category) => (
              <span
                key={category}
                className="rounded-full bg-slate-100 px-4 py-2 text-sm text-slate-600"
              >
                {category}
              </span>
            ))}
          </div>
        )}

        {visibleProducts.length > 0 ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
            {visibleProducts.map((product) => (
              <article
                key={product.id}
                className="overflow-hidden rounded-2xl border border-slate-100 bg-white transition hover:-translate-y-1 hover:shadow-lg"
              >
                <Link href={`/products/${product.slug}`}>
                  <div className="relative aspect-square bg-slate-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover"
                    />

                    {product.status === "out_of_stock" && (
                      <span className="absolute left-3 top-3 rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-600">
                        Stok Habis
                      </span>
                    )}
                  </div>

                  <div className="p-4 sm:p-5">
                    <p className="text-xs text-slate-500">
                      {product.category}
                    </p>

                    <h3 className="mt-2 line-clamp-2 font-semibold text-slate-900">
                      {product.name}
                    </h3>

                    <p className="mt-3 font-bold text-brand">
                      {formatPrice(product.price)}
                    </p>

                    <span className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-brand-light py-3 text-sm font-semibold text-brand">
                      Lihat Detail <ArrowRight size={16} />
                    </span>
                  </div>
                </Link>

                {product.status === "available" && (
                  <div className="px-4 pb-4 sm:px-5 sm:pb-5">
                    <AddToCartButton productId={product.id} />
                  </div>
                )}
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 py-20 text-center">
            <ShoppingBag
              className="mx-auto text-slate-300"
              size={48}
            />
            <h3 className="mt-4 font-semibold text-slate-800">
              Belum Ada Produk
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Produk akan segera tersedia.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}
