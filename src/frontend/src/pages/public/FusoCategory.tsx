import { LeadSource } from "@/backend";
import { SEOHead } from "@/components/SEOHead";
import {
  useAddLead,
  useFusoProducts,
  useHeroSettings,
  useMediaUrl,
} from "@/hooks/useBackend";
import type React from "react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

// ─── Category auto-slide cover ──────────────────────────────────────────────
function CategorySlideImage({
  imageIds,
}: { imageIds: (string | null | undefined)[] }) {
  const [idx, setIdx] = useState(0);
  const validIds = imageIds.filter(Boolean) as string[];

  useEffect(() => {
    if (validIds.length <= 1) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % validIds.length), 3000);
    return () => clearInterval(t);
  }, [validIds.length]);

  const currentId = validIds[idx % Math.max(validIds.length, 1)];
  const url = useMediaUrl(currentId ?? null);
  const validUrl = url?.startsWith("https://") ? url : null;

  if (!validUrl) {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#1a1c1e] to-[#333] flex items-center justify-center">
        <span className="text-white font-black text-4xl tracking-wider opacity-10 uppercase">
          FUSO
        </span>
      </div>
    );
  }
  return (
    <img
      src={validUrl}
      alt=""
      className="w-full h-full object-cover transition-opacity duration-700"
    />
  );
}

// ─── Category card ──────────────────────────────────────────────────────────────
function CategoryCard({
  cat,
  idx,
  imageIds,
}: {
  cat: {
    slug: string;
    label: string;
    description: string;
    badge: string;
    specs: string[];
    color: string;
  };
  idx: number;
  imageIds: (string | null | undefined)[];
}) {
  return (
    <a
      href={`/fuso/${cat.slug}`}
      className="block"
      data-ocid={`fuso_category.item.${idx + 1}`}
    >
      <div className="rounded-none overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 bg-white border border-gray-100 h-full flex flex-col">
        <div className="overflow-hidden aspect-video relative">
          <CategorySlideImage imageIds={imageIds} />
          <span
            className="absolute top-3 right-3 text-black text-xs font-bold px-2 py-0.5 uppercase"
            style={{ background: cat.color }}
          >
            {cat.badge}
          </span>
        </div>
        <div className="p-5 bg-[#F9FAFB] flex flex-col flex-1">
          <h3 className="text-lg font-bold text-gray-900 hover:text-[#FE5E00] transition-colors">
            {cat.label}
          </h3>
          <p className="text-gray-500 text-sm mt-2 leading-relaxed">
            {cat.description}
          </p>
          <ul className="mt-3 space-y-1">
            {cat.specs.map((s) => (
              <li
                key={s}
                className="flex items-center gap-2 text-xs text-gray-600"
              >
                <span className="w-1.5 h-1.5 bg-[#FE5E00] flex-shrink-0" />
                {s}
              </li>
            ))}
          </ul>
          <div className="mt-4 flex items-center gap-2 mt-auto">
            <span className="text-[#FE5E00] text-sm font-bold">
              Lihat Produk -&gt;
            </span>
          </div>
        </div>
      </div>
    </a>
  );
}

// ─── Hero image ──────────────────────────────────────────────────────────────
function HeroImage({ id }: { id?: string | null }) {
  const url = useMediaUrl(id ?? null);
  const validUrl = url?.startsWith("https://") ? url : null;
  if (!validUrl) return null;
  return (
    <img
      src={validUrl}
      alt="Mitsubishi Fuso"
      className="absolute inset-0 w-full h-full object-cover opacity-60"
    />
  );
}

const FUSO_CATEGORIES = [
  {
    slug: "light-duty",
    label: "Light Duty",
    categoryKey: "light_duty" as const,
    description:
      "Truk ringan untuk kebutuhan distribusi, angkutan kota, dan UMKM. Efisien, gesit, dan ekonomis.",
    badge: "Paling Populer",
    specs: ["GVW 5-8 Ton", "Mesin 4 Silinder", "Cocok untuk Kota"],
    color: "#F6C20B",
  },
  {
    slug: "medium-duty",
    label: "Medium Duty",
    categoryKey: "medium_duty" as const,
    description:
      "Truk menengah untuk angkutan antar kota, logistik, dan industri. Bertenaga dan andal.",
    badge: "Untuk Bisnis",
    specs: ["GVW 10-15 Ton", "Mesin 6 Silinder", "Jarak Jauh"],
    color: "#FE5E00",
  },
  {
    slug: "tractor-head",
    label: "Tractor Head",
    categoryKey: "tractor_head" as const,
    description:
      "Kepala traktor untuk angkutan berat, pertambangan, dan perkebunan skala besar.",
    badge: "Heavy Duty",
    specs: ["GVW 40+ Ton", "Mesin Turbo", "Kapasitas Maksimal"],
    color: "#F6C20B",
  },
];

