
import AddToCartButton from "@/components/cart/AddToCartButton";
import { products } from "@/data/products";
import { notFound } from "next/navigation";
import { CheckCircle, XCircle } from "lucide-react";

type ProductDetailsProps = {
  params: Promise<{ slug: string }>;
};

const formatPrice = (price: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(price);

export default async function ProductDetails({
  params,
}: ProductDetailsProps) {
  const { slug } = await params;

  const product = products.find(
    (item) => item.slug === slug
  );

  if (!product || product.status === "inactive") {
    notFound();
  }

  const isAvailable = product.status === "available";

  return (
    <div className="grid gap-10 md:grid-cols-2">
      <div className="overflow-hidden rounded-3xl bg-slate-100">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.image}
          alt={product.name}
          className="aspect-square h-full w-full object-cover"
        />
      </div>

      <div className="flex flex-col justify-center">
        <p className="text-sm font-semibold text-brand">
          {product.category}
        </p>

        <h1 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
          {product.name}
        </h1>

        <p className="mt-5 text-2xl font-bold text-brand">
          {formatPrice(product.price)}
        </p>

        <div className="mt-6 border-y border-slate-100 py-6">
          <h2 className="font-semibold text-slate-900">
            Deskripsi Produk
          </h2>

          <p className="mt-3 leading-7 text-slate-600">
            {product.description}
          </p>
        </div>

        <div className="mt-6 flex items-center gap-2">
          {isAvailable ? (
            <CheckCircle
              size={19}
              className="text-green-600"
            />
          ) : (
            <XCircle
              size={19}
              className="text-red-500"
            />
          )}

          <span
            className={`text-sm font-medium ${
              isAvailable
                ? "text-green-600"
                : "text-red-500"
            }`}
          >
            {isAvailable
              ? "Produk tersedia"
              : "Stok habis"}
          </span>
        </div>

        <AddToCartButton
          productId={product.id}
          disabled={!isAvailable}
        />
      </div>
    </div>
  );
}
