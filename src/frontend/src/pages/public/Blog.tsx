import { SEOHead } from "@/components/SEOHead";
import {
  useBlogCategories,
  useBlogPosts,
  useMediaUrl,
} from "@/hooks/useBackend";
import type { BlogCategory, BlogPost } from "@/hooks/useBackend";
import { formatDate, readingTime } from "@/utils/formatters";
import { Link } from "@tanstack/react-router";
import { BookOpen, ChevronDown, Heart, Search } from "lucide-react";
import { useState } from "react";

const PAGE_SIZE = 12;

function BlogCard({
  post,
  categories,
}: { post: BlogPost; categories: BlogCategory[] }) {
  const coverUrl = useMediaUrl(post.coverId);
  const category = categories.find((c) => c.id === post.categoryId);
  const mins = readingTime(post.content);
  return (
    <Link
      to="/blog/$slug"
      params={{ slug: post.slug }}
      className="group bg-card border border-border overflow-hidden block hover:shadow-md transition-shadow"
      data-ocid="blog.card"
    >
      <div className="aspect-video bg-muted overflow-hidden">
        {coverUrl ? (
          <img
            src={coverUrl}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-muted">
            <BookOpen className="w-10 h-10 text-muted-foreground" />
          </div>
        )}
      </div>
      <div className="p-4 flex flex-col gap-2">
        {category && (
          <span className="text-xs font-semibold text-[#CC0000] uppercase tracking-wide">
            {category.name}
          </span>
        )}
        <h3 className="font-bold text-foreground line-clamp-2 leading-snug group-hover:text-[#CC0000] transition-colors">
          {post.title}
        </h3>
        <p className="text-sm text-muted-foreground line-clamp-2">
          {post.summary}
        </p>
        <div className="flex items-center justify-between text-xs text-muted-foreground mt-1">
          <span>
            {post.author} · {formatDate(post.createdAt)}
          </span>
          <div className="flex items-center gap-2">
            <span>{mins} mnt baca</span>
            <span className="flex items-center gap-0.5">
              <Heart className="w-3 h-3" /> 0
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

function SkeletonCard() {
  return (
    <div className="bg-card border border-border overflow-hidden animate-pulse">
      <div className="aspect-video bg-muted" />
      <div className="p-4 flex flex-col gap-3">
        <div className="h-3 bg-muted w-20" />
        <div className="h-4 bg-muted w-full" />
        <div className="h-3 bg-muted w-5/6" />
        <div className="h-3 bg-muted w-24" />
      </div>
    </div>
  );
}

export default function Blog() {
  const { data: posts, isLoading: postsLoading } = useBlogPosts();
  const { data: categories, isLoading: catsLoading } = useBlogCategories();
  const [activeCat, setActiveCat] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [catDropdown, setCatDropdown] = useState(false);

  const isLoading = postsLoading || catsLoading;
  const activePosts = (posts ?? []).filter((p) => p.isActive);

  const filtered = activePosts.filter((p) => {
    const matchCat =
      activeCat === "all" || p.categoryId.toString() === activeCat;
    const matchSearch =
      !search ||
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.summary.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const changeCategory = (id: string) => {
    setActiveCat(id);
    setPage(1);
    setCatDropdown(false);
  };

  return (
    <>
      <SEOHead
        title="Blog & Artikel Otomotif – Mitsubishi Srikandi Subang"
        description="Tips dan informasi terbaru seputar dunia otomotif."
      />
      <div>
        <section
          className="w-full h-[160px] md:h-[250px] bg-[#CC0000] flex items-center justify-center"
          data-ocid="blog.hero"
        >
          <div className="container mx-auto px-4 sm:px-6 flex flex-col items-center justify-center text-center gap-2">
            <BookOpen className="w-8 h-8 text-white mb-2" size={32} />
            <h1 className="text-2xl font-bold text-white font-display">
              Blog &amp; Artikel
            </h1>
            <h2 className="text-white/80 text-sm font-normal">
              Tips dan informasi terbaru seputar dunia otomotif.
            </h2>
          </div>
        </section>

        <section className="border-b border-border bg-card sticky top-0 z-10">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="flex items-center gap-4 py-3">
              <div className="hidden md:flex items-center gap-1 overflow-x-auto">
                <button
                  type="button"
                  onClick={() => changeCategory("all")}
                  className={`px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                    activeCat === "all"
                      ? "text-[#CC0000] border-b-2 border-[#CC0000]"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                  data-ocid="blog.filter.tab"
                >
                  Semua
                </button>
                {(categories ?? []).map((cat) => (
                  <button
                    key={cat.id.toString()}
                    type="button"
                    onClick={() => changeCategory(cat.id.toString())}
                    className={`px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                      activeCat === cat.id.toString()
                        ? "text-[#CC0000] border-b-2 border-[#CC0000]"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                    data-ocid="blog.filter.tab"
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
              <div className="relative md:hidden">
                <button
                  type="button"
                  onClick={() => setCatDropdown(!catDropdown)}
                  className="flex items-center gap-2 border border-input px-3 py-2 text-sm bg-background"
                  data-ocid="blog.category_select"
                >
                  {activeCat === "all"
                    ? "Semua"
                    : ((categories ?? []).find(
                        (c) => c.id.toString() === activeCat,
                      )?.name ?? "Pilih")}
                  <ChevronDown className="w-4 h-4" />
                </button>
                {catDropdown && (
                  <div className="absolute top-full left-0 mt-1 bg-card border border-border shadow-lg z-20 min-w-[160px]">
                    <button
                      type="button"
                      onClick={() => changeCategory("all")}
                      className="block w-full text-left px-4 py-2 text-sm hover:bg-muted"
                    >
                      Semua
                    </button>
                    {(categories ?? []).map((cat) => (
                      <button
                        key={cat.id.toString()}
                        type="button"
                        onClick={() => changeCategory(cat.id.toString())}
                        className="block w-full text-left px-4 py-2 text-sm hover:bg-muted"
                      >
                        {cat.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <div className="relative ml-auto">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Cari artikel..."
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setPage(1);
                  }}
                  className="pl-9 pr-3 py-2 border border-input bg-background text-sm focus:outline-none focus:ring-1 focus:ring-[#CC0000] w-48 md:w-64"
                  data-ocid="blog.search_input"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 sm:px-6 py-10">
          {isLoading && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <SkeletonCard key={n} />
              ))}
            </div>
          )}
          {!isLoading && paged.length === 0 && (
            <div
              className="flex flex-col items-center justify-center py-20 text-center gap-3"
              data-ocid="blog.empty_state"
            >
              <BookOpen className="w-12 h-12 text-muted-foreground" />
              <p className="text-lg font-semibold text-muted-foreground">
                Artikel tidak ditemukan
              </p>
              <p className="text-sm text-muted-foreground">
                Coba kata kunci lain atau pilih kategori berbeda.
              </p>
            </div>
          )}
          {!isLoading && paged.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {paged.map((post) => (
                <BlogCard
                  key={post.id.toString()}
                  post={post}
                  categories={categories ?? []}
                />
              ))}
            </div>
          )}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-8">
              <button
                type="button"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="px-3 py-2 border border-input text-sm disabled:opacity-40 hover:bg-muted transition-colors"
                data-ocid="blog.pagination_prev"
              >
                ‹ Sebelumnya
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPage(p)}
                  className={`px-3 py-2 border text-sm transition-colors ${
                    p === page
                      ? "bg-[#CC0000] text-white border-[#CC0000]"
                      : "border-input hover:bg-muted"
                  }`}
                >
                  {p}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="px-3 py-2 border border-input text-sm disabled:opacity-40 hover:bg-muted transition-colors"
                data-ocid="blog.pagination_next"
              >
                Berikutnya ›
              </button>
            </div>
          )}
        </section>
      </div>
    </>
  );
}
