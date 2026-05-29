import { MmksiCategory } from "@/backend";
import { SEOHead } from "@/components/SEOHead";
import {
  useHeroSettings,
  useMediaUrl,
  useMmksiProducts,
} from "@/hooks/useBackend";
import { formatRupiah } from "@/utils/formatters";
import { LayoutGrid, List } from "lucide-react";
import React, { useState } from "react";

type CategoryFilter = "all" | "passenger" | "commercial";
type ViewMode = "grid" | "list";

type ProductItem = {
  id: bigint;
  name: string;
  heroMediaId?: string | null;
  category: MmksiCategory;
  slug: string;
  description: string;
  basePrice?: number | bigint | null;
  variantCount?: number | null;
};

function MmksiHeroImage({ heroId }: { heroId?: string | null }) {
  const url = useMediaUrl(heroId ?? null);
  const validUrl = url?.startsWith("https://") ? url : null;
  if (!validUrl) return null;
  return (
    <img
      src={validUrl}
      alt="Produk Mitsubishi"
      className="absolute inset-0 w-full h-full object-cover opacity-70"
    />
  );
}

function GridCardImage({
  mediaId,
  name,
}: { mediaId?: string | null; name: string }) {
  const imgUrl = useMediaUrl(mediaId ?? null);
  const validUrl = imgUrl?.startsWith("https://") ? imgUrl : null;
  if (validUrl) {
    return (
      <img
        src={validUrl}
        alt={name}
        className="aspect-video object-cover w-full hover:scale-105 transition-transform duration-500"
        loading="lazy"
      />
    );
  }
  return (
    <div className="aspect-video w-full bg-gray-100 flex items-center justify-center">
      <span className="text-4xl">🚗</span>
    </div>
  );
}

function ListCardImage({
  mediaId,
  name,
}: { mediaId?: string | null; name: string }) {
  const imgUrl = useMediaUrl(mediaId ?? null);
  const validUrl = imgUrl?.startsWith("https://") ? imgUrl : null;
  if (validUrl) {
    return (
      <img
        src={validUrl}
        alt={name}
        className="object-cover h-full hover:scale-105 transition-transform duration-500 w-full"
        loading="lazy"
      />
    );
  }
  return (
    <div className="w-full h-full bg-gray-100 flex items-center justify-center text-2xl">
      🚗
    </div>
  );
}

function GridSkeleton() {
  return (
    <div className="rounded-none overflow-hidden border border-gray-100 bg-white h-full flex flex-col animate-pulse">
      <div className="aspect-video w-full bg-gray-200" />
      <div className="p-2 md:p-4 bg-[#F9FAFB] flex flex-col flex-1 gap-2">
        <div className="h-5 bg-gray-200 rounded w-3/4 mt-2" />
        <div className="h-4 bg-gray-200 rounded w-full hidden md:block" />
        <div className="h-4 bg-gray-200 rounded w-5/6 hidden md:block" />
        <div className="flex justify-between mt-2">
          <div className="h-4 bg-gray-200 rounded w-1/2" />
          <div className="h-4 bg-gray-200 rounded w-1/5" />
        </div>
        <div className="mt-auto pt-2">
          <div className="h-8 bg-gray-300 rounded w-full" />
        </div>
      </div>
    </div>
  );
}

function ListSkeleton() {
  return (
    <div className="rounded-none overflow-hidden border border-gray-100 bg-white flex flex-row animate-pulse">
      <div className="p-2 md:p-4 bg-[#F9FAFB] flex flex-col flex-1 gap-2">
        <div className="h-5 bg-gray-200 rounded w-3/4 mt-2" />
        <div className="h-4 bg-gray-200 rounded w-full" />
        <div className="flex justify-between mt-2">
          <div className="h-4 bg-gray-200 rounded w-1/2" />
          <div className="h-4 bg-gray-200 rounded w-1/5" />
        </div>
        <div className="border-t border-gray-100 mt-2 pt-2">
          <div className="h-4 bg-gray-200 rounded w-1/4" />
        </div>
      </div>
      <div className="w-48 flex-shrink-0 bg-gray-200" />
    </div>
  );
}

