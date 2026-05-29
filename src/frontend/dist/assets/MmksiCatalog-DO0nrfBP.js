import { r as reactExports, j as jsxRuntimeExports } from "./index-CCHKn2xg.js";
import { M as MmksiCategory } from "./backend-CjLMck42.js";
import { S as SEOHead } from "./SEOHead-CaUrdzOp.js";
import { e as useMmksiProducts, i as useHeroSettings, h as useMediaUrl } from "./useBackend-iwgN5fY8.js";
import { b as formatRupiah } from "./formatters-DeOyLkql.js";
import { L as LayoutGrid, a as List } from "./list-ClYl34PX.js";
import "./createLucideIcon-DNEW2LbA.js";
function MmksiHeroImage({ heroId }) {
  const url = useMediaUrl(heroId ?? null);
  const validUrl = (url == null ? void 0 : url.startsWith("https://")) ? url : null;
  if (!validUrl) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "img",
    {
      src: validUrl,
      alt: "Produk Mitsubishi",
      className: "absolute inset-0 w-full h-full object-cover opacity-70"
    }
  );
}
function GridCardImage({
  mediaId,
  name
}) {
  const imgUrl = useMediaUrl(mediaId ?? null);
  const validUrl = (imgUrl == null ? void 0 : imgUrl.startsWith("https://")) ? imgUrl : null;
  if (validUrl) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "img",
      {
        src: validUrl,
        alt: name,
        className: "aspect-video object-cover w-full hover:scale-105 transition-transform duration-500",
        loading: "lazy"
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-video w-full bg-gray-100 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-4xl", children: "🚗" }) });
}
function ListCardImage({
  mediaId,
  name
}) {
  const imgUrl = useMediaUrl(mediaId ?? null);
  const validUrl = (imgUrl == null ? void 0 : imgUrl.startsWith("https://")) ? imgUrl : null;
  if (validUrl) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "img",
      {
        src: validUrl,
        alt: name,
        className: "object-cover h-full hover:scale-105 transition-transform duration-500 w-full",
        loading: "lazy"
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full bg-gray-100 flex items-center justify-center text-2xl", children: "🚗" });
}
function GridSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-none overflow-hidden border border-gray-100 bg-white h-full flex flex-col animate-pulse", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-video w-full bg-gray-200" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-2 md:p-4 bg-[#F9FAFB] flex flex-col flex-1 gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-5 bg-gray-200 rounded w-3/4 mt-2" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4 bg-gray-200 rounded w-full hidden md:block" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4 bg-gray-200 rounded w-5/6 hidden md:block" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between mt-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4 bg-gray-200 rounded w-1/2" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4 bg-gray-200 rounded w-1/5" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-auto pt-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-8 bg-gray-300 rounded w-full" }) })
    ] })
  ] });
}
function ListSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-none overflow-hidden border border-gray-100 bg-white flex flex-row animate-pulse", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-2 md:p-4 bg-[#F9FAFB] flex flex-col flex-1 gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-5 bg-gray-200 rounded w-3/4 mt-2" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4 bg-gray-200 rounded w-full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between mt-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4 bg-gray-200 rounded w-1/2" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4 bg-gray-200 rounded w-1/5" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-gray-100 mt-2 pt-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4 bg-gray-200 rounded w-1/4" }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-48 flex-shrink-0 bg-gray-200" })
  ] });
}
function MmksiProductCardGrid({
  product,
  idx
}) {
  const basePrice = product.basePrice ? Number(product.basePrice) : 0;
  const excerpt = product.description ? product.description.replace(/<[^>]*>/g, "").slice(0, 100) : "";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "a",
    {
      href: `/mmksi/${product.slug}`,
      className: "block",
      "data-ocid": `mmksi_catalog.item.${idx + 1}`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-none overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 bg-white border border-gray-100 h-full flex flex-col", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(GridCardImage, { mediaId: product.heroMediaId, name: product.name }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-2 md:p-4 bg-[#F9FAFB] flex flex-col flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-base font-bold text-gray-900 mt-2 hover:text-[#CC0000] transition-colors", children: product.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-gray-500 mt-2 line-clamp-2 leading-relaxed hidden md:block", children: excerpt }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-gray-700", children: [
              "Harga mulai:",
              " ",
              basePrice > 0 ? formatRupiah(basePrice) : "Hubungi Kami"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-gray-500", children: [
              product.variantCount ?? 0,
              " Varian"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-auto pt-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              className: "w-full text-xs font-bold text-white bg-[#CC0000] px-3 py-2",
              "data-ocid": `mmksi_catalog.detail_button.${idx + 1}`,
              children: "Lihat Detail"
            }
          ) })
        ] })
      ] })
    }
  );
}
function MmksiProductCardList({
  product,
  idx
}) {
  const basePrice = product.basePrice ? Number(product.basePrice) : 0;
  const excerpt = product.description ? product.description.replace(/<[^>]*>/g, "").slice(0, 120) : "";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "a",
    {
      href: `/mmksi/${product.slug}`,
      className: "block",
      "data-ocid": `mmksi_catalog.item.${idx + 1}`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-none overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 bg-white border border-gray-100 flex flex-row", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-2 md:p-4 bg-[#F9FAFB] flex flex-col flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-base font-bold text-gray-900 mt-2 hover:text-[#CC0000] transition-colors", children: product.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-gray-500 mt-2 line-clamp-1", children: excerpt }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-gray-700", children: [
              "Harga mulai:",
              " ",
              basePrice > 0 ? formatRupiah(basePrice) : "Hubungi Kami"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-gray-500", children: [
              product.variantCount ?? 0,
              " Varian"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-gray-100 mt-2 md:mt-4 pt-2 md:pt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-bold text-[#CC0000]", children: "Lihat Detail ->" }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-hidden w-48 flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ListCardImage, { mediaId: product.heroMediaId, name: product.name }) })
      ] })
    }
  );
}
function MmksiCatalog() {
  const [category, setCategory] = reactExports.useState("all");
  const [viewMode, setViewMode] = reactExports.useState("grid");
  const [page, setPage] = reactExports.useState(1);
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
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SEOHead,
      {
        title: "Katalog Mitsubishi | Mitsubishi Srikandi Subang",
        description: "Katalog lengkap produk Mitsubishi MMKSI — Xpander, Pajero Sport, Xforce, Triton, L300 dan lainnya."
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "section",
        {
          className: "w-full h-40 md:h-[30rem] relative flex items-end overflow-hidden",
          style: { background: "#1a1c1e" },
          "data-ocid": "mmksi_catalog.hero",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MmksiHeroImage, { heroId: heroSettings == null ? void 0 : heroSettings.mmksiCatalogHeroId }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative container mx-auto px-4 sm:px-6 pb-8", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "text-white/60 text-sm mb-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "/", className: "hover:text-white transition-colors", children: "Beranda" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mx-2", children: "/" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white", children: "Produk Mitsubishi" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl md:text-4xl font-bold text-white font-display", children: "Produk Mitsubishi" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/80 mt-1 text-sm md:text-base", children: "Temukan kendaraan Mitsubishi terbaik untuk kebutuhan Anda" })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 sm:px-6 py-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "hidden sm:flex border-b border-gray-200",
              "data-ocid": "mmksi_catalog.filter.tab",
              children: ["all", "passenger", "commercial"].map(
                (cat) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => {
                      setCategory(cat);
                      setPage(1);
                    },
                    className: `px-6 py-3 text-sm font-medium border-b-2 transition-colors ${category === cat ? "border-[#CC0000] text-[#CC0000]" : "border-transparent text-gray-600 hover:text-gray-900"}`,
                    "data-ocid": `mmksi_catalog.filter.${cat}`,
                    children: cat === "all" ? "Semua" : cat === "passenger" ? "Passenger" : "Commercial"
                  },
                  cat
                )
              )
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "select",
            {
              className: "sm:hidden border border-gray-200 px-3 py-2 text-sm bg-white w-full",
              value: category,
              onChange: (e) => {
                setCategory(e.target.value);
                setPage(1);
              },
              "data-ocid": "mmksi_catalog.filter.select",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "all", children: "Semua Kategori" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "passenger", children: "Passenger" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "commercial", children: "Commercial" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 self-end sm:self-auto", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setViewMode("grid"),
                className: `p-2 border transition-colors ${viewMode === "grid" ? "bg-[#CC0000] text-white border-[#CC0000]" : "border-gray-200 text-gray-600 hover:bg-gray-50"}`,
                "aria-label": "Grid view",
                "data-ocid": "mmksi_catalog.grid_toggle",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(LayoutGrid, { className: "w-4 h-4" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setViewMode("list"),
                className: `p-2 border transition-colors ${viewMode === "list" ? "bg-[#CC0000] text-white border-[#CC0000]" : "border-gray-200 text-gray-600 hover:bg-gray-50"}`,
                "aria-label": "List view",
                "data-ocid": "mmksi_catalog.list_toggle",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(List, { className: "w-4 h-4" })
              }
            )
          ] })
        ] }),
        isLoading ? viewMode === "grid" ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6", children: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(GridSkeleton, {}, n)) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto space-y-3", children: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(ListSkeleton, {}, n)) }) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "text-center py-20",
            "data-ocid": "mmksi_catalog.empty_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-6xl mb-4", children: "🚗" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl font-semibold text-gray-700", children: "Belum ada produk tersedia" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-400 mt-2 text-sm", children: "Coba pilih kategori lain atau hubungi sales kami" })
            ]
          }
        ) : viewMode === "grid" ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6",
            "data-ocid": "mmksi_catalog.list",
            children: paginated.map((p, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              MmksiProductCardGrid,
              {
                product: p,
                idx
              },
              String(p.id)
            ))
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "max-w-7xl mx-auto space-y-3",
            "data-ocid": "mmksi_catalog.list",
            children: paginated.map((p, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              MmksiProductCardList,
              {
                product: p,
                idx
              },
              String(p.id)
            ))
          }
        ),
        totalPages > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex justify-center gap-2 mt-8",
            "data-ocid": "mmksi_catalog.pagination",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  disabled: page === 1,
                  onClick: () => setPage((p) => p - 1),
                  className: "px-4 py-2 text-sm border border-gray-200 text-gray-700 hover:bg-gray-50 disabled:opacity-40",
                  "data-ocid": "mmksi_catalog.pagination_prev",
                  children: "← Prev"
                }
              ),
              Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setPage(n),
                  className: `px-4 py-2 text-sm border ${page === n ? "bg-[#CC0000] text-white border-[#CC0000]" : "border-gray-200 text-gray-700 hover:bg-gray-50"}`,
                  children: n
                },
                n
              )),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  disabled: page === totalPages,
                  onClick: () => setPage((p) => p + 1),
                  className: "px-4 py-2 text-sm border border-gray-200 text-gray-700 hover:bg-gray-50 disabled:opacity-40",
                  "data-ocid": "mmksi_catalog.pagination_next",
                  children: "Next →"
                }
              )
            ]
          }
        )
      ] })
    ] })
  ] });
}
export {
  MmksiCatalog as default
};
