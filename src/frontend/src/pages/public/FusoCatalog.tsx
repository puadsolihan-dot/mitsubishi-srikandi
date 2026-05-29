import { FusoCategory } from "@/backend";
import { LeadSource } from "@/backend";
import { SEOHead } from "@/components/SEOHead";
import {
  useAddLead,
  useFusoProducts,
  useHeroSettings,
  useMediaUrl,
} from "@/hooks/useBackend";
import { formatRupiah } from "@/utils/formatters";
import { Link, useParams } from "@tanstack/react-router";
import { LayoutGrid, List } from "lucide-react";
import type React from "react";
import { useState } from "react";
import { toast } from "sonner";

type ViewMode = "grid" | "list";

const CATEGORY_META: Record<
  string,
  {
    label: string;
    title: string;
    heroKey: keyof import("@/backend").HeroSettings;
    apiValue: FusoCategory;
    subCategories: string[];
  }
> = {
  "light-duty": {
    label: "Light Duty",
    title: "Fuso Light Duty — Truk Ringan Mitsubishi",
    heroKey: "fusoLightDutyHeroId",
    apiValue: FusoCategory.light_duty,
    subCategories: ["All", "Economical", "Power", "Speed", "Capacity", "Bus"],
  },
  "medium-duty": {
    label: "Medium Duty",
    title: "Fuso Medium Duty — Truk Menengah Mitsubishi",
    heroKey: "fusoMediumDutyHeroId",
    apiValue: FusoCategory.medium_duty,
    subCategories: ["All", "4x2", "6x2", "6x4"],
  },
  "tractor-head": {
    label: "Tractor Head",
    title: "Fuso Tractor Head — Kepala Traktor Mitsubishi",
    heroKey: "fusoTractorHeadHeroId",
    apiValue: FusoCategory.tractor_head,
    subCategories: ["All", "4x2", "6x4"],
  },
};

function FusoHeroImage({ heroId }: { heroId?: string | null }) {
  const url = useMediaUrl(heroId ?? null);
  const validUrl = url?.startsWith("https://") ? url : null;
  if (!validUrl) return null;
  return (
    <img
      src={validUrl}
      alt="Fuso Hero"
      className="absolute inset-0 w-full h-full object-cover opacity-60"
    />
  );
}

function GridCardImage({
  mediaId,
  name,
}: { mediaId?: string | null; name: string }) {
  const url = useMediaUrl(mediaId ?? null);
  const validUrl = url?.startsWith("https://") ? url : null;
  return (
    <div className="overflow-hidden">
      {validUrl ? (
        <img
          src={validUrl}
          alt={name}
          className="aspect-video object-cover w-full hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
      ) : (
        <div className="aspect-video bg-gradient-to-br from-gray-800 to-gray-700 flex items-center justify-center text-3xl">
          🚚
        </div>
      )}
    </div>
  );
}

function ListCardImage({
  mediaId,
  name,
}: { mediaId?: string | null; name: string }) {
  const url = useMediaUrl(mediaId ?? null);
  const validUrl = url?.startsWith("https://") ? url : null;
  return (
    <div className="overflow-hidden w-48 flex-shrink-0">
      {validUrl ? (
        <img
          src={validUrl}
          alt={name}
          className="object-cover h-full hover:scale-105 transition-transform duration-500 w-full"
          loading="lazy"
        />
      ) : (
        <div className="w-full h-full min-h-[100px] bg-gray-800 flex items-center justify-center text-2xl">
          🚚
        </div>
      )}
    </div>
  );
}

type FusoProductItem = {
  id: bigint;
  name: string;
  mainImageId?: string | null;
  subcategory: string;
  slug: string;
  description: string;
  priceChassisMin?: bigint | null;
};

