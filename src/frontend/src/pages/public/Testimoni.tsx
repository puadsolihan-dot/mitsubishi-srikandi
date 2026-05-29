import { SEOHead } from "@/components/SEOHead";
import { useMediaUrl, useTestimonials } from "@/hooks/useBackend";
import type { Testimonial } from "@/hooks/useBackend";
import { Star } from "lucide-react";

function StarRating({ rating }: { rating: bigint }) {
  const n = Number(rating);
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((n2) => (
        <Star
          key={`star-${n2}`}
          className={`w-4 h-4 ${n2 <= n ? "fill-[#F6C20B] text-[#F6C20B]" : "text-muted-foreground"}`}
        />
      ))}
    </div>
  );
}

function TestimoniCard({ t }: { t: Testimonial }) {
  const photoUrl = useMediaUrl(t.photoId);
  return (
    <div
      className="bg-card border border-border shadow-sm flex flex-col gap-3 p-5"
      data-ocid="testimoni.card"
    >
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 overflow-hidden flex-shrink-0 bg-muted">
          {photoUrl?.startsWith("https://") ? (
            <img
              src={photoUrl}
              alt={t.name}
              className="aspect-video object-cover w-full hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full bg-[#CC0000] flex items-center justify-center">
              <span className="text-white font-bold text-lg">
                {t.name.charAt(0).toUpperCase()}
              </span>
            </div>
          )}
        </div>
        <div className="min-w-0">
          <p className="font-bold text-foreground truncate">{t.name}</p>
          <p className="text-sm text-muted-foreground">{t.city}</p>
        </div>
      </div>
      <div className="flex items-center justify-between gap-2">
        <span className="bg-[#CC0000]/10 text-[#CC0000] text-xs font-semibold px-2 py-0.5">
          {t.vehicle}
        </span>
        <StarRating rating={t.rating} />
      </div>
      <p className="text-sm text-foreground leading-relaxed line-clamp-4">
        &ldquo;{t.content}&rdquo;
      </p>
      <p className="text-xs text-muted-foreground mt-auto">{t.purchaseDate}</p>
    </div>
  );
}

function SkeletonCard() {
  return (
    <div className="bg-card border border-border p-5 flex flex-col gap-3 animate-pulse">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 bg-muted flex-shrink-0" />
        <div className="flex-1 space-y-2">
          <div className="h-4 bg-muted w-32" />
          <div className="h-3 bg-muted w-20" />
        </div>
      </div>
      <div className="h-3 bg-muted w-24" />
      <div className="space-y-2">
        <div className="h-3 bg-muted w-full" />
        <div className="h-3 bg-muted w-5/6" />
        <div className="h-3 bg-muted w-4/6" />
      </div>
    </div>
  );
}

export default function Testimoni() {
  const { data: testimonials, isLoading } = useTestimonials();
  const active = (testimonials ?? []).filter((t) => t.isActive);

  return (
    <>
      <SEOHead
        title="Testimoni Pelanggan – Mitsubishi Srikandi Subang"
        description="Kepuasan pelanggan adalah prioritas utama kami."
      />
      <div>
        {/* Hero */}
        <section
          className="w-full h-[160px] md:h-[250px] bg-[#CC0000] flex items-center justify-center"
          data-ocid="testimoni.hero"
        >
          <div className="container mx-auto px-4 sm:px-6 flex flex-col items-center justify-center text-center gap-2">
            <Star className="w-8 h-8 text-white mb-2" size={32} />
            <h1 className="text-2xl font-bold text-white font-display">
              Testimoni
            </h1>
            <p className="text-white/80 text-sm">
              Kepuasan pelanggan adalah prioritas utama kami.
            </p>
          </div>
        </section>

        {/* Content */}
        <section className="container mx-auto px-4 sm:px-6 py-10 md:py-16">
          <h2 className="text-xl font-bold text-gray-900 mb-8">
            Apa Kata Pelanggan Kami?
          </h2>

          {isLoading && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <SkeletonCard key={`skeleton-${n}`} />
              ))}
            </div>
          )}

          {!isLoading && active.length === 0 && (
            <div
              className="flex flex-col items-center justify-center py-20 text-center gap-3"
              data-ocid="testimoni.empty_state"
            >
              <Star className="w-12 h-12 text-muted-foreground" />
              <p className="text-lg font-semibold text-muted-foreground">
                Belum ada testimoni
              </p>
              <p className="text-sm text-muted-foreground">
                Jadilah yang pertama berbagi pengalaman Anda!
              </p>
            </div>
          )}

          {!isLoading && active.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {active.map((t) => (
                <TestimoniCard key={t.id.toString()} t={t} />
              ))}
            </div>
          )}
        </section>
      </div>
    </>
  );
}
