import { SEOHead } from "@/components/SEOHead";
import {
  useActivePromos,
  useHeroSettings,
  useMediaUrl,
} from "@/hooks/useBackend";
import { formatDate } from "@/utils/formatters";
import { ChevronRight, Tag } from "lucide-react";
import React from "react";

function PromoStatusBadge({
  startDate,
  endDate,
}: { startDate: bigint; endDate: bigint }) {
  const now = Date.now();
  const start = Number(startDate);
  const end = Number(endDate);
  if (now < start)
    return (
      <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 font-semibold">
        Akan Datang
      </span>
    );
  if (now > end)
    return (
      <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 font-semibold">
        Berakhir
      </span>
    );
  return (
    <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 font-semibold">
      Aktif
    </span>
  );
}

function PromoCard({
  promo,
  idx,
}: {
  promo: {
    id: bigint;
    slug: string;
    title: string;
    bannerId?: string | null;
    startDate: bigint;
    endDate: bigint;
    description: string;
  };
  idx: number;
}) {
  const url = useMediaUrl(promo.bannerId ?? null);
  const validUrl = url?.startsWith("https://") ? url : null;
  return (
    <a
      href={`/promo/${promo.slug}`}
      className="group block border border-gray-100 hover:shadow-lg transition-all bg-white overflow-hidden"
      data-ocid={`promo.item.${idx + 1}`}
    >
      <div className="aspect-video overflow-hidden bg-gray-50 relative">
        {validUrl ? (
          <img
            src={validUrl}
            alt={promo.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#CC0000] to-[#8B0000] flex items-center justify-center">
            <Tag className="w-12 h-12 text-white opacity-30" />
          </div>
        )}
        <div className="absolute top-3 left-3">
          <PromoStatusBadge
            startDate={promo.startDate}
            endDate={promo.endDate}
          />
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 line-clamp-2 group-hover:text-[#CC0000] transition-colors">
          {promo.title}
        </h3>
        <p className="text-xs text-gray-500 mt-2">
          {formatDate(Number(promo.startDate))} —{" "}
          {formatDate(Number(promo.endDate))}
        </p>
        <p className="text-gray-500 text-sm mt-2 line-clamp-2">
          {promo.description.replace(/<[^>]*>/g, "").slice(0, 100)}
        </p>
        <span className="inline-block mt-3 text-[#CC0000] text-sm font-semibold">
          Lihat Detail →
        </span>
      </div>
    </a>
  );
}

export default function Promo() {
  const { data: promos = [], isLoading } = useActivePromos();
  const { data: heroSettings } = useHeroSettings();
  const heroImgUrl = useMediaUrl(heroSettings?.promoHeroImageUrl ?? null);
  const validHeroUrl = heroImgUrl?.startsWith("https://") ? heroImgUrl : null;

  return (
    <>
      <SEOHead
        title="Promo Mitsubishi | Penawaran Spesial Mitsubishi Srikandi Subang"
        description="Dapatkan penawaran menarik, diskon, dan paket spesial untuk semua tipe Mitsubishi dan Fuso."
      />
      <div>
        {/* Hero */}
        <section
          className="w-full h-[160px] md:h-[520px] relative flex items-center justify-center overflow-hidden"
          style={
            validHeroUrl
              ? {
                  backgroundImage: `url(${validHeroUrl})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }
              : undefined
          }
          data-ocid="promo.hero"
        >
          {!validHeroUrl && <div className="absolute inset-0 bg-[#CC0000]" />}
          {validHeroUrl && <div className="absolute inset-0 bg-black/40" />}
          <div className="relative z-10 container mx-auto px-4 sm:px-6 flex flex-col items-center text-center">
            <Tag className="w-8 h-8 text-white mb-3" />
            <h1 className="text-2xl md:text-4xl font-bold text-white font-display">
              Promo Mitsubishi
            </h1>
            <p className="text-white/80 mt-2 text-sm md:text-base max-w-xl">
              Dapatkan penawaran menarik, diskon dan paket spesial untuk semua
              tipe Mitsubishi dan Fuso.
            </p>
          </div>
        </section>

        {/* Breadcrumb */}
        <div className="bg-gray-50 border-b border-gray-100">
          <div className="container mx-auto px-4 sm:px-6 py-2.5">
            <nav className="flex items-center gap-1.5 text-sm text-gray-500">
              <a href="/" className="hover:text-[#CC0000] transition-colors">
                Beranda
              </a>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-gray-800 font-medium">Promo</span>
            </nav>
          </div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 py-10">
          <div className="mb-8">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 font-display">
              Promo Mitsubishi
            </h1>
            <h2 className="text-sm md:text-base text-gray-600 mt-2">
              Dapatkan penawaran menarik, diskon dan paket spesial untuk semua
              tipe Mitsubishi dan Fuso.
            </h2>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {Array.from({ length: 3 }).map((_, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: static skeleton list
                <div key={i} className="animate-pulse">
                  <div className="aspect-video bg-gray-100" />
                  <div className="p-4 space-y-2">
                    <div className="h-4 bg-gray-100 w-3/4" />
                    <div className="h-3 bg-gray-100 w-full" />
                  </div>
                </div>
              ))}
            </div>
          ) : promos.length === 0 ? (
            <div className="text-center py-20" data-ocid="promo.empty_state">
              <Tag className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-xl font-semibold text-gray-700">
                Belum ada promo tersedia
              </p>
              <p className="text-gray-400 mt-2 text-sm">
                Pantau terus untuk penawaran terbaru
              </p>
            </div>
          ) : (
            <div
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
              data-ocid="promo.list"
            >
              {promos.map((promo, idx) => (
                <PromoCard key={String(promo.id)} promo={promo} idx={idx} />
              ))}
            </div>
          )}
        </div>

        <section
          className="bg-gray-50 border-t border-gray-100 py-10"
          data-ocid="promo.cta"
        >
          <div className="container mx-auto px-4 sm:px-6 text-center">
            <h3 className="text-lg font-bold text-gray-900">
              Ada pertanyaan tentang promo?
            </h3>
            <p className="text-gray-500 text-sm mt-1">
              Hubungi sales kami langsung via WhatsApp
            </p>
            <a
              href="https://wa.me/6285212340778?text=Halo+Fuad,+saya+ingin+tanya+tentang+promo+Mitsubishi"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-4 bg-[#25D366] text-white px-6 py-3 font-bold hover:bg-[#1ebe57] transition-colors"
              data-ocid="promo.whatsapp_button"
            >
              Tanya via WhatsApp
            </a>
          </div>
        </section>
      </div>
    </>
  );
}