function FusoGridCard({
  product,
  idx,
  category,
}: { product: FusoProductItem; idx: number; category: string }) {
  return (
    <a
      href={`/fuso/${category}/${product.slug}`}
      className="block"
      data-ocid={`fuso_catalog.item.${idx + 1}`}
    >
      <div className="rounded-none overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 bg-white border border-gray-100 h-full flex flex-col">
        <GridCardImage mediaId={product.mainImageId} name={product.name} />
        <div className="p-2 md:p-4 bg-[#F9FAFB] flex flex-col flex-1">
          <h3 className="text-base font-bold text-gray-900 mt-2 hover:text-[#FE5E00] transition-colors">
            {product.name}
          </h3>
          <p className="text-sm text-gray-500 mt-2 line-clamp-2 leading-relaxed hidden md:block">
            {product.description?.replace(/<[^>]*>/g, "")}
          </p>
          <p className="text-sm text-gray-700 mt-2">
            Harga Chassis:{" "}
            {product.priceChassisMin
              ? formatRupiah(Number(product.priceChassisMin))
              : "Hubungi Kami"}
          </p>
          <div className="border-t border-gray-100 mt-2 md:mt-4 pt-2 md:pt-4 mt-auto">
            <span className="text-sm font-bold text-[#FE5E00]">
              Lihat Detail -&gt;
            </span>
          </div>
        </div>
      </div>
    </a>
  );
}

function FusoListCard({
  product,
  idx,
  category,
}: { product: FusoProductItem; idx: number; category: string }) {
  return (
    <a
      href={`/fuso/${category}/${product.slug}`}
      className="block"
      data-ocid={`fuso_catalog.item.${idx + 1}`}
    >
      <div className="rounded-none overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 bg-white border border-gray-100 flex flex-row">
        <div className="p-2 md:p-4 bg-[#F9FAFB] flex flex-col flex-1 min-w-0">
          <h3 className="text-base font-bold text-gray-900 mt-2 hover:text-[#FE5E00] transition-colors">
            {product.name}
          </h3>
          <p className="text-sm text-gray-500 mt-2 line-clamp-1">
            {product.description?.replace(/<[^>]*>/g, "")}
          </p>
          <div className="flex items-center justify-between mt-2">
            <span className="text-sm text-gray-700">
              Harga mulai:{" "}
              {product.priceChassisMin
                ? formatRupiah(Number(product.priceChassisMin))
                : "Hubungi Kami"}
            </span>
          </div>
          <div className="border-t border-gray-100 mt-2 md:mt-4 pt-2 md:pt-4">
            <span className="text-sm font-bold text-[#FE5E00]">
              Lihat Detail -&gt;
            </span>
          </div>
        </div>
        <ListCardImage mediaId={product.mainImageId} name={product.name} />
      </div>
    </a>
  );
}

function GridSkeleton() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
      {Array.from({ length: 8 }).map((_, n) => (
        <div
          key={`skel-${n + 1}`}
          className="rounded-none border border-gray-100 overflow-hidden animate-pulse"
        >
          <div className="aspect-video bg-gray-200" />
          <div className="p-3 bg-[#F9FAFB]">
            <div className="h-4 bg-gray-200 rounded w-3/4 mt-2" />
            <div className="h-3 bg-gray-200 rounded w-full mt-3" />
            <div className="h-3 bg-gray-200 rounded w-2/3 mt-1" />
            <div className="h-3 bg-gray-200 rounded w-1/2 mt-3" />
          </div>
        </div>
      ))}
    </div>
  );
}

function ListSkeleton() {
  return (
    <div className="space-y-3">
      {Array.from({ length: 5 }).map((_, n) => (
        <div
          key={`skel-${n + 1}`}
          className="border border-gray-100 flex animate-pulse"
        >
          <div className="flex-1 p-4 bg-[#F9FAFB]">
            <div className="h-4 bg-gray-200 rounded w-2/3" />
            <div className="h-3 bg-gray-200 rounded w-full mt-2" />
            <div className="h-3 bg-gray-200 rounded w-1/2 mt-2" />
          </div>
          <div className="w-48 bg-gray-200 flex-shrink-0" />
        </div>
      ))}
    </div>
  );
}

