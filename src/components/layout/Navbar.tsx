
"use client";

import Link from "next/link";
import Image from "next/image";
import {
  ShoppingCart,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";

import { business } from "@/config/business";
import { useCart } from "@/components/cart/CartProvider";

const navigation = [
  { label: "Beranda", href: "/" },
  { label: "Produk", href: "/products" },
  { label: "Tentang Kami", href: "/about" },
  { label: "Kontak", href: "/contact" },
];

export default function Navbar() {
  const { totalItems } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 sm:py-4">

        {/* Logo dan Nama Bisnis */}
        <Link
          href="/"
          className="flex min-w-0 items-center gap-3"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-white">
            {business.logo ? (
              <Image
                src={business.logo}
                alt={`Logo ${business.name}`}
                fill
                priority
                sizes="56px"
                className="object-contain scale-125"
              />
            ) : (
              <span className="flex h-full w-full items-center justify-center text-xl font-bold text-brand">
                {business.name.charAt(0)}
              </span>
            )}
          </div>

          <span className="truncate text-base font-bold text-slate-900 sm:text-lg">
            {business.name}
          </span>
        </Link>

        {/* Navigasi Desktop */}
        <nav className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-600 transition hover:text-brand"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Keranjang dan Menu Mobile */}
        <div className="flex shrink-0 items-center gap-3">
          <Link
            href="/cart"
            className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-slate-700 transition hover:border-brand hover:text-brand"
            aria-label={`Keranjang, ${totalItems} item`}
          >
            <ShoppingCart size={21} />

            {totalItems > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand px-1 text-xs font-bold text-white">
                {totalItems > 99 ? "99+" : totalItems}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-slate-700 md:hidden"
            aria-label={mobileMenuOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X size={22} />
            ) : (
              <Menu size={22} />
            )}
          </button>
        </div>
      </div>

      {/* Navigasi Mobile */}
      {mobileMenuOpen && (
        <nav className="border-t border-slate-100 bg-white px-6 py-4 md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-4 py-3 text-sm font-medium text-slate-700 hover:bg-brand-light hover:text-brand"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
