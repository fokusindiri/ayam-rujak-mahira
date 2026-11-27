
import { business } from "@/config/business";
import {
  MessageCircle,
  MapPin,
  Mail,
  Clock,
  ExternalLink,
} from "lucide-react";

type SocialPlatform = "instagram" | "facebook" | "tiktok";

function getSocialProfile(platform: SocialPlatform, value: string) {
  const input = value.trim();

  if (!input) return null;

  const domains: Record<SocialPlatform, string> = {
    instagram: "https://www.instagram.com/",
    facebook: "https://www.facebook.com/",
    tiktok: "https://www.tiktok.com/@",
  };

  let url = input;

  if (!/^https?:\/\//i.test(url)) {
    const username = url.replace(/^@/, "").replace(/^\/+|\/+$/g, "");
    url = domains[platform] + username;
  }

  try {
    const parsedUrl = new URL(url);

    if (!["http:", "https:"].includes(parsedUrl.protocol)) {
      return null;
    }

    const segments = parsedUrl.pathname
      .split("/")
      .filter(Boolean);

    let username = segments[0] || "";

    if (platform === "tiktok") {
      username = username.replace(/^@/, "");
    }

    if (!username) return null;

    return {
      url: parsedUrl.toString(),
      username: "@" + decodeURIComponent(username),
    };
  } catch {
    return null;
  }
}

function SocialLogo({ platform }: { platform: SocialPlatform }) {
  if (platform === "instagram") {
    return (
      <svg
        viewBox="0 0 24 24"
        className="h-6 w-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (platform === "facebook") {
    return (
      <svg
        viewBox="0 0 24 24"
        className="h-6 w-6"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M24 12a12 12 0 1 0-13.875 11.85v-8.38H7.078V12h3.047V9.356c0-3.007 1.792-4.668 4.532-4.668 1.312 0 2.686.234 2.686.234v2.953h-1.512c-1.49 0-1.954.925-1.954 1.874V12h3.328l-.532 3.47h-2.796v8.38A12.002 12.002 0 0 0 24 12" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      className="h-6 w-6"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.31V2h-3.48v13.67a2.89 2.89 0 0 1-2.89 2.89 2.89 2.89 0 1 1 2.89-2.89c0-.17-.02-.34-.05-.5v-3.55a6.37 6.37 0 1 0 3.53 5.68V9.38a8.27 8.27 0 0 0 4.84 1.56V7.46a4.85 4.85 0 0 1-1.07-.77Z" />
    </svg>
  );
}

export default function ContactPage() {
  const whatsappNumber = business.whatsapp.replace(/\D/g, "");

  const whatsappMessage = encodeURIComponent(
    "Halo " + business.name + ", saya ingin bertanya mengenai produk Anda."
  );

  const whatsappUrl = whatsappNumber
    ? "https://wa.me/" + whatsappNumber + "?text=" + whatsappMessage
    : "";

  const socialProfiles = [
    {
      platform: "instagram" as const,
      label: "Instagram",
      value: business.socialMedia.instagram,
    },
    {
      platform: "facebook" as const,
      label: "Facebook",
      value: business.socialMedia.facebook,
    },
    {
      platform: "tiktok" as const,
      label: "TikTok",
      value: business.socialMedia.tiktok,
    },
  ]
    .map((item) => ({
      ...item,
      profile: getSocialProfile(item.platform, item.value),
    }))
    .filter((item) => item.profile !== null);

  return (
    <main className="min-h-screen bg-white">
      <section className="bg-brand-light px-6 py-20">
        <div className="mx-auto max-w-4xl text-center">
          <p className="font-semibold text-brand">Hubungi Kami</p>

          <h1 className="mt-4 text-4xl font-bold text-slate-900 md:text-6xl">
            Kami Siap Membantu
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            Punya pertanyaan mengenai produk atau pesanan?
            Hubungi kami melalui informasi kontak berikut.
          </p>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Informasi Kontak
            </h2>

            <div className="mt-8 space-y-7">
              {whatsappUrl && (
                <div className="flex gap-4">
                  <MessageCircle className="text-brand" size={25} />
                  <div>
                    <h3 className="font-semibold">WhatsApp</h3>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-brand hover:underline"
                    >
                      Chat Sekarang
                    </a>
                  </div>
                </div>
              )}

              {business.email && (
                <div className="flex gap-4">
                  <Mail className="text-brand" size={25} />
                  <div>
                    <h3 className="font-semibold">Email</h3>
                    <a
                      href={"mailto:" + business.email}
                      className="text-sm text-brand hover:underline"
                    >
                      {business.email}
                    </a>
                  </div>
                </div>
              )}

              {business.address && (
                <div className="flex gap-4">
                  <MapPin className="text-brand" size={25} />
                  <div>
                    <h3 className="font-semibold">Alamat</h3>
                    <p className="text-sm text-slate-600">
                      {business.address}
                    </p>

                    {business.mapsUrl && (
                      <a
                        href={business.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1 text-sm text-brand"
                      >
                        Lihat Lokasi
                        <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>

            {socialProfiles.length > 0 && (
              <div className="mt-10 border-t border-slate-100 pt-8">
                <h3 className="font-semibold text-slate-900">
                  Media Sosial
                </h3>

                <div className="mt-5 space-y-3">
                  {socialProfiles.map((item) => (
                    <a
                      key={item.platform}
                      href={item.profile!.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-4 rounded-xl border border-slate-100 p-4 transition hover:border-brand hover:bg-brand-light"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700 transition group-hover:bg-white group-hover:text-brand">
                        <SocialLogo platform={item.platform} />
                      </span>

                      <span className="min-w-0 flex-1">
                        <span className="block font-semibold text-slate-900">
                          {item.label}
                        </span>
                        <span className="block truncate text-sm text-slate-500">
                          {item.profile!.username}
                        </span>
                      </span>

                      <ExternalLink
                        size={17}
                        className="shrink-0 text-slate-400 transition group-hover:text-brand"
                      />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="rounded-3xl bg-slate-50 p-8 md:p-10">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-light text-brand">
              <Clock size={27} />
            </div>

            <h2 className="mt-6 text-2xl font-bold text-slate-900">
              Jam Operasional
            </h2>

            <p className="mt-3 text-slate-600">
              Jadwal operasional layanan kami.
            </p>

            <div className="mt-8 divide-y divide-slate-200">
              {business.operatingHours.map((schedule) => (
                <div
                  key={schedule.day}
                  className="flex justify-between gap-4 py-4"
                >
                  <span className="font-medium text-slate-700">
                    {schedule.day}
                  </span>
                  <span className="text-sm text-slate-600">
                    {schedule.hours}
                  </span>
                </div>
              ))}
            </div>

            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-6 py-4 font-semibold text-white hover:opacity-90"
              >
                <MessageCircle size={19} />
                Hubungi Kami
              </a>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