function FleetCTAForm({
  categorySlug,
  categoryLabel,
}: { categorySlug: string; categoryLabel: string }) {
  const addLead = useAddLead();
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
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
        vehicle: `Mitsubishi Fuso ${categoryLabel}`,
        source: LeadSource.cta,
        vehicleContext: JSON.stringify({
          page: "fuso-catalog",
          category: categorySlug,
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
    <section
      className="bg-gray-900 py-12 px-4 mt-12"
      data-ocid="fuso_catalog.fleet_cta"
    >
      <div className="max-w-xl mx-auto text-center">
        <h2 className="text-2xl font-bold text-white mb-2">
          Penawaran Fleet Mitsubishi Fuso
        </h2>
        <p className="text-gray-300 mb-6 text-sm">
          Dapatkan penawaran terbaik untuk pembelian armada kendaraan Fuso{" "}
          {categoryLabel}
        </p>
        <form
          onSubmit={handleSubmit}
          className="space-y-3"
          data-ocid="fuso_catalog.fleet_form"
        >
          <input
            name="nama"
            placeholder="Nama Lengkap"
            required
            className="w-full px-4 py-3 rounded-none bg-white text-gray-900 text-sm outline-none focus:ring-2 focus:ring-[#FE5E00]"
            data-ocid="fuso_catalog.fleet_name_input"
          />
          <input
            name="telepon"
            placeholder="No. Telephone"
            required
            className="w-full px-4 py-3 rounded-none bg-white text-gray-900 text-sm outline-none focus:ring-2 focus:ring-[#FE5E00]"
            data-ocid="fuso_catalog.fleet_phone_input"
          />
          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-[#FE5E00] text-white font-bold py-3 text-sm hover:bg-orange-600 transition-colors disabled:opacity-60"
            data-ocid="fuso_catalog.fleet_submit_button"
          >
            {submitting ? "Mengirim..." : "Minta Penawaran"}
          </button>
        </form>
      </div>
    </section>
  );
}

export default function FusoCatalog() {
  const { category = "light-duty" } = useParams({ strict: false }) as {
    category?: string;
  };
  const [subCat, setSubCat] = useState("All");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const PER_PAGE = 12;

  const meta = CATEGORY_META[category] ?? CATEGORY_META["light-duty"];
  const { data: allProducts = [], isLoading } = useFusoProducts(meta.apiValue);
  const { data: heroSettings } = useHeroSettings();

  const heroId = heroSettings?.[meta.heroKey] as string | undefined | null;

  const filtered = allProducts.filter((p) => {
    if (!p.isActive) return false;
    if (search && !p.name.toLowerCase().includes(search.toLowerCase()))
      return false;
    if (subCat === "All") return true;
    return (
      p.subcategory.toLowerCase().replace(/\s/g, "") ===
      subCat.toLowerCase().replace(/\s/g, "")
    );
  });

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  return (
    <>
      <SEOHead
        title={meta.title}
        description={`Katalog lengkap Mitsubishi Fuso ${meta.label} — temukan kendaraan terbaik untuk bisnis Anda.`}
      />
      <div>
        {/* Hero */}
        <section
          className="w-full h-[160px] md:h-[520px] relative flex items-end overflow-hidden"
          style={{ background: "#1a1c1e" }}
          data-ocid="fuso_catalog.hero"
        >
          <FusoHeroImage heroId={heroId} />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          <div className="relative container mx-auto px-4 sm:px-6 pb-8">
            <nav className="text-white/60 text-sm mb-2">
              <a href="/" className="hover:text-white transition-colors">
                Beranda
              </a>
              <span className="mx-2">/</span>
              <a href="/fuso" className="hover:text-white transition-colors">
                Fuso
              </a>
              <span className="mx-2">/</span>
              <span className="text-white">{meta.label}</span>
            </nav>
            <div className="hidden md:block">
              <h1 className="text-2xl md:text-4xl font-bold text-white font-display">
                {meta.label}
              </h1>
              <p className="text-white/80 mt-1 text-sm md:text-base">
                Mitsubishi Fuso {meta.label} — handal, bertenaga, dan ekonomis
              </p>
            </div>
          </div>
        </section>

        <div className="container mx-auto px-4 sm:px-6 py-8">
          {/* Filter + View Toggle */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              {/* Desktop filter buttons */}
              <div
                className="hidden sm:flex border-b border-gray-200"
                data-ocid="fuso_catalog.filter.tab"
              >
                {meta.subCategories.map((sc) => (
                  <button
                    key={sc}
                    type="button"
                    onClick={() => {
                      setSubCat(sc);
                      setPage(1);
                    }}
                    className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${
                      subCat === sc
                        ? "border-[#FE5E00] text-[#FE5E00]"
                        : "border-transparent text-gray-600 hover:text-gray-900"
                    }`}
                    data-ocid={`fuso_catalog.filter.${sc.toLowerCase()}`}
                  >
                    {sc}
                  </button>
                ))}
              </div>
              {/* Mobile filter dropdown */}
              <select
                className="sm:hidden border border-gray-200 px-3 py-2 text-sm bg-white"
                value={subCat}
                onChange={(e) => {
                  setSubCat(e.target.value);
                  setPage(1);
                }}
                data-ocid="fuso_catalog.filter.select"
              >
                {meta.subCategories.map((sc) => (
                  <option key={sc} value={sc}>
                    {sc}
                  </option>
                ))}
              </select>
              <div className="relative">
                <input
                  type="search"
                  placeholder="Cari kendaraan..."
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setPage(1);
                  }}
                  className="border border-gray-200 px-3 py-2 text-sm pl-8 w-full sm:w-48"
                  data-ocid="fuso_catalog.search_input"
                />
                <svg
                  className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>
            </div>
            {/* View toggle */}
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                className={`p-2 border ${viewMode === "grid" ? "bg-[#FE5E00] text-white border-[#FE5E00]" : "border-gray-200 text-gray-600"}`}
                aria-label="Grid view"
                data-ocid="fuso_catalog.grid_toggle"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode("list")}
                className={`p-2 border ${viewMode === "list" ? "bg-[#FE5E00] text-white border-[#FE5E00]" : "border-gray-200 text-gray-600"}`}
                aria-label="List view"
                data-ocid="fuso_catalog.list_toggle"
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Products */}
          {isLoading ? (
            viewMode === "grid" ? (
              <GridSkeleton />
            ) : (
              <ListSkeleton />
            )
          ) : filtered.length === 0 ? (
            <div
              className="text-center py-20"
              data-ocid="fuso_catalog.empty_state"
            >
              <div className="text-6xl mb-4">🚚</div>
              <p className="text-xl font-semibold text-gray-700">
                Belum ada produk
              </p>
              <p className="text-gray-400 mt-2 text-sm">
                Coba filter lain atau hubungi kami
              </p>
            </div>
          ) : viewMode === "grid" ? (
            <div className="max-w-7xl mx-auto">
              <div
                className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6"
                data-ocid="fuso_catalog.list"
              >
                {paginated.map((p, idx) => (
                  <FusoGridCard
                    key={String(p.id)}
                    product={p}
                    idx={idx}
                    category={category}
                  />
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-3" data-ocid="fuso_catalog.list">
              {paginated.map((p, idx) => (
                <FusoListCard
                  key={String(p.id)}
                  product={p}
                  idx={idx}
                  category={category}
                />
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div
              className="flex justify-center gap-2 mt-8"
              data-ocid="fuso_catalog.pagination"
            >
              <button
                type="button"
                disabled={page === 1}
                onClick={() => setPage((p) => p - 1)}
                className="px-4 py-2 text-sm border border-gray-200 text-gray-700 hover:bg-gray-50 disabled:opacity-40"
                data-ocid="fuso_catalog.pagination_prev"
              >
                ← Prev
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setPage(n)}
                  className={`px-4 py-2 text-sm border ${
                    page === n
                      ? "bg-[#FE5E00] text-white border-[#FE5E00]"
                      : "border-gray-200 text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  {n}
                </button>
              ))}
              <button
                type="button"
                disabled={page === totalPages}
                onClick={() => setPage((p) => p + 1)}
                className="px-4 py-2 text-sm border border-gray-200 text-gray-700 hover:bg-gray-50 disabled:opacity-40"
                data-ocid="fuso_catalog.pagination_next"
              >
                Next →
              </button>
            </div>
          )}
        </div>

        {/* Fleet CTA */}
        <FleetCTAForm categorySlug={category} categoryLabel={meta.label} />
      </div>
    </>
  );
}
