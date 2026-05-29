import { SEOHead } from "@/components/SEOHead";
import {
  useActivePromos,
  useBlogPosts,
  useFusoProducts,
  useMediaUrl,
  useMmksiProducts,
} from "@/hooks/useBackend";
import type {
  BlogPost,
  FusoProduct,
  MmksiProduct,
  Promo,
} from "@/hooks/useBackend";
import { formatDate } from "@/utils/formatters";
import { Link, useSearch } from "@tanstack/react-router";
import { BookOpen, Car, Search as SearchIcon, Tag, Truck } from "lucide-react";
import { useCallback, useState } from "react";

type TabId = "all" | "mmksi" | "fuso" | "promo" | "artikel";
const TABS: { id: TabId; label: string; icon: React.ElementType }[] = [
  { id: "all", label: "Semua", icon: SearchIcon },
  { id: "mmksi", label: "MMKSI", icon: Car },
  { id: "fuso", label: "Fuso", icon: Truck },
  { id: "promo", label: "Promo", icon: Tag },
  { id: "artikel", label: "Artikel", icon: BookOpen },
];

function highlight(text: string, query: string): React.ReactNode {
  if (!query.trim()) return text;
  const idx = text.toLowerCase().indexOf(query.toLowerCase());
  if (idx === -1) return text;
  return (
    <>
      {text.slice(0, idx)}
      <mark className="bg-[#F6C20B]/40 text-foreground px-0.5">
        {text.slice(idx, idx + query.length)}
      </mark>
      {text.slice(idx + query.length)}
    </>
  );
}