function MmksiProductCardGrid({
  product,
  idx,
}: {
  product: ProductItem;
  idx: number;
}) {
  const basePrice = product.basePrice ? Number(product.basePrice) : 0;
  const excerpt = product.description
    ? product.description.replace(/<[^>]*>/g, "").slice(0, 100)
    : "";
  return (
    <a
      href={`/mmksi/${product.slug}`}
      className="block"
      data-ocid={`mmksi_catalog.item.${idx + 1}`}
    >
      <div className="rounded-none overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 bg-white border border-gray-100 h-full flex flex-col">
        <div className="overflow-hidden">
          <GridCardImage mediaId={product.heroMediaId} name={product.name} />
        </div>
        <div className="p-2 md:p-4 bg-[#F9FAFB] flex flex-col flex-1">
          <h3 className="text-base font-bold text-gray-900 mt-2 hover:text-[#CC0000] transition-colors">
            {product.name}
          </h3>
          <p className="text-sm text-gray-500 mt-2 line-clamp-2 leading-relaxed hidden md:block">
            {excerpt}
          </p>
          <div className="flex items-center justify-between mt-2">
            <span className="text-sm text-gray-700">
              Harga mulai:{" "}
              {basePrice > 0 ? formatRupiah(basePrice) : "Hubungi Kami"}
            </span>
            <span className="text-sm text-gray-500">
              {product.variantCount ?? 0} Varian
            </span>
          </div>
          <div className="mt-auto pt-2">
            <button
              type="button"
              className="w-full text-xs font-bold text-white bg-[#CC0000] px-3 py-2"
              data-ocid={`mmksi_catalog.detail_button.${idx + 1}`}
            >
              Lihat Detail
            </button>
          </div>
        </div>
      </div>
    </a>
  );
}

function MmksiProductCardList({
  product,
  idx,
}: {
  product: ProductItem;
  idx: number;
}) {
  const basePrice = product.basePrice ? Number(product.basePrice) : 0;
  const excerpt = product.description
    ? product.description.replace(/<[^>]*>/g, "").slice(0, 120)
    : "";
  return (
    <a
      href={`/mmksi/${product.slug}`}
      className="block"
      data-ocid={`mmksi_catalog.item.${idx + 1}`}
    >
      <div className="rounded-none overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 bg-white border border-gray-100 flex flex-row">
        <div className="p-2 md:p-4 bg-[#F9FAFB] flex flex-col flex-1">
          <h3 className="text-base font-bold text-gray-900 mt-2 hover:text-[#CC0000] transition-colors">
            {product.name}
          </h3>
          <p className="text-sm text-gray-500 mt-2 line-clamp-1">{excerpt}</p>
          <div className="flex items-center justify-between mt-2">
            <span className="text-sm text-gray-700">
              Harga mulai:{" "}
              {basePrice > 0 ? formatRupiah(basePrice) : "Hubungi Kami"}
            </span>
            <span className="text-sm text-gray-500">
              {product.variantCount ?? 0} Varian
            </span>
          </div>
          <div className="border-t border-gray-100 mt-2 md:mt-4 pt-2 md:pt-4">
            <span className="text-sm font-bold text-[#CC0000]">
              Lihat Detail -&gt;
            </span>
          </div>
        </div>
        <div className="overflow-hidden w-48 flex-shrink-0">
          <ListCardImage mediaId={product.heroMediaId} name={product.name} />
        </div>
      </div>
    </a>
  );
}

