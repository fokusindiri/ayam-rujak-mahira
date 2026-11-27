
import TestimonialSlider from "@/components/home/TestimonialSlider";
import { cacheLife } from "next/cache";
import { business } from "@/config/business";
import { products } from "@/data/products";
import Link from "next/link";
import {
  ArrowRight,
  ShoppingBag,
  ShieldCheck,
  Truck,
  Headphones,
  Star,
} from "lucide-react";

async function getCurrentYear() {
  "use cache";
  cacheLife("max");

  return new Date().getFullYear();
}

const benefits = [
  {
    icon: ShieldCheck,
    title: "Produk Berkualitas",
    description: "Pilihan produk berkualitas untuk kebutuhanmu.",
  },
  {
    icon: Truck,
    title: "Pengiriman Aman",
    description: "Pesanan diproses dengan aman dan teliti.",
  },
  {
    icon: Headphones,
    title: "Layanan Ramah",
    description: "Kami siap membantu setiap kebutuhanmu.",
  },
];

const formatPrice = (price: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(price);

export default async function Home() {
  const currentYear = await getCurrentYear();

  const featuredProducts = products.filter(
    (product) =>
      product.featured && product.status !== "inactive"
  );

  return (
    <main className="min-h-screen bg-white text-slate-800">

      {/* Hero */}
      <section className="bg-[#FFF9EF]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-24">

          <div>
            <span className="mb-6 inline-block rounded-full bg-[#F5EBDD] px-4 py-2 text-sm font-semibold text-[#8F251D]">
              Cita Rasa Khas Jawa Timur
            </span>

            <h1 className="max-w-xl text-4xl font-bold leading-tight tracking-tight text-[#8F251D] md:text-6xl">
              {business.tagline}
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-8 text-[#66564B]">
              {business.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/products"
                className="flex items-center gap-2 rounded-full bg-[#8F251D] px-7 py-4 font-semibold text-white transition hover:opacity-90"
              >
                Lihat Menu
                <ArrowRight size={18} />
              </Link>

              <Link
                href="/about"
                className="rounded-full border border-[#8F251D] bg-white px-7 py-4 font-semibold text-[#8F251D] transition hover:bg-[#F5EBDD]"
              >
                Tentang Kami
              </Link>
            </div>
          </div>

          {/* Banner Bisnis */}
          <div className="overflow-hidden rounded-3xl bg-[#F5EBDD] shadow-sm">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/banner-mahira.jpg"
              alt="Ayam Rujak Mahira"
              className="h-full min-h-[280px] w-full object-cover md:min-h-[420px]"
            />
          </div>

        </div>
      </section>

      {/* Benefits */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-10 md:grid-cols-3">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <div key={benefit.title} className="flex gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-light text-brand">
                  <Icon size={26} />
                </div>

                <div>
                  <h3 className="font-bold text-slate-900">
                    {benefit.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    {benefit.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-6">

          <div className="mb-10 flex items-end justify-between">
            <div>
              <p className="font-semibold text-brand">
                Pilihan Kami
              </p>

              <h2 className="mt-2 text-3xl font-bold text-slate-900 md:text-4xl">
                Produk Unggulan
              </h2>
            </div>

            <Link
              href="/products"
              className="hidden items-center gap-2 font-semibold text-brand sm:flex"
            >
              Lihat Semua
              <ArrowRight size={18} />
            </Link>
          </div>

          {featuredProducts.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featuredProducts.slice(0, 6).map((product) => (
                <div
                  key={product.id}
                  className="overflow-hidden rounded-2xl border border-slate-100 bg-white transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <Link
                    href={`/products/${product.slug}`}
                    className="block"
                  >
                    <div className="relative aspect-square bg-slate-100">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full object-cover"
                      />

                      {product.status === "out_of_stock" && (
                        <span className="absolute left-4 top-4 rounded-full bg-slate-900/80 px-3 py-2 text-xs font-semibold text-white">
                          Stok Habis
                        </span>
                      )}
                    </div>

                    <div className="p-6">
                      <p className="text-sm text-slate-500">
                        {product.category}
                      </p>

                      <h3 className="mt-2 font-bold text-slate-900">
                        {product.name}
                      </h3>

                      <p className="mt-3 text-lg font-bold text-brand">
                        {formatPrice(product.price)}
                      </p>

                      <span className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-brand-light py-3 font-semibold text-brand transition hover:opacity-80">
                        Lihat Produk
                        <ArrowRight size={17} />
                      </span>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl bg-white px-6 py-16 text-center">
              <ShoppingBag
                className="mx-auto text-slate-300"
                size={48}
              />

              <p className="mt-4 font-semibold text-slate-700">
                Produk unggulan belum tersedia.
              </p>

              <p className="mt-2 text-sm text-slate-500">
                Silakan kembali lagi nanti.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="rounded-3xl bg-brand px-8 py-16 text-center text-white md:px-16">

          <h2 className="text-3xl font-bold md:text-4xl">
            Siap Menemukan Produk Favoritmu?
          </h2>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-white/80">
            Jelajahi koleksi produk kami dan temukan pilihan yang sesuai
            dengan kebutuhanmu.
          </p>

          <Link
            href="/products"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 font-semibold text-brand-dark transition hover:opacity-90"
          >
            Mulai Belanja
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Testimonials */}
      <TestimonialSlider />

      {/* Footer */}
      <footer className="border-t border-slate-100 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-6 py-10 sm:flex-row">

          <div>
            <p className="text-xl font-bold text-brand">
              {business.name}
            </p>

            <p className="mt-2 text-sm text-slate-500">
              {business.tagline}
            </p>
          </div>

          <p className="text-sm text-slate-500">
            © {currentYear} {business.name}. All rights reserved.
          </p>

        </div>
      </footer>

    </main>
  );
}
