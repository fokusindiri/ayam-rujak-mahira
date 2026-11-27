
"use client";

import Link from "next/link";
import {
  ArrowLeft,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from "lucide-react";

import { useCart } from "./CartProvider";
import { products } from "@/data/products";

const formatPrice = (price: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(price);

export default function CartPage() {
  const {
    items,
    updateQuantity,
    removeFromCart,
    totalItems,
  } = useCart();

  const cartProducts = items
    .map((item) => {
      const product = products.find(
        (product) => product.id === item.productId
      );

      if (!product) return null;

      return {
        ...product,
        quantity: item.quantity,
        subtotal: product.price * item.quantity,
      };
    })
    .filter((item) => item !== null);

  const totalPrice = cartProducts.reduce(
    (total, item) => total + item.subtotal,
    0
  );

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-12">
      <div className="mx-auto max-w-6xl">

        <Link
          href="/products"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-brand"
        >
          <ArrowLeft size={18} />
          Kembali Belanja
        </Link>

        <h1 className="text-3xl font-bold text-slate-900">
          Keranjang Belanja
        </h1>

        <p className="mt-2 text-slate-500">
          {totalItems} produk dalam keranjangmu
        </p>

        {cartProducts.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-slate-200 bg-white px-6 py-20 text-center">
            <ShoppingBag
              size={56}
              className="mx-auto text-slate-300"
            />

            <h2 className="mt-5 text-xl font-bold text-slate-800">
              Keranjang Masih Kosong
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Yuk, temukan produk yang kamu butuhkan.
            </p>

            <Link
              href="/products"
              className="mt-6 inline-flex rounded-xl bg-brand px-6 py-3 font-semibold text-white hover:opacity-90"
            >
              Mulai Belanja
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid gap-8 lg:grid-cols-3">

            <div className="space-y-4 lg:col-span-2">
              {cartProducts.map((product) => (
                <article
                  key={product.id}
                  className="flex flex-col gap-4 rounded-2xl border border-slate-100 bg-white p-4 sm:flex-row sm:items-center"
                >
                  <div className="h-28 w-full shrink-0 overflow-hidden rounded-xl bg-slate-100 sm:w-28">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-slate-500">
                      {product.category}
                    </p>

                    <h3 className="mt-1 font-semibold text-slate-900">
                      {product.name}
                    </h3>

                    <p className="mt-2 font-bold text-brand">
                      {formatPrice(product.price)}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-4">
                      <div className="flex items-center rounded-lg border border-slate-200">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(
                              product.id,
                              product.quantity - 1
                            )
                          }
                          className="p-2 hover:bg-slate-100"
                          aria-label="Kurangi jumlah"
                        >
                          <Minus size={16} />
                        </button>

                        <span className="min-w-9 text-center text-sm font-semibold">
                          {product.quantity}
                        </span>

                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(
                              product.id,
                              product.quantity + 1
                            )
                          }
                          className="p-2 hover:bg-slate-100"
                          aria-label="Tambah jumlah"
                        >
                          <Plus size={16} />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          removeFromCart(product.id)
                        }
                        className="inline-flex items-center gap-1 text-sm text-red-500 hover:text-red-700"
                      >
                        <Trash2 size={16} />
                        Hapus
                      </button>
                    </div>
                  </div>

                  <div className="text-left sm:text-right">
                    <p className="text-xs text-slate-500">
                      Subtotal
                    </p>

                    <p className="mt-1 font-bold text-slate-900">
                      {formatPrice(product.subtotal)}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            <aside className="h-fit rounded-2xl border border-slate-100 bg-white p-6">
              <h2 className="text-lg font-bold text-slate-900">
                Ringkasan Pesanan
              </h2>

              <div className="mt-6 flex justify-between text-sm text-slate-500">
                <span>Total produk</span>
                <span>{totalItems} item</span>
              </div>

              <div className="mt-4 flex justify-between border-t border-slate-100 pt-4">
                <span className="font-semibold text-slate-900">
                  Total Belanja
                </span>

                <span className="text-lg font-bold text-brand">
                  {formatPrice(totalPrice)}
                </span>
              </div>

              <Link
                href="/checkout"
                className="mt-6 flex w-full items-center justify-center rounded-xl bg-brand px-5 py-4 font-semibold text-white hover:opacity-90"
              >
                Lanjut Checkout
              </Link>

              <p className="mt-4 text-center text-xs leading-5 text-slate-400">
                Ongkos kirim dan detail pesanan akan dikonfirmasi melalui WhatsApp.
              </p>
            </aside>

          </div>
        )}
      </div>
    </main>
  );
}
