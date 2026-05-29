import { c as useSearch, r as reactExports, j as jsxRuntimeExports, L as Link } from "./index-CCHKn2xg.js";
import { S as SEOHead } from "./SEOHead-CaUrdzOp.js";
import { e as useMmksiProducts, f as useFusoProducts, v as useActivePromos, g as useBlogPosts, h as useMediaUrl } from "./useBackend-iwgN5fY8.js";
import { a as formatDate } from "./formatters-DeOyLkql.js";
import { S as Search$1 } from "./search-DdKdCuj0.js";
import { C as Car, T as Truck } from "./truck-YEBtjBTN.js";
import { T as Tag } from "./tag-C_E-oeDz.js";
import { B as BookOpen } from "./book-open-BIThnwoo.js";
import "./backend-CjLMck42.js";
import "./createLucideIcon-DNEW2LbA.js";
const TABS = [
  { id: "all", label: "Semua", icon: Search$1 },
  { id: "mmksi", label: "MMKSI", icon: Car },
  { id: "fuso", label: "Fuso", icon: Truck },
  { id: "promo", label: "Promo", icon: Tag },
  { id: "artikel", label: "Artikel", icon: BookOpen }
];
function highlight(text, query) {
  if (!query.trim()) return text;
  const idx = text.toLowerCase().indexOf(query.toLowerCase());
  if (idx === -1) return text;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    text.slice(0, idx),
    /* @__PURE__ */ jsxRuntimeExports.jsx("mark", { className: "bg-[#F6C20B]/40 text-foreground px-0.5", children: text.slice(idx, idx + query.length) }),
    text.slice(idx + query.length)
  ] });
}
function MmksiResultCard({ p, q }) {
  const imgUrl = useMediaUrl(p.heroMediaId);
  const validImg = (imgUrl == null ? void 0 : imgUrl.startsWith("https://")) ? imgUrl : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Link,
    {
      to: "/mmksi/$slug",
      params: { slug: p.slug },
      className: "flex items-center gap-3 bg-card border border-border p-3 hover:shadow-sm transition-shadow",
      "data-ocid": "search.mmksi.item",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-12 bg-muted overflow-hidden flex-shrink-0", children: validImg ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: validImg,
            alt: p.name,
            className: "w-full h-full object-cover"
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx(Car, { className: "w-5 h-5 text-muted-foreground m-auto mt-3" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm text-foreground", children: highlight(p.name, q) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: p.category })
        ] })
      ]
    }
  );
}
function FusoResultCard({ p, q }) {
  const imgUrl = useMediaUrl(p.mainImageId);
  const validImg = (imgUrl == null ? void 0 : imgUrl.startsWith("https://")) ? imgUrl : null;
  const categorySlug = p.category === "light_duty" ? "light-duty" : p.category === "medium_duty" ? "medium-duty" : "tractor-head";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Link,
    {
      to: "/fuso/$category/$slug",
      params: { category: categorySlug, slug: p.slug },
      className: "flex items-center gap-3 bg-card border border-border p-3 hover:shadow-sm transition-shadow",
      "data-ocid": "search.fuso.item",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-12 bg-muted overflow-hidden flex-shrink-0", children: validImg ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: validImg,
            alt: p.name,
            className: "w-full h-full object-cover"
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx(Truck, { className: "w-5 h-5 text-muted-foreground m-auto mt-3" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm text-foreground", children: highlight(p.name, q) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
            p.category.replace("_", " "),
            " · ",
            p.subcategory
          ] })
        ] })
      ]
    }
  );
}
function PromoResultCard({ p, q }) {
  const bannerUrl = useMediaUrl(p.bannerId);
  const validBanner = (bannerUrl == null ? void 0 : bannerUrl.startsWith("https://")) ? bannerUrl : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Link,
    {
      to: "/promo/$slug",
      params: { slug: p.slug },
      className: "flex items-center gap-3 bg-card border border-border p-3 hover:shadow-sm transition-shadow",
      "data-ocid": "search.promo.item",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-12 bg-muted overflow-hidden flex-shrink-0", children: validBanner ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: validBanner,
            alt: p.title,
            className: "w-full h-full object-cover"
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { className: "w-5 h-5 text-muted-foreground m-auto mt-3" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm text-foreground", children: highlight(p.title, q) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Promo aktif" })
        ] })
      ]
    }
  );
}
function BlogResultCard({ p, q }) {
  const coverUrl = useMediaUrl(p.coverId);
  const validCover = (coverUrl == null ? void 0 : coverUrl.startsWith("https://")) ? coverUrl : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Link,
    {
      to: "/blog/$slug",
      params: { slug: p.slug },
      className: "flex items-center gap-3 bg-card border border-border p-3 hover:shadow-sm transition-shadow",
      "data-ocid": "search.blog.item",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-12 bg-muted overflow-hidden flex-shrink-0", children: validCover ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: validCover,
            alt: p.title,
            className: "w-full h-full object-cover"
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-5 h-5 text-muted-foreground m-auto mt-3" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm text-foreground", children: highlight(p.title, q) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
            p.author,
            " · ",
            formatDate(p.createdAt)
          ] })
        ] })
      ]
    }
  );
}
function ResultSection({
  title,
  icon: Icon,
  items,
  children
}) {
  if (items.length === 0) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-4 h-4 text-[#CC0000]" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-bold text-foreground text-sm", children: title }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
        "(",
        items.length,
        ")"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2", children: items.map((item, i) => (
      // biome-ignore lint/suspicious/noArrayIndexKey: items have no stable unique id here
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: children(item) }, i)
    )) })
  ] });
}
function Search() {
  const searchParams = useSearch({ strict: false });
  const [query, setQuery] = reactExports.useState(searchParams.q ?? "");
  const [activeTab, setActiveTab] = reactExports.useState("all");
  const { data: mmksi } = useMmksiProducts();
  const { data: fuso } = useFusoProducts();
  const { data: promos } = useActivePromos();
  const { data: posts } = useBlogPosts();
  const q = query.toLowerCase().trim();
  const filterMmksi = reactExports.useCallback(
    () => (mmksi ?? []).filter(
      (p) => p.isActive && (!q || p.name.toLowerCase().includes(q))
    ),
    [mmksi, q]
  );
  const filterFuso = reactExports.useCallback(
    () => (fuso ?? []).filter(
      (p) => p.isActive && (!q || p.name.toLowerCase().includes(q))
    ),
    [fuso, q]
  );
  const filterPromo = reactExports.useCallback(
    () => (promos ?? []).filter((p) => !q || p.title.toLowerCase().includes(q)),
    [promos, q]
  );
  const filterBlog = reactExports.useCallback(
    () => (posts ?? []).filter(
      (p) => p.isActive && (!q || p.title.toLowerCase().includes(q) || p.summary.toLowerCase().includes(q))
    ),
    [posts, q]
  );
  const mmksiResults = filterMmksi();
  const fusoResults = filterFuso();
  const promoResults = filterPromo();
  const blogResults = filterBlog();
  const totalResults = mmksiResults.length + fusoResults.length + promoResults.length + blogResults.length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SEOHead, { title: "Pencarian – Mitsubishi Srikandi Subang" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "section",
        {
          className: "w-full h-[160px] md:h-[250px] bg-[#262729] flex items-center justify-center",
          "data-ocid": "search.hero",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 sm:px-6 flex flex-col items-center justify-center text-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Search$1, { className: "w-8 h-8 text-white mb-2", size: 32 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-white", children: "Stay Connected" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-white/80 text-sm font-normal", children: "Cari kendaraan, promo dan artikel." }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-full max-w-xl mt-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Search$1, { className: "absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "text",
                  value: query,
                  onChange: (e) => setQuery(e.target.value),
                  placeholder: "Ketik kata kunci pencarian...",
                  className: "w-full pl-12 pr-4 py-3 text-sm bg-white text-foreground focus:outline-none focus:ring-2 focus:ring-[#F6C20B]",
                  "data-ocid": "search.query_input"
                }
              )
            ] })
          ] })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "border-b border-border bg-card sticky top-0 z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 sm:px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex overflow-x-auto", children: TABS.map(({ id, label, icon: Icon }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => setActiveTab(id),
          className: `flex items-center gap-1.5 px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${activeTab === id ? "border-[#CC0000] text-[#CC0000]" : "border-transparent text-muted-foreground hover:text-foreground"}`,
          "data-ocid": `search.${id}_tab`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-4 h-4" }),
            label
          ]
        },
        id
      )) }) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "container mx-auto px-4 sm:px-6 py-8", children: [
        query && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mb-6", children: [
          "Menampilkan ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: totalResults }),
          " hasil untuk “",
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: query }),
          "”"
        ] }),
        totalResults === 0 && query ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex flex-col items-center justify-center py-20 text-center gap-3",
            "data-ocid": "search.empty_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Search$1, { className: "w-12 h-12 text-muted-foreground" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg font-semibold text-muted-foreground", children: "Tidak ada hasil" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Coba kata kunci yang berbeda." })
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-8", children: [
          (activeTab === "all" || activeTab === "mmksi") && /* @__PURE__ */ jsxRuntimeExports.jsx(
            ResultSection,
            {
              title: "Mitsubishi MMKSI",
              icon: Car,
              items: mmksiResults,
              children: (p) => /* @__PURE__ */ jsxRuntimeExports.jsx(MmksiResultCard, { p, q: query })
            }
          ),
          (activeTab === "all" || activeTab === "fuso") && /* @__PURE__ */ jsxRuntimeExports.jsx(
            ResultSection,
            {
              title: "Mitsubishi Fuso",
              icon: Truck,
              items: fusoResults,
              children: (p) => /* @__PURE__ */ jsxRuntimeExports.jsx(FusoResultCard, { p, q: query })
            }
          ),
          (activeTab === "all" || activeTab === "promo") && /* @__PURE__ */ jsxRuntimeExports.jsx(ResultSection, { title: "Promo", icon: Tag, items: promoResults, children: (p) => /* @__PURE__ */ jsxRuntimeExports.jsx(PromoResultCard, { p, q: query }) }),
          (activeTab === "all" || activeTab === "artikel") && /* @__PURE__ */ jsxRuntimeExports.jsx(
            ResultSection,
            {
              title: "Blog & Artikel",
              icon: BookOpen,
              items: blogResults,
              children: (p) => /* @__PURE__ */ jsxRuntimeExports.jsx(BlogResultCard, { p, q: query })
            }
          ),
          !query && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "text-center py-16 text-muted-foreground",
              "data-ocid": "search.empty_state",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Search$1, { className: "w-10 h-10 mx-auto mb-3 opacity-40" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Masukkan kata kunci untuk mulai mencari." })
              ]
            }
          )
        ] })
      ] })
    ] })
  ] });
}
export {
  Search as default
};