function MmksiResultCard({ p, q }: { p: MmksiProduct; q: string }) {
  const imgUrl = useMediaUrl(p.heroMediaId);
  const validImg = imgUrl?.startsWith("https://") ? imgUrl : null;
  return (
    <Link
      to="/mmksi/$slug"
      params={{ slug: p.slug }}
      className="flex items-center gap-3 bg-card border border-border p-3 hover:shadow-sm transition-shadow"
      data-ocid="search.mmksi.item"
    >
      <div className="w-16 h-12 bg-muted overflow-hidden flex-shrink-0">
        {validImg ? (
          <img
            src={validImg}
            alt={p.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <Car className="w-5 h-5 text-muted-foreground m-auto mt-3" />
        )}
      </div>
      <div className="min-w-0">
        <p className="font-semibold text-sm text-foreground">
          {highlight(p.name, q)}
        </p>
        <p className="text-xs text-muted-foreground">{p.category}</p>
      </div>
    </Link>
  );
}

function FusoResultCard({ p, q }: { p: FusoProduct; q: string }) {
  const imgUrl = useMediaUrl(p.mainImageId);
  const validImg = imgUrl?.startsWith("https://") ? imgUrl : null;
  const categorySlug =
    p.category === "light_duty"
      ? "light-duty"
      : p.category === "medium_duty"
        ? "medium-duty"
        : "tractor-head";
  return (
    <Link
      to="/fuso/$category/$slug"
      params={{ category: categorySlug, slug: p.slug } as never}
      className="flex items-center gap-3 bg-card border border-border p-3 hover:shadow-sm transition-shadow"
      data-ocid="search.fuso.item"
    >
      <div className="w-16 h-12 bg-muted overflow-hidden flex-shrink-0">
        {validImg ? (
          <img
            src={validImg}
            alt={p.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <Truck className="w-5 h-5 text-muted-foreground m-auto mt-3" />
        )}
      </div>
      <div className="min-w-0">
        <p className="font-semibold text-sm text-foreground">
          {highlight(p.name, q)}
        </p>
        <p className="text-xs text-muted-foreground">
          {p.category.replace("_", " ")} · {p.subcategory}
        </p>
      </div>
    </Link>
  );
}

function PromoResultCard({ p, q }: { p: Promo; q: string }) {
  const bannerUrl = useMediaUrl(p.bannerId);
  const validBanner = bannerUrl?.startsWith("https://") ? bannerUrl : null;
  return (
    <Link
      to="/promo/$slug"
      params={{ slug: p.slug }}
      className="flex items-center gap-3 bg-card border border-border p-3 hover:shadow-sm transition-shadow"
      data-ocid="search.promo.item"
    >
      <div className="w-16 h-12 bg-muted overflow-hidden flex-shrink-0">
        {validBanner ? (
          <img
            src={validBanner}
            alt={p.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <Tag className="w-5 h-5 text-muted-foreground m-auto mt-3" />
        )}
      </div>
      <div className="min-w-0">
        <p className="font-semibold text-sm text-foreground">
          {highlight(p.title, q)}
        </p>
        <p className="text-xs text-muted-foreground">Promo aktif</p>
      </div>
    </Link>
  );
}

function BlogResultCard({ p, q }: { p: BlogPost; q: string }) {
  const coverUrl = useMediaUrl(p.coverId);
  const validCover = coverUrl?.startsWith("https://") ? coverUrl : null;
  return (
    <Link
      to="/blog/$slug"
      params={{ slug: p.slug }}
      className="flex items-center gap-3 bg-card border border-border p-3 hover:shadow-sm transition-shadow"
      data-ocid="search.blog.item"
    >
      <div className="w-16 h-12 bg-muted overflow-hidden flex-shrink-0">
        {validCover ? (
          <img
            src={validCover}
            alt={p.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <BookOpen className="w-5 h-5 text-muted-foreground m-auto mt-3" />
        )}
      </div>
      <div className="min-w-0">
        <p className="font-semibold text-sm text-foreground">
          {highlight(p.title, q)}
        </p>
        <p className="text-xs text-muted-foreground">
          {p.author} · {formatDate(p.createdAt)}
        </p>
      </div>
    </Link>
  );
}

function ResultSection<T>({
  title,
  icon: Icon,
  items,
  children,
}: {
  title: string;
  icon: React.ElementType;
  items: T[];
  children: (item: T) => React.ReactNode;
}) {
  if (items.length === 0) return null;
  return (
    <div>
      <div className="flex items-center gap-2 mb-3">
        <Icon className="w-4 h-4 text-[#CC0000]" />
        <h2 className="font-bold text-foreground text-sm">{title}</h2>
        <span className="text-xs text-muted-foreground">({items.length})</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
        {items.map((item, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: items have no stable unique id here
          <div key={i}>{children(item)}</div>
        ))}
      </div>
    </div>
  );
}

export default function Search() {
  const searchParams = useSearch({ strict: false }) as { q?: string };
  const [query, setQuery] = useState(searchParams.q ?? "");
  const [activeTab, setActiveTab] = useState<TabId>("all");
  const { data: mmksi } = useMmksiProducts();
  const { data: fuso } = useFusoProducts();
  const { data: promos } = useActivePromos();
  const { data: posts } = useBlogPosts();
  const q = query.toLowerCase().trim();
  const filterMmksi = useCallback(
    () =>
      (mmksi ?? []).filter(
        (p) => p.isActive && (!q || p.name.toLowerCase().includes(q)),
      ),
    [mmksi, q],
  );
  const filterFuso = useCallback(
    () =>
      (fuso ?? []).filter(
        (p) => p.isActive && (!q || p.name.toLowerCase().includes(q)),
      ),
    [fuso, q],
  );
  const filterPromo = useCallback(
    () => (promos ?? []).filter((p) => !q || p.title.toLowerCase().includes(q)),
    [promos, q],
  );
  const filterBlog = useCallback(
    () =>
      (posts ?? []).filter(
        (p) =>
          p.isActive &&
          (!q ||
            p.title.toLowerCase().includes(q) ||
            p.summary.toLowerCase().includes(q)),
      ),
    [posts, q],
  );
  const mmksiResults = filterMmksi();
  const fusoResults = filterFuso();
  const promoResults = filterPromo();
  const blogResults = filterBlog();
  const totalResults =
    mmksiResults.length +
    fusoResults.length +
    promoResults.length +
    blogResults.length;

  return (
    <>
      <SEOHead title="Pencarian – Mitsubishi Srikandi Subang" />
      <div>
        <section
          className="w-full h-[160px] md:h-[250px] bg-[#262729] flex items-center justify-center"
          data-ocid="search.hero"
        >
          <div className="container mx-auto px-4 sm:px-6 flex flex-col items-center justify-center text-center gap-3">
            <SearchIcon className="w-8 h-8 text-white mb-2" size={32} />
            <h1 className="text-2xl font-bold text-white">Stay Connected</h1>
            <h2 className="text-white/80 text-sm font-normal">
              Cari kendaraan, promo dan artikel.
            </h2>
            <div className="relative w-full max-w-xl mt-1">
              <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ketik kata kunci pencarian..."
                className="w-full pl-12 pr-4 py-3 text-sm bg-white text-foreground focus:outline-none focus:ring-2 focus:ring-[#F6C20B]"
                data-ocid="search.query_input"
              />
            </div>
          </div>
        </section>
        <section className="border-b border-border bg-card sticky top-0 z-10">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="flex overflow-x-auto">
              {TABS.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveTab(id)}
                  className={`flex items-center gap-1.5 px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                    activeTab === id
                      ? "border-[#CC0000] text-[#CC0000]"
                      : "border-transparent text-muted-foreground hover:text-foreground"
                  }`}
                  data-ocid={`search.${id}_tab`}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </button>
              ))}
            </div>
          </div>
        </section>
        <section className="container mx-auto px-4 sm:px-6 py-8">
          {query && (
            <p className="text-sm text-muted-foreground mb-6">
              Menampilkan <strong>{totalResults}</strong> hasil untuk &ldquo;
              <strong>{query}</strong>&rdquo;
            </p>
          )}
          {totalResults === 0 && query ? (
            <div
              className="flex flex-col items-center justify-center py-20 text-center gap-3"
              data-ocid="search.empty_state"
            >
              <SearchIcon className="w-12 h-12 text-muted-foreground" />
              <p className="text-lg font-semibold text-muted-foreground">
                Tidak ada hasil
              </p>
              <p className="text-sm text-muted-foreground">
                Coba kata kunci yang berbeda.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-8">
              {(activeTab === "all" || activeTab === "mmksi") && (
                <ResultSection
                  title="Mitsubishi MMKSI"
                  icon={Car}
                  items={mmksiResults}
                >
                  {(p) => <MmksiResultCard p={p} q={query} />}
                </ResultSection>
              )}
              {(activeTab === "all" || activeTab === "fuso") && (
                <ResultSection
                  title="Mitsubishi Fuso"
                  icon={Truck}
                  items={fusoResults}
                >
                  {(p) => <FusoResultCard p={p} q={query} />}
                </ResultSection>
              )}
              {(activeTab === "all" || activeTab === "promo") && (
                <ResultSection title="Promo" icon={Tag} items={promoResults}>
                  {(p) => <PromoResultCard p={p} q={query} />}
                </ResultSection>
              )}
              {(activeTab === "all" || activeTab === "artikel") && (
                <ResultSection
                  title="Blog & Artikel"
                  icon={BookOpen}
                  items={blogResults}
                >
                  {(p) => <BlogResultCard p={p} q={query} />}
                </ResultSection>
              )}
              {!query && (
                <div
                  className="text-center py-16 text-muted-foreground"
                  data-ocid="search.empty_state"
                >
                  <SearchIcon className="w-10 h-10 mx-auto mb-3 opacity-40" />
                  <p>Masukkan kata kunci untuk mulai mencari.</p>
                </div>
              )}
            </div>
          )}
        </section>
      </div>
    </>
  );
}