export default function FusoCategory() {
  const { data: heroSettings } = useHeroSettings();
  const { data: lightDutyProducts = [] } = useFusoProducts(
    "light_duty" as never,
  );
  const { data: mediumDutyProducts = [] } = useFusoProducts(
    "medium_duty" as never,
  );
  const { data: tractorHeadProducts = [] } = useFusoProducts(
    "tractor_head" as never,
  );
  const addLead = useAddLead();
  const [submitting, setSubmitting] = useState(false);

  const productsByCategory: Record<
    string,
    (typeof lightDutyProducts)[number][]
  > = {
    light_duty: lightDutyProducts,
    medium_duty: mediumDutyProducts,
    tractor_head: tractorHeadProducts,
  };

  const handleFleetCTA = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const nama = (form.elements.namedItem("nama") as HTMLInputElement).value;
    const telepon = (form.elements.namedItem("telepon") as HTMLInputElement)
      .value;
    setSubmitting(true);
    try {
      await addLead.mutateAsync({
        name: nama,
        address: "-",
        phone: telepon,
        email: "-",
        vehicle: "Mitsubishi Fuso (Fleet)",
        source: LeadSource.cta,
        vehicleContext: JSON.stringify({
          page: "fuso-category",
          url: window.location.href,
        }),
      });
      toast.success(
        "Penawaran berhasil dikirim! Tim kami akan segera menghubungi Anda.",
      );
      form.reset();
    } catch {
      toast.error("Gagal mengirim. Coba lagi.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <SEOHead
        title="Mitsubishi Fuso | Truk & Kendaraan Niaga"
        description="Mitsubishi Fuso — solusi kendaraan niaga terbaik untuk logistik, pertambangan, dan fleet perusahaan."
      />
      <div>
        {/* Hero */}
        <section
          className="w-full h-[160px] md:h-[520px] relative flex items-end overflow-hidden"
          style={{ background: "#1a1c1e" }}
          data-ocid="fuso_category.hero"
        >
          <HeroImage id={heroSettings?.fusoHeroId} />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          <div className="relative container mx-auto px-4 sm:px-6 pb-8">
            <nav className="text-white/60 text-sm mb-2">
              <a href="/" className="hover:text-white transition-colors">
                Beranda
              </a>
              <span className="mx-2">/</span>
              <span className="text-white">Produk Fuso</span>
            </nav>
            <div className="hidden md:block">
              <span className="inline-block bg-[#F6C20B] text-black text-xs font-black px-3 py-1 uppercase tracking-widest">
                FUSO
              </span>
              <h1 className="text-2xl md:text-4xl font-bold text-white font-display mt-2">
                Mitsubishi Fuso
              </h1>
              <p className="text-white/80 mt-1 text-sm md:text-base max-w-xl">
                Solusi kendaraan niaga terpercaya untuk logistik, ekspedisi,
                pertambangan, dan fleet perusahaan.
              </p>
            </div>
          </div>
        </section>

        {/* Category cards */}
        <div className="container mx-auto px-4 sm:px-6 py-12">
          <div className="mb-8">
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 font-display">
              Pilih Kategori Kendaraan
            </h2>
            <p className="text-gray-500 mt-1 text-sm">
              Kami menyediakan berbagai kategori truk Fuso untuk memenuhi
              kebutuhan bisnis Anda
            </p>
          </div>
          <div
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            data-ocid="fuso_category.list"
          >
            {FUSO_CATEGORIES.map((cat, idx) => {
              const products = productsByCategory[cat.categoryKey] ?? [];
              const imageIds = products
                .filter((p) => p.isActive)
                .map((p) => p.mainImageId?.toString() ?? null);
              return (
                <CategoryCard
                  key={cat.slug}
                  cat={cat}
                  idx={idx}
                  imageIds={imageIds}
                />
              );
            })}
          </div>
        </div>

        {/* Fleet CTA Form */}
        <section
          className="bg-gray-900 py-12 px-4"
          data-ocid="fuso_category.fleet_cta"
        >
          <div className="max-w-xl mx-auto text-center">
            <h2 className="text-2xl font-bold text-white mb-2">
              Penawaran Fleet Mitsubishi Fuso
            </h2>
            <p className="text-gray-300 mb-6 text-sm">
              Dapatkan penawaran terbaik untuk pembelian armada kendaraan Fuso
            </p>
            <form
              onSubmit={handleFleetCTA}
              className="space-y-3"
              data-ocid="fuso_category.fleet_form"
            >
              <input
                name="nama"
                placeholder="Nama Lengkap"
                required
                className="w-full px-4 py-3 rounded-none bg-white text-gray-900 text-sm outline-none focus:ring-2 focus:ring-[#FE5E00]"
                data-ocid="fuso_category.fleet_name_input"
              />
              <input
                name="telepon"
                placeholder="No. Telephone"
                required
                className="w-full px-4 py-3 rounded-none bg-white text-gray-900 text-sm outline-none focus:ring-2 focus:ring-[#FE5E00]"
                data-ocid="fuso_category.fleet_phone_input"
              />
              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-[#FE5E00] text-white font-bold py-3 text-sm hover:bg-orange-600 transition-colors disabled:opacity-60"
                data-ocid="fuso_category.fleet_submit_button"
              >
                {submitting ? "Mengirim..." : "Minta Penawaran"}
              </button>
            </form>
          </div>
        </section>
      </div>
    </>
  );
}
