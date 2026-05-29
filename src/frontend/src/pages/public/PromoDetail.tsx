import type { Promo } from "@/backend";
import { SEOHead } from "@/components/SEOHead";
import { useActivePromos, useMediaUrl, usePromo } from "@/hooks/useBackend";
import { formatDate } from "@/utils/formatters";
import { useParams } from "@tanstack/react-router";
import { ArrowLeft, Calendar, Share2, Tag } from "lucide-react";
import React from "react";

function RelatedPromoCard({ promo, idx }: { promo: Promo; idx: number }) {
  const bannerUrl = useMediaUrl(promo.bannerId ?? null);
  const validBanner = bannerUrl?.startsWith("https://") ? bannerUrl : null;
  return (
    <a
      href={`/promo/${promo.slug}`}
      className="group block border border-gray-100 hover:shadow-md transition-shadow bg-white"
      data-ocid={`promo_detail.related.item.${idx + 1}`}
    >
      <div className="aspect-video overflow-hidden bg-gray-50">
        {validBanner ? (
          <img
            src={validBanner}
            alt={promo.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#CC0000] to-[#8B0000]" />
        )}
      </div>
      <div className="p-3">
        <h3 className="font-semibold text-sm line-clamp-2 group-hover:text-[#CC0000] transition-colors">
          {promo.title}
        </h3>
      </div>
    </a>
  );
}

function PromoStatusBadge({
  startDate,
  endDate,
}: { startDate: bigint; endDate: bigint }) {
  const now = Date.now();
  const start = Number(startDate);
  const end = Number(endDate);
  if (now < start)
    return (
      <span className="inline-flex items-center text-sm bg-blue-100 text-blue-700 px-3 py-1 font-semibold">
        Akan Datang
      </span>
    );
  if (now > end)
    return (
      <span className="inline-flex items-center text-sm bg-gray-100 text-gray-500 px-3 py-1 font-semibold">
        Berakhir
      </span>
    );
  return (
    <span className="inline-flex items-center gap-1 text-sm bg-green-100 text-green-700 px-3 py-1 font-semibold">
      <span className="w-2 h-2 bg-green-500 rounded-full" />
      Aktif
    </span>
  );
}

export default function PromoDetail() {
  const { slug } = useParams({ strict: false }) as { slug: string };
  const { data: promo, isLoading } = usePromo(slug ?? "");
  const { data: allPromos = [] } = useActivePromos();
  const bannerUrl = useMediaUrl(promo?.bannerId ?? null);
  const validBannerUrl = bannerUrl?.startsWith("https://") ? bannerUrl : null;

  const related = allPromos
    .filter((p) => String(p.id) !== String(promo?.id))
    .slice(0, 3);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: promo?.title, url: window.location.href });
    } else {
      navigator.clipboard.writeText(window.location.href);
    }
  };

  if (isLoading) {
    return (
      <div>
        <div className="container mx-auto px-4 sm:px-6 py-16 text-center">
          <div className="animate-pulse space-y-4 max-w-2xl mx-auto">
            <div className="h-64 bg-gray-100" />
            <div className="h-8 bg-gray-100 w-3/4" />
            <div className="h-4 bg-gray-100" />
            <div className="h-4 bg-gray-100 w-5/6" />
          </div>
        </div>
      </div>
    );
  }

  if (!promo) {
    return (
      <div>
        <div className="container mx-auto px-4 sm:px-6 py-20 text-center">
          <Tag className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <h1 className="text-xl font-bold text-gray-700">
            Promo tidak ditemukan
          </h1>
          <a
            href="/promo"
            className="mt-4 inline-block text-[#CC0000] font-semibold hover:underline"
          >
            Lihat semua promo
          </a>
        </div>
      </div>
    );
  }

  return (
    <>
      <SEOHead
        title={`${promo.title} | Promo Mitsubishi Srikandi Subang`}
        description={promo.description.replace(/<[^>]*>/g, "").slice(0, 160)}
        ogImage={validBannerUrl || undefined}
      />
      <div>
        <div className="container mx-auto px-4 sm:px-6 py-6">
          {/* Nav */}
          <div className="flex items-center justify-between mb-6">
            <a
              href="/promo"
              className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors text-sm"
              data-ocid="promo_detail.back_button"
            >
              <ArrowLeft className="w-4 h-4" /> Kembali ke Promo
            </a>
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors text-sm"
              data-ocid="promo_detail.share_button"
            >
              <Share2 className="w-4 h-4" /> Bagikan
            </button>
          </div>

          <div className="max-w-3xl">
            {/* Banner */}
            {validBannerUrl && (
              <div className="aspect-video overflow-hidden mb-6">
                <img
                  src={validBannerUrl}
                  alt={promo.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            {/* Status + Dates */}
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <PromoStatusBadge
                startDate={promo.startDate}
                endDate={promo.endDate}
              />
              <span className="flex items-center gap-1 text-sm text-gray-500">
                <Calendar className="w-3.5 h-3.5" />
                {formatDate(Number(promo.startDate))} —{" "}
                {formatDate(Number(promo.endDate))}
              </span>
            </div>

            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 font-display mb-4">
              {promo.title}
            </h1>

            {/* Content */}
            <div
              className="prose prose-sm md:prose-base max-w-none text-gray-700 leading-relaxed"
              // biome-ignore lint/security/noDangerouslySetInnerHtml: trusted HTML from admin CMS
              dangerouslySetInnerHTML={{ __html: promo.description }}
            />

            {/* CTA */}
            <div
              className="mt-8 p-6 bg-[#CC0000] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
              data-ocid="promo_detail.cta"
            >
              <div>
                <p className="text-white font-bold text-lg">
                  Tertarik dengan promo ini?
                </p>
                <p className="text-white/80 text-sm">
                  Hubungi sales kami segera sebelum promo berakhir
                </p>
              </div>
              <a
                href={`https://wa.me/6285212340778?text=Halo+Fuad,+saya+tertarik+dengan+promo+${encodeURIComponent(promo.title)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-shrink-0 bg-white text-[#CC0000] px-6 py-3 font-bold hover:bg-gray-100 transition-colors"
                data-ocid="promo_detail.whatsapp_button"
              >
                Hubungi via WhatsApp
              </a>
            </div>
          </div>

          {/* Related */}
          {related.length > 0 && (
            <div className="mt-12">
              <h2 className="text-xl font-bold text-gray-900 font-display mb-4">
                Promo Lainnya
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {related.map((p, idx) => (
                  <RelatedPromoCard key={String(p.id)} promo={p} idx={idx} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
