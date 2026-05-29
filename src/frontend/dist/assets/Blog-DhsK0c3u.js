import { r as reactExports, j as jsxRuntimeExports, L as Link } from "./index-CCHKn2xg.js";
import { S as SEOHead } from "./SEOHead-CaUrdzOp.js";
import { g as useBlogPosts, A as useBlogCategories, h as useMediaUrl } from "./useBackend-iwgN5fY8.js";
import { r as readingTime, a as formatDate } from "./formatters-DeOyLkql.js";
import { B as BookOpen } from "./book-open-BIThnwoo.js";
import { C as ChevronDown } from "./chevron-down-C9uTp7BJ.js";
import { S as Search } from "./search-DdKdCuj0.js";
import { c as createLucideIcon } from "./createLucideIcon-DNEW2LbA.js";
import "./backend-CjLMck42.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",
      key: "c3ymky"
    }
  ]
];
const Heart = createLucideIcon("heart", __iconNode);
const PAGE_SIZE = 12;
function BlogCard({
  post,
  categories
}) {
  const coverUrl = useMediaUrl(post.coverId);
  const category = categories.find((c) => c.id === post.categoryId);
  const mins = readingTime(post.content);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Link,
    {
      to: "/blog/$slug",
      params: { slug: post.slug },
      className: "group bg-card border border-border overflow-hidden block hover:shadow-md transition-shadow",
      "data-ocid": "blog.card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-video bg-muted overflow-hidden", children: coverUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: coverUrl,
            alt: post.title,
            className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full flex items-center justify-center bg-muted", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-10 h-10 text-muted-foreground" }) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 flex flex-col gap-2", children: [
          category && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-[#CC0000] uppercase tracking-wide", children: category.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-bold text-foreground line-clamp-2 leading-snug group-hover:text-[#CC0000] transition-colors", children: post.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground line-clamp-2", children: post.summary }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-xs text-muted-foreground mt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              post.author,
              " · ",
              formatDate(post.createdAt)
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                mins,
                " mnt baca"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-0.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { className: "w-3 h-3" }),
                " 0"
              ] })
            ] })
          ] })
        ] })
      ]
    }
  );
}
function SkeletonCard() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border overflow-hidden animate-pulse", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-video bg-muted" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 flex flex-col gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 bg-muted w-20" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4 bg-muted w-full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 bg-muted w-5/6" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 bg-muted w-24" })
    ] })
  ] });
}
function Blog() {
  var _a;
  const { data: posts, isLoading: postsLoading } = useBlogPosts();
  const { data: categories, isLoading: catsLoading } = useBlogCategories();
  const [activeCat, setActiveCat] = reactExports.useState("all");
  const [search, setSearch] = reactExports.useState("");
  const [page, setPage] = reactExports.useState(1);
  const [catDropdown, setCatDropdown] = reactExports.useState(false);
  const isLoading = postsLoading || catsLoading;
  const activePosts = (posts ?? []).filter((p) => p.isActive);
  const filtered = activePosts.filter((p) => {
    const matchCat = activeCat === "all" || p.categoryId.toString() === activeCat;
    const matchSearch = !search || p.title.toLowerCase().includes(search.toLowerCase()) || p.summary.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });
  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const changeCategory = (id) => {
    setActiveCat(id);
    setPage(1);
    setCatDropdown(false);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SEOHead,
      {
        title: "Blog & Artikel Otomotif – Mitsubishi Srikandi Subang",
        description: "Tips dan informasi terbaru seputar dunia otomotif."
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "section",
        {
          className: "w-full h-[160px] md:h-[250px] bg-[#CC0000] flex items-center justify-center",
          "data-ocid": "blog.hero",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 sm:px-6 flex flex-col items-center justify-center text-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-8 h-8 text-white mb-2", size: 32 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-white font-display", children: "Blog & Artikel" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-white/80 text-sm font-normal", children: "Tips dan informasi terbaru seputar dunia otomotif." })
          ] })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "border-b border-border bg-card sticky top-0 z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 sm:px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 py-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden md:flex items-center gap-1 overflow-x-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => changeCategory("all"),
              className: `px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors ${activeCat === "all" ? "text-[#CC0000] border-b-2 border-[#CC0000]" : "text-muted-foreground hover:text-foreground"}`,
              "data-ocid": "blog.filter.tab",
              children: "Semua"
            }
          ),
          (categories ?? []).map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => changeCategory(cat.id.toString()),
              className: `px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors ${activeCat === cat.id.toString() ? "text-[#CC0000] border-b-2 border-[#CC0000]" : "text-muted-foreground hover:text-foreground"}`,
              "data-ocid": "blog.filter.tab",
              children: cat.name
            },
            cat.id.toString()
          ))
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative md:hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => setCatDropdown(!catDropdown),
              className: "flex items-center gap-2 border border-input px-3 py-2 text-sm bg-background",
              "data-ocid": "blog.category_select",
              children: [
                activeCat === "all" ? "Semua" : ((_a = (categories ?? []).find(
                  (c) => c.id.toString() === activeCat
                )) == null ? void 0 : _a.name) ?? "Pilih",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-4 h-4" })
              ]
            }
          ),
          catDropdown && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute top-full left-0 mt-1 bg-card border border-border shadow-lg z-20 min-w-[160px]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => changeCategory("all"),
                className: "block w-full text-left px-4 py-2 text-sm hover:bg-muted",
                children: "Semua"
              }
            ),
            (categories ?? []).map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => changeCategory(cat.id.toString()),
                className: "block w-full text-left px-4 py-2 text-sm hover:bg-muted",
                children: cat.name
              },
              cat.id.toString()
            ))
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative ml-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "text",
              placeholder: "Cari artikel...",
              value: search,
              onChange: (e) => {
                setSearch(e.target.value);
                setPage(1);
              },
              className: "pl-9 pr-3 py-2 border border-input bg-background text-sm focus:outline-none focus:ring-1 focus:ring-[#CC0000] w-48 md:w-64",
              "data-ocid": "blog.search_input"
            }
          )
        ] })
      ] }) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "container mx-auto px-4 sm:px-6 py-10", children: [
        isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6", children: [1, 2, 3, 4, 5, 6].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(SkeletonCard, {}, n)) }),
        !isLoading && paged.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex flex-col items-center justify-center py-20 text-center gap-3",
            "data-ocid": "blog.empty_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-12 h-12 text-muted-foreground" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg font-semibold text-muted-foreground", children: "Artikel tidak ditemukan" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Coba kata kunci lain atau pilih kategori berbeda." })
            ]
          }
        ),
        !isLoading && paged.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6", children: paged.map((post) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          BlogCard,
          {
            post,
            categories: categories ?? []
          },
          post.id.toString()
        )) }),
        totalPages > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-2 mt-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setPage((p) => Math.max(1, p - 1)),
              disabled: page === 1,
              className: "px-3 py-2 border border-input text-sm disabled:opacity-40 hover:bg-muted transition-colors",
              "data-ocid": "blog.pagination_prev",
              children: "‹ Sebelumnya"
            }
          ),
          Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setPage(p),
              className: `px-3 py-2 border text-sm transition-colors ${p === page ? "bg-[#CC0000] text-white border-[#CC0000]" : "border-input hover:bg-muted"}`,
              children: p
            },
            p
          )),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setPage((p) => Math.min(totalPages, p + 1)),
              disabled: page === totalPages,
              className: "px-3 py-2 border border-input text-sm disabled:opacity-40 hover:bg-muted transition-colors",
              "data-ocid": "blog.pagination_next",
              children: "Berikutnya ›"
            }
          )
        ] })
      ] })
    ] })
  ] });
}
export {
  Blog as default
};
