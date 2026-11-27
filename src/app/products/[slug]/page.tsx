
import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { products } from "@/data/products";
import ProductDetails from "./ProductDetails";

type ProductDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

function ProductDetailsSkeleton() {
  return (
    <div className="grid animate-pulse gap-10 md:grid-cols-2">
      <div className="aspect-square rounded-3xl bg-slate-100" />

      <div className="flex flex-col justify-center gap-5">
        <div className="h-4 w-28 rounded bg-slate-200" />
        <div className="h-10 w-3/4 rounded bg-slate-200" />
        <div className="h-8 w-1/2 rounded bg-slate-200" />
        <div className="h-28 rounded bg-slate-100" />
        <div className="h-12 rounded-xl bg-slate-200" />
      </div>
    </div>
  );
}

export default function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  return (
    <main className="min-h-screen bg-white px-6 py-12">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/products"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-brand"
        >
          <ArrowLeft size={18} />
          Kembali ke Katalog
        </Link>

        <Suspense fallback={<ProductDetailsSkeleton />}>
          <ProductDetails params={params} />
        </Suspense>
      </div>
    </main>
  );
}