export default function MmksiCatalog() {
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [page, setPage] = useState(1);
  const PER_PAGE = 12;

  const { data: allProducts = [], isLoading } = useMmksiProducts();
  const { data: heroSettings } = useHeroSettings();

  const filtered = allProducts.filter((p) => {
    if (!p.isActive) return false;
    if (category === "all") return true;
    if (category === "passenger") return p.category === MmksiCategory.passenger;
    return p.category === MmksiCategory.commercial;
  });

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  return (
    <>
      <SEOHead
        title="Katalog Mitsubishi | Mitsubishi Srikandi Subang"
        description="Katalog lengkap produk Mitsubishi MMKSI — Xpander, Pajero Sport, Xforce, Triton, L300 dan lainnya."
      />
      <div>
        <section
          className="w-full h-40 md:h-[30rem] relative flex items-end overflow-hidden"
          style={{ background: "#1a1c1e" }}
          data-ocid="mmksi_catalog.hero"
        >
          <MmksiHeroImage heroId={heroSettings?.mmksiCatalogHeroId} />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
          <div className="relative container mx-auto px-4 sm:px-6 pb-8">
            <nav className="text-white/60 text-sm mb-2">
              <a href="/" className="hover:text-white transition-colors">
                Beranda
              </a>
              <span className="mx-2">/</span>
              <span className="text-white">Produk Mitsubishi</span>
            </nav>
            <h1 className="text-2xl md:text-4xl font-bold text-white font-display">
              Produk Mitsubishi
            </h1>
            <p className="text-white/80 mt-1 text-sm md:text-base">
              Temukan kendaraan Mitsubishi terbaik untuk kebutuhan Anda
            </p>
          </div>
        </section>

        <div className="container mx-auto px-4 sm:px-6 py-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            {/* Desktop filter buttons */}
            <div
              className="hidden sm:flex border-b border-gray-200"
              data-ocid="mmksi_catalog.filter.tab"
            >
              {(["all", "passenger", "commercial"] as CategoryFilter[]).map(
                (cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setCategory(cat);
                      setPage(1);
                    }}
                    className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                      category === cat
                        ? "border-[#CC0000] text-[#CC0000]"
                        : "border-transparent text-gray-600 hover:text-gray-900"
                    }`}
                    data-ocid={`mmksi_catalog.filter.${cat}`}
                  >
                    {cat === "all"
                      ? "Semua"
                      : cat === "passenger"
                        ? "Passenger"
                        : "Commercial"}
                  </button>
                ),
              )}
            </div>
            {/* Mobile filter dropdown */}
            <select
              className="sm:hidden border border-gray-200 px-3 py-2 text-sm bg-white w-full"
              value={category}
              onChange={(e) => {
                setCategory(e.target.value as CategoryFilter);
                setPage(1);
              }}
              data-ocid="mmksi_catalog.filter.select"
            >
              <option value="all">Semua Kategori</option>
              <option value="passenger">Passenger</option>
              <option value="commercial">Commercial</option>
            </select>
            {/* View toggle — desktop and mobile */}
            <div className="flex gap-2 self-end sm:self-auto">
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                className={`p-2 border transition-colors ${
                  viewMode === "grid"
                    ? "bg-[#CC0000] text-white border-[#CC0000]"
                    : "border-gray-200 text-gray-600 hover:bg-gray-50"
                }`}
                aria-label="Grid view"
                data-ocid="mmksi_catalog.grid_toggle"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode("list")}
                className={`p-2 border transition-colors ${
                  viewMode === "list"
                    ? "bg-[#CC0000] text-white border-[#CC0000]"
                    : "border-gray-200 text-gray-600 hover:bg-gray-50"
                }`}
                aria-label="List view"
                data-ocid="mmksi_catalog.list_toggle"
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>

          {isLoading ? (
            viewMode === "grid" ? (
              <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                  <GridSkeleton key={n} />
                ))}
              </div>
            ) : (
              <div className="max-w-7xl mx-auto space-y-3">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                  <ListSkeleton key={n} />
                ))}
              </div>
            )
          ) : filtered.length === 0 ? (
            <div
              className="text-center py-20"
              data-ocid="mmksi_catalog.empty_state"
            >
              <div className="text-6xl mb-4">🚗</div>
              <p className="text-xl font-semibold text-gray-700">
                Belum ada produk tersedia
              </p>
              <p className="text-gray-400 mt-2 text-sm">
                Coba pilih kategori lain atau hubungi sales kami
              </p>
            </div>
          ) : viewMode === "grid" ? (
            <div
              className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6"
              data-ocid="mmksi_catalog.list"
            >
              {paginated.map((p, idx) => (
                <MmksiProductCardGrid
                  key={String(p.id)}
                  product={p}
                  idx={idx}
                />
              ))}
            </div>
          ) : (
            <div
              className="max-w-7xl mx-auto space-y-3"
              data-ocid="mmksi_catalog.list"
            >
              {paginated.map((p, idx) => (
                <MmksiProductCardList
                  key={String(p.id)}
                  product={p}
                  idx={idx}
                />
              ))}
            </div>
          )}

          {totalPages > 1 && (
            <div
              className="flex justify-center gap-2 mt-8"
              data-ocid="mmksi_catalog.pagination"
            >
              <button
                type="button"
                disabled={page === 1}
                onClick={() => setPage((p) => p - 1)}
                className="px-4 py-2 text-sm border border-gray-200 text-gray-700 hover:bg-gray-50 disabled:opacity-40"
                data-ocid="mmksi_catalog.pagination_prev"
              >
                ← Prev
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setPage(n)}
                  className={`px-4 py-2 text-sm border ${page === n ? "bg-[#CC0000] text-white border-[#CC0000]" : "border-gray-200 text-gray-700 hover:bg-gray-50"}`}
                >
                  {n}
                </button>
              ))}
              <button
                type="button"
                disabled={page === totalPages}
                onClick={() => setPage((p) => p + 1)}
                className="px-4 py-2 text-sm border border-gray-200 text-gray-700 hover:bg-gray-50 disabled:opacity-40"
                data-ocid="mmksi_catalog.pagination_next"
              >
                Next →
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
