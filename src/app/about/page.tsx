
import Link from "next/link";
import { business } from "@/config/business";
import {
  ArrowRight,
  ShieldCheck,
  HeartHandshake,
  Award,
} from "lucide-react";

const values = [
  {
    icon: ShieldCheck,
    title: "Kualitas Produk",
    description:
      "Kami berkomitmen menghadirkan pilihan produk yang berkualitas untuk pelanggan.",
  },
  {
    icon: HeartHandshake,
    title: "Pelayanan Ramah",
    description:
      "Kami mengutamakan pelayanan yang ramah dan membantu setiap pelanggan.",
  },
  {
    icon: Award,
    title: "Kepuasan Pelanggan",
    description:
      "Kepuasan pelanggan menjadi salah satu prioritas dalam setiap layanan kami.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      <section className="bg-brand-light px-6 py-20 md:py-28">
        <div className="mx-auto max-w-4xl text-center">
          <p className="font-semibold text-brand">Tentang Kami</p>

          <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-900 md:text-6xl">
            Mengenal {business.name}
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            {business.tagline}
          </p>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-center">
          <div className="flex min-h-[300px] items-center justify-center rounded-3xl bg-slate-100 p-10">
            <div className="text-center">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-brand text-3xl font-bold text-white">
                {business.name.charAt(0)}
              </div>

              <p className="mt-5 font-semibold text-slate-700">
                {business.name}
              </p>
            </div>
          </div>

          <div>
            <p className="font-semibold text-brand">Cerita Kami</p>

            <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
              Lebih Dekat dengan Pelanggan
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              {business.description}
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              Kami ingin memberikan pengalaman berbelanja yang mudah,
              nyaman, dan menyenangkan. Melalui toko online ini,
              pelanggan dapat mengenal produk kami dan melakukan
              pemesanan dengan lebih praktis.
            </p>

            <Link
              href="/products"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 font-semibold text-white transition hover:opacity-90"
            >
              Jelajahi Produk <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="font-semibold text-brand">Nilai Kami</p>

            <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
              Apa yang Kami Utamakan?
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {values.map((value) => {
              const Icon = value.icon;

              return (
                <div
                  key={value.title}
                  className="rounded-2xl border border-slate-100 bg-white p-8"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-light text-brand">
                    <Icon size={27} />
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-slate-900">
                    {value.title}
                  </h3>

                  <p className="mt-3 leading-7 text-slate-600">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {business.address && (
        <section className="px-6 py-16">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-2xl font-bold text-slate-900">
              Lokasi Kami
            </h2>

            <p className="mt-3 text-slate-600">
              {business.address}
            </p>
          </div>
        </section>
      )}
    </main>
  );
}
