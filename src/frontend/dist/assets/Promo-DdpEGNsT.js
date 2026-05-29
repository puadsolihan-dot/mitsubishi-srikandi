import { j as jsxRuntimeExports } from "./index-CCHKn2xg.js";
import { S as SEOHead } from "./SEOHead-CaUrdzOp.js";
import { v as useActivePromos, i as useHeroSettings, h as useMediaUrl } from "./useBackend-iwgN5fY8.js";
import { a as formatDate } from "./formatters-DeOyLkql.js";
import { T as Tag } from "./tag-C_E-oeDz.js";
import { C as ChevronRight } from "./chevron-right-DS5KIWzN.js";
import "./backend-CjLMck42.js";
import "./createLucideIcon-DNEW2LbA.js";
function PromoStatusBadge({
  startDate,
  endDate
}) {
  const now = Date.now();
  const start = Number(startDate);
  const end = Number(endDate);
  if (now < start)
    return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs bg-blue-100 text-blue-700 px-2 py-0.5 font-semibold", children: "Akan Datang" });
  if (now > end)
    return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs bg-gray-100 text-gray-500 px-2 py-0.5 font-semibold", children: "Berakhir" });
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs bg-green-100 text-green-700 px-2 py-0.5 font-semibold", children: "Aktif" });
}
function PromoCard({
  promo,
  idx
}) {
  const url = useMediaUrl(promo.bannerId ?? null);
  const validUrl = (url == null ? void 0 : url.startsWith("https://")) ? url : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "a",
    {
      href: `/promo/${promo.slug}`,
      className: "group block border border-gray-100 hover:shadow-lg transition-all bg-white overflow-hidden",
      "data-ocid": `promo.item.${idx + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "aspect-video overflow-hidden bg-gray-50 relative", children: [
          validUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: validUrl,
              alt: promo.title,
              className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-300",
              loading: "lazy"
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full bg-gradient-to-br from-[#CC0000] to-[#8B0000] flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { className: "w-12 h-12 text-white opacity-30" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-3 left-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            PromoStatusBadge,
            {
              startDate: promo.startDate,
              endDate: promo.endDate
            }
          ) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-gray-900 line-clamp-2 group-hover:text-[#CC0000] transition-colors", children: promo.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-gray-500 mt-2", children: [
            formatDate(Number(promo.startDate)),
            " —",
            " ",
            formatDate(Number(promo.endDate))
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-500 text-sm mt-2 line-clamp-2", children: promo.description.replace(/<[^>]*>/g, "").slice(0, 100) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block mt-3 text-[#CC0000] text-sm font-semibold", children: "Lihat Detail →" })
        ] })
      ]
    }
  );
}
function Promo() {
  const { data: promos = [], isLoading } = useActivePromos();
  const { data: heroSettings } = useHeroSettings();
  const heroImgUrl = useMediaUrl((heroSettings == null ? void 0 : heroSettings.promoHeroImageUrl) ?? null);
  const validHeroUrl = (heroImgUrl == null ? void 0 : heroImgUrl.startsWith("https://")) ? heroImgUrl : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SEOHead,
      {
        title: "Promo Mitsubishi | Penawaran Spesial Mitsubishi Srikandi Subang",
        description: "Dapatkan penawaran menarik, diskon, dan paket spesial untuk semua tipe Mitsubishi dan Fuso."
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "section",
        {
          className: "w-full h-[160px] md:h-[520px] relative flex items-center justify-center overflow-hidden",
          style: validHeroUrl ? {
            backgroundImage: `url(${validHeroUrl})`,
            backgroundSize: "cover",
            backgroundPosition: "center"
          } : void 0,
          "data-ocid": "promo.hero",
          children: [
            !validHeroUrl && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-[#CC0000]" }),
            validHeroUrl && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-black/40" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 container mx-auto px-4 sm:px-6 flex flex-col items-center text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { className: "w-8 h-8 text-white mb-3" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl md:text-4xl font-bold text-white font-display", children: "Promo Mitsubishi" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/80 mt-2 text-sm md:text-base max-w-xl", children: "Dapatkan penawaran menarik, diskon dan paket spesial untuk semua tipe Mitsubishi dan Fuso." })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-gray-50 border-b border-gray-100", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 sm:px-6 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "flex items-center gap-1.5 text-sm text-gray-500", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "/", className: "hover:text-[#CC0000] transition-colors", children: "Beranda" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-3.5 h-3.5" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gray-800 font-medium", children: "Promo" })
      ] }) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 sm:px-6 py-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl md:text-3xl font-bold text-gray-900 font-display", children: "Promo Mitsubishi" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm md:text-base text-gray-600 mt-2", children: "Dapatkan penawaran menarik, diskon dan paket spesial untuk semua tipe Mitsubishi dan Fuso." })
        ] }),
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6", children: Array.from({ length: 3 }).map((_, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: static skeleton list
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "animate-pulse", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-video bg-gray-100" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4 bg-gray-100 w-3/4" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 bg-gray-100 w-full" })
            ] })
          ] }, i)
        )) }) : promos.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center py-20", "data-ocid": "promo.empty_state", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { className: "w-12 h-12 text-gray-300 mx-auto mb-4" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl font-semibold text-gray-700", children: "Belum ada promo tersedia" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-400 mt-2 text-sm", children: "Pantau terus untuk penawaran terbaru" })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "grid grid-cols-1 md:grid-cols-3 gap-6",
            "data-ocid": "promo.list",
            children: promos.map((promo, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(PromoCard, { promo, idx }, String(promo.id)))
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "section",
        {
          className: "bg-gray-50 border-t border-gray-100 py-10",
          "data-ocid": "promo.cta",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 sm:px-6 text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-bold text-gray-900", children: "Ada pertanyaan tentang promo?" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-500 text-sm mt-1", children: "Hubungi sales kami langsung via WhatsApp" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "a",
              {
                href: "https://wa.me/6285212340778?text=Halo+Fuad,+saya+ingin+tanya+tentang+promo+Mitsubishi",
                target: "_blank",
                rel: "noopener noreferrer",
                className: "inline-flex items-center gap-2 mt-4 bg-[#25D366] text-white px-6 py-3 font-bold hover:bg-[#1ebe57] transition-colors",
                "data-ocid": "promo.whatsapp_button",
                children: "Tanya via WhatsApp"
              }
            )
          ] })
        }
      )
    ] })
  ] });
}
export {
  Promo as default
};
