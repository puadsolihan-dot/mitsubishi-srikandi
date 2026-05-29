import { b as useParams, r as reactExports, j as jsxRuntimeExports } from "./index-CCHKn2xg.js";
import { F as FusoCategory, L as LeadSource } from "./backend-CjLMck42.js";
import { S as SEOHead } from "./SEOHead-CaUrdzOp.js";
import { f as useFusoProducts, i as useHeroSettings, h as useMediaUrl, q as useAddLead } from "./useBackend-iwgN5fY8.js";
import { b as formatRupiah } from "./formatters-DeOyLkql.js";
import { u as ue } from "./index-p-DJzLLc.js";
import { L as LayoutGrid, a as List } from "./list-ClYl34PX.js";
import "./createLucideIcon-DNEW2LbA.js";
const CATEGORY_META = {
  "light-duty": {
    label: "Light Duty",
    title: "Fuso Light Duty — Truk Ringan Mitsubishi",
    heroKey: "fusoLightDutyHeroId",
    apiValue: FusoCategory.light_duty,
    subCategories: ["All", "Economical", "Power", "Speed", "Capacity", "Bus"]
  },
  "medium-duty": {
    label: "Medium Duty",
    title: "Fuso Medium Duty — Truk Menengah Mitsubishi",
    heroKey: "fusoMediumDutyHeroId",
    apiValue: FusoCategory.medium_duty,
    subCategories: ["All", "4x2", "6x2", "6x4"]
  },
  "tractor-head": {
    label: "Tractor Head",
    title: "Fuso Tractor Head — Kepala Traktor Mitsubishi",
    heroKey: "fusoTractorHeadHeroId",
    apiValue: FusoCategory.tractor_head,
    subCategories: ["All", "4x2", "6x4"]
  }
};
function FusoHeroImage({ heroId }) {
  const url = useMediaUrl(heroId ?? null);
  const validUrl = (url == null ? void 0 : url.startsWith("https://")) ? url : null;
  if (!validUrl) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "img",
    {
      src: validUrl,
      alt: "Fuso Hero",
      className: "absolute inset-0 w-full h-full object-cover opacity-60"
    }
  );
}
function GridCardImage({
  mediaId,
  name
}) {
  const url = useMediaUrl(mediaId ?? null);
  const validUrl = (url == null ? void 0 : url.startsWith("https://")) ? url : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-hidden", children: validUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
    "img",
    {
      src: validUrl,
      alt: name,
      className: "aspect-video object-cover w-full hover:scale-105 transition-transform duration-500",
      loading: "lazy"
    }
  ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-video bg-gradient-to-br from-gray-800 to-gray-700 flex items-center justify-center text-3xl", children: "🚚" }) });
}
function ListCardImage({
  mediaId,
  name
}) {
  const url = useMediaUrl(mediaId ?? null);
  const validUrl = (url == null ? void 0 : url.startsWith("https://")) ? url : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-hidden w-48 flex-shrink-0", children: validUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
    "img",
    {
      src: validUrl,
      alt: name,
      className: "object-cover h-full hover:scale-105 transition-transform duration-500 w-full",
      loading: "lazy"
    }
  ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full min-h-[100px] bg-gray-800 flex items-center justify-center text-2xl", children: "🚚" }) });
}
function FusoGridCard({
  product,
  idx,
  category
}) {
  var _a;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "a",
    {
      href: `/fuso/${category}/${product.slug}`,
      className: "block",
      "data-ocid": `fuso_catalog.item.${idx + 1}`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-none overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 bg-white border border-gray-100 h-full flex flex-col", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(GridCardImage, { mediaId: product.mainImageId, name: product.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-2 md:p-4 bg-[#F9FAFB] flex flex-col flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-base font-bold text-gray-900 mt-2 hover:text-[#FE5E00] transition-colors", children: product.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-gray-500 mt-2 line-clamp-2 leading-relaxed hidden md:block", children: (_a = product.description) == null ? void 0 : _a.replace(/<[^>]*>/g, "") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-gray-700 mt-2", children: [
            "Harga Chassis:",
            " ",
            product.priceChassisMin ? formatRupiah(Number(product.priceChassisMin)) : "Hubungi Kami"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-gray-100 mt-2 md:mt-4 pt-2 md:pt-4 mt-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-bold text-[#FE5E00]", children: "Lihat Detail ->" }) })
        ] })
      ] })
    }
  );
}
function FusoListCard({
  product,
  idx,
  category
}) {
  var _a;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "a",
    {
      href: `/fuso/${category}/${product.slug}`,
      className: "block",
      "data-ocid": `fuso_catalog.item.${idx + 1}`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-none overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 bg-white border border-gray-100 flex flex-row", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-2 md:p-4 bg-[#F9FAFB] flex flex-col flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-base font-bold text-gray-900 mt-2 hover:text-[#FE5E00] transition-colors", children: product.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-gray-500 mt-2 line-clamp-1", children: (_a = product.description) == null ? void 0 : _a.replace(/<[^>]*>/g, "") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between mt-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-gray-700", children: [
            "Harga mulai:",
            " ",
            product.priceChassisMin ? formatRupiah(Number(product.priceChassisMin)) : "Hubungi Kami"
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-gray-100 mt-2 md:mt-4 pt-2 md:pt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-bold text-[#FE5E00]", children: "Lihat Detail ->" }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ListCardImage, { mediaId: product.mainImageId, name: product.name })
      ] })
    }
  );
}
function GridSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6", children: Array.from({ length: 8 }).map((_, n) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "rounded-none border border-gray-100 overflow-hidden animate-pulse",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-video bg-gray-200" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3 bg-[#F9FAFB]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4 bg-gray-200 rounded w-3/4 mt-2" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 bg-gray-200 rounded w-full mt-3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 bg-gray-200 rounded w-2/3 mt-1" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 bg-gray-200 rounded w-1/2 mt-3" })
        ] })
      ]
    },
    `skel-${n + 1}`
  )) });
}
function ListSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: Array.from({ length: 5 }).map((_, n) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "border border-gray-100 flex animate-pulse",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 p-4 bg-[#F9FAFB]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4 bg-gray-200 rounded w-2/3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 bg-gray-200 rounded w-full mt-2" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 bg-gray-200 rounded w-1/2 mt-2" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-48 bg-gray-200 flex-shrink-0" })
      ]
    },
    `skel-${n + 1}`
  )) });
}
function FleetCTAForm({
  categorySlug,
  categoryLabel
}) {
  const addLead = useAddLead();
  const [submitting, setSubmitting] = reactExports.useState(false);
  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const nama = form.elements.namedItem("nama").value;
    const telepon = form.elements.namedItem("telepon").value;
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
          url: window.location.href
        })
      });
      ue.success(
        "Penawaran berhasil dikirim! Tim kami akan segera menghubungi Anda."
      );
      form.reset();
    } catch {
      ue.error("Gagal mengirim. Coba lagi.");
    } finally {
      setSubmitting(false);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "section",
    {
      className: "bg-gray-900 py-12 px-4 mt-12",
      "data-ocid": "fuso_catalog.fleet_cta",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-xl mx-auto text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl font-bold text-white mb-2", children: "Penawaran Fleet Mitsubishi Fuso" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-gray-300 mb-6 text-sm", children: [
          "Dapatkan penawaran terbaik untuk pembelian armada kendaraan Fuso",
          " ",
          categoryLabel
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "form",
          {
            onSubmit: handleSubmit,
            className: "space-y-3",
            "data-ocid": "fuso_catalog.fleet_form",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  name: "nama",
                  placeholder: "Nama Lengkap",
                  required: true,
                  className: "w-full px-4 py-3 rounded-none bg-white text-gray-900 text-sm outline-none focus:ring-2 focus:ring-[#FE5E00]",
                  "data-ocid": "fuso_catalog.fleet_name_input"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  name: "telepon",
                  placeholder: "No. Telephone",
                  required: true,
                  className: "w-full px-4 py-3 rounded-none bg-white text-gray-900 text-sm outline-none focus:ring-2 focus:ring-[#FE5E00]",
                  "data-ocid": "fuso_catalog.fleet_phone_input"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "submit",
                  disabled: submitting,
                  className: "w-full bg-[#FE5E00] text-white font-bold py-3 text-sm hover:bg-orange-600 transition-colors disabled:opacity-60",
                  "data-ocid": "fuso_catalog.fleet_submit_button",
                  children: submitting ? "Mengirim..." : "Minta Penawaran"
                }
              )
            ]
          }
        )
      ] })
    }
  );
}
function FusoCatalog() {
  const { category = "light-duty" } = useParams({ strict: false });
  const [subCat, setSubCat] = reactExports.useState("All");
  const [viewMode, setViewMode] = reactExports.useState("grid");
  const [page, setPage] = reactExports.useState(1);
  const [search, setSearch] = reactExports.useState("");
  const PER_PAGE = 12;
  const meta = CATEGORY_META[category] ?? CATEGORY_META["light-duty"];
  const { data: allProducts = [], isLoading } = useFusoProducts(meta.apiValue);
  const { data: heroSettings } = useHeroSettings();
  const heroId = heroSettings == null ? void 0 : heroSettings[meta.heroKey];
  const filtered = allProducts.filter((p) => {
    if (!p.isActive) return false;
    if (search && !p.name.toLowerCase().includes(search.toLowerCase()))
      return false;
    if (subCat === "All") return true;
    return p.subcategory.toLowerCase().replace(/\s/g, "") === subCat.toLowerCase().replace(/\s/g, "");
  });
  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SEOHead,
      {
        title: meta.title,
        description: `Katalog lengkap Mitsubishi Fuso ${meta.label} — temukan kendaraan terbaik untuk bisnis Anda.`
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "section",
        {
          className: "w-full h-[160px] md:h-[520px] relative flex items-end overflow-hidden",
          style: { background: "#1a1c1e" },
          "data-ocid": "fuso_catalog.hero",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(FusoHeroImage, { heroId }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative container mx-auto px-4 sm:px-6 pb-8", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "text-white/60 text-sm mb-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "/", className: "hover:text-white transition-colors", children: "Beranda" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mx-2", children: "/" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "/fuso", className: "hover:text-white transition-colors", children: "Fuso" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mx-2", children: "/" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white", children: meta.label })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden md:block", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl md:text-4xl font-bold text-white font-display", children: meta.label }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-white/80 mt-1 text-sm md:text-base", children: [
                  "Mitsubishi Fuso ",
                  meta.label,
                  " — handal, bertenaga, dan ekonomis"
                ] })
              ] })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 sm:px-6 py-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3 w-full sm:w-auto", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "hidden sm:flex border-b border-gray-200",
                "data-ocid": "fuso_catalog.filter.tab",
                children: meta.subCategories.map((sc) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => {
                      setSubCat(sc);
                      setPage(1);
                    },
                    className: `px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${subCat === sc ? "border-[#FE5E00] text-[#FE5E00]" : "border-transparent text-gray-600 hover:text-gray-900"}`,
                    "data-ocid": `fuso_catalog.filter.${sc.toLowerCase()}`,
                    children: sc
                  },
                  sc
                ))
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "select",
              {
                className: "sm:hidden border border-gray-200 px-3 py-2 text-sm bg-white",
                value: subCat,
                onChange: (e) => {
                  setSubCat(e.target.value);
                  setPage(1);
                },
                "data-ocid": "fuso_catalog.filter.select",
                children: meta.subCategories.map((sc) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: sc, children: sc }, sc))
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "search",
                  placeholder: "Cari kendaraan...",
                  value: search,
                  onChange: (e) => {
                    setSearch(e.target.value);
                    setPage(1);
                  },
                  className: "border border-gray-200 px-3 py-2 text-sm pl-8 w-full sm:w-48",
                  "data-ocid": "fuso_catalog.search_input"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "svg",
                {
                  className: "absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400",
                  fill: "none",
                  stroke: "currentColor",
                  viewBox: "0 0 24 24",
                  "aria-hidden": "true",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "path",
                    {
                      strokeLinecap: "round",
                      strokeLinejoin: "round",
                      strokeWidth: 2,
                      d: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    }
                  )
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setViewMode("grid"),
                className: `p-2 border ${viewMode === "grid" ? "bg-[#FE5E00] text-white border-[#FE5E00]" : "border-gray-200 text-gray-600"}`,
                "aria-label": "Grid view",
                "data-ocid": "fuso_catalog.grid_toggle",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(LayoutGrid, { className: "w-4 h-4" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setViewMode("list"),
                className: `p-2 border ${viewMode === "list" ? "bg-[#FE5E00] text-white border-[#FE5E00]" : "border-gray-200 text-gray-600"}`,
                "aria-label": "List view",
                "data-ocid": "fuso_catalog.list_toggle",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(List, { className: "w-4 h-4" })
              }
            )
          ] })
        ] }),
        isLoading ? viewMode === "grid" ? /* @__PURE__ */ jsxRuntimeExports.jsx(GridSkeleton, {}) : /* @__PURE__ */ jsxRuntimeExports.jsx(ListSkeleton, {}) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "text-center py-20",
            "data-ocid": "fuso_catalog.empty_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-6xl mb-4", children: "🚚" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl font-semibold text-gray-700", children: "Belum ada produk" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-400 mt-2 text-sm", children: "Coba filter lain atau hubungi kami" })
            ]
          }
        ) : viewMode === "grid" ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6",
            "data-ocid": "fuso_catalog.list",
            children: paginated.map((p, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              FusoGridCard,
              {
                product: p,
                idx,
                category
              },
              String(p.id)
            ))
          }
        ) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", "data-ocid": "fuso_catalog.list", children: paginated.map((p, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          FusoListCard,
          {
            product: p,
            idx,
            category
          },
          String(p.id)
        )) }),
        totalPages > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex justify-center gap-2 mt-8",
            "data-ocid": "fuso_catalog.pagination",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  disabled: page === 1,
                  onClick: () => setPage((p) => p - 1),
                  className: "px-4 py-2 text-sm border border-gray-200 text-gray-700 hover:bg-gray-50 disabled:opacity-40",
                  "data-ocid": "fuso_catalog.pagination_prev",
                  children: "← Prev"
                }
              ),
              Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setPage(n),
                  className: `px-4 py-2 text-sm border ${page === n ? "bg-[#FE5E00] text-white border-[#FE5E00]" : "border-gray-200 text-gray-700 hover:bg-gray-50"}`,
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
                  "data-ocid": "fuso_catalog.pagination_next",
                  children: "Next →"
                }
              )
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FleetCTAForm, { categorySlug: category, categoryLabel: meta.label })
    ] })
  ] });
}
export {
  FusoCatalog as default
};
