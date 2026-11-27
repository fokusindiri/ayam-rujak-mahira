
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  MessageCircle,
  ShoppingBag,
} from "lucide-react";

import { useCart } from "@/components/cart/CartProvider";
import { products } from "@/data/products";
import { createWhatsAppOrder } from "@/lib/whatsapp";

const formatPrice = (price: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(price);

export default function CheckoutPage() {
  const { items } = useCart();

  const [deliveryMethod, setDeliveryMethod] =
    useState("Diantar ke alamat");

  const [error, setError] = useState("");

  const cartProducts = items.flatMap((item) => {
    const product = products.find(
      (product) => product.id === item.productId
    );

    if (!product) return [];

    return [{
      ...product,
      quantity: item.quantity,
      subtotal: product.price * item.quantity,
    }];
  });

  const totalPrice = cartProducts.reduce(
    (total, item) => total + item.subtotal,
    0
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    const formData = new FormData(event.currentTarget);

    const customer = {
      name: String(formData.get("name") || "").trim(),
      phone: String(formData.get("phone") || "").trim(),
      address: String(formData.get("address") || "").trim(),
      deliveryMethod,
      notes: String(formData.get("notes") || "").trim(),
    };

    if (cartProducts.length === 0) {
      setError("Keranjang belanja masih kosong.");
      return;
    }

    if (!customer.name || !customer.phone) {
      setError("Mohon lengkapi nama dan nomor WhatsApp.");
      return;
    }

    if (
      deliveryMethod === "Diantar ke alamat" &&
      !customer.address
    ) {
      setError("Mohon masukkan alamat pengiriman.");
      return;
    }

    try {
      const whatsappUrl = createWhatsAppOrder(
        customer,
        items
      );

      window.location.href = whatsappUrl;
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Terjadi kesalahan saat membuat pesanan."
      );
    }
  };

  if (cartProducts.length === 0) {
    return (
      <main className="min-h-screen bg-slate-50 px-6 py-20">
        <div className="mx-auto max-w-lg rounded-2xl bg-white p-10 text-center">
          <ShoppingBag
            size={52}
            className="mx-auto text-slate-300"
          />

          <h1 className="mt-5 text-2xl font-bold text-slate-900">
            Keranjang Masih Kosong
          </h1>

          <p className="mt-3 text-slate-500">
            Tambahkan produk terlebih dahulu sebelum checkout.
          </p>

          <Link
            href="/products"
            className="mt-6 inline-flex rounded-xl bg-brand px-6 py-3 font-semibold text-white"
          >
            Mulai Belanja
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-12">
      <div className="mx-auto max-w-6xl">

        <Link
          href="/cart"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-brand"
        >
          <ArrowLeft size={18} />
          Kembali ke Keranjang
        </Link>

        <h1 className="text-3xl font-bold text-slate-900">
          Checkout
        </h1>

        <p className="mt-2 text-slate-500">
          Lengkapi informasi untuk melanjutkan pesanan.
        </p>

        <div className="mt-10 grid gap-8 lg:grid-cols-3">

          <form
            onSubmit={handleSubmit}
            className="space-y-6 rounded-2xl border border-slate-100 bg-white p-6 lg:col-span-2"
          >
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Informasi Pelanggan
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Masukkan informasi kontak yang bisa dihubungi.
              </p>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Nama Lengkap *
              </label>
              <input
                type="text"
                name="name"
                required
                placeholder="Masukkan nama lengkap"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-brand"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Nomor WhatsApp *
              </label>
              <input
                type="tel"
                name="phone"
                required
                placeholder="Contoh: 081234567890"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-brand"
              />
            </div>

            <div className="border-t border-slate-100 pt-6">
              <h2 className="text-xl font-bold text-slate-900">
                Metode Pengambilan
              </h2>

              <div className="mt-4 space-y-3">
                <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 p-4">
                  <input
                    type="radio"
                    name="deliveryMethod"
                    checked={deliveryMethod === "Diantar ke alamat"}
                    onChange={() =>
                      setDeliveryMethod("Diantar ke alamat")
                    }
                  />
                  <span className="text-sm font-medium text-slate-700">
                    Diantar ke alamat
                  </span>
                </label>

                <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 p-4">
                  <input
                    type="radio"
                    name="deliveryMethod"
                    checked={deliveryMethod === "Ambil di toko"}
                    onChange={() =>
                      setDeliveryMethod("Ambil di toko")
                    }
                  />
                  <span className="text-sm font-medium text-slate-700">
                    Ambil di toko
                  </span>
                </label>
              </div>
            </div>

            {deliveryMethod === "Diantar ke alamat" && (
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Alamat Pengiriman *
                </label>
                <textarea
                  name="address"
                  required
                  rows={4}
                  placeholder="Masukkan alamat lengkap, kecamatan, kota, dan kode pos."
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-brand"
                />
              </div>
            )}

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Catatan Pesanan
              </label>
              <textarea
                name="notes"
                rows={3}
                placeholder="Catatan tambahan (opsional)"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-brand"
              />
            </div>

            {error && (
              <p className="rounded-xl bg-red-50 p-4 text-sm text-red-600">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-6 py-4 font-semibold text-white transition hover:opacity-90"
            >
              <MessageCircle size={20} />
              Lanjutkan ke WhatsApp
            </button>

            <p className="text-center text-xs leading-5 text-slate-400">
              Pesanan belum dikonfirmasi sampai penjual menerima dan menyetujui detailnya melalui WhatsApp.
            </p>
          </form>

          <aside className="h-fit rounded-2xl border border-slate-100 bg-white p-6">
            <h2 className="text-xl font-bold text-slate-900">
              Ringkasan Pesanan
            </h2>

            <div className="mt-6 space-y-4">
              {cartProducts.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between gap-3 text-sm"
                >
                  <div>
                    <p className="font-medium text-slate-800">
                      {item.name}
                    </p>
                    <p className="mt-1 text-slate-500">
                      {item.quantity} x {formatPrice(item.price)}
                    </p>
                  </div>

                  <p className="font-semibold text-slate-800">
                    {formatPrice(item.subtotal)}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 border-t border-slate-100 pt-5">
              <div className="flex justify-between">
                <span className="font-semibold text-slate-900">
                  Total Belanja
                </span>
                <span className="text-lg font-bold text-brand">
                  {formatPrice(totalPrice)}
                </span>
              </div>

              <p className="mt-3 text-xs leading-5 text-slate-400">
                Ongkos kirim, jika ada, akan dikonfirmasi oleh penjual.
              </p>
            </div>
          </aside>

        </div>
      </div>
    </main>
  );
}
