import { b as useParams, j as jsxRuntimeExports } from "./index-CCHKn2xg.js";
import { S as SEOHead } from "./SEOHead-CaUrdzOp.js";
import { w as usePromo, v as useActivePromos, h as useMediaUrl } from "./useBackend-iwgN5fY8.js";
import { a as formatDate } from "./formatters-DeOyLkql.js";
import { T as Tag } from "./tag-C_E-oeDz.js";
import { A as ArrowLeft } from "./arrow-left-Bsxo4Jvz.js";
import { S as Share2 } from "./share-2-CpgWE6gH.js";
import { C as Calendar } from "./calendar-BHgvZlWR.js";
import "./backend-CjLMck42.js";
import "./createLucideIcon-DNEW2LbA.js";
function RelatedPromoCard({ promo, idx }) {
  const bannerUrl = useMediaUrl(promo.bannerId ?? null);
  const validBanner = (bannerUrl == null ? void 0 : bannerUrl.startsWith("https://")) ? bannerUrl : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "a",
    {
      href: `/promo/${promo.slug}`,
      className: "group block border border-gray-100 hover:shadow-md transition-shadow bg-white",
      "data-ocid": `promo_detail.related.item.${idx + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-video overflow-hidden bg-gray-50", children: validBanner ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: validBanner,
            alt: promo.title,
            className: "w-full h-full object-cover group-hover:scale-105 transition-transform",
            loading: "lazy"
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full bg-gradient-to-br from-[#CC0000] to-[#8B0000]" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-sm line-clamp-2 group-hover:text-[#CC0000] transition-colors", children: promo.title }) })
      ]
    }
  );
}
function PromoStatusBadge({
  startDate,
  endDate
}) {
  const now = Date.now();
  const start = Number(startDate);
  const end = Number(endDate);
  if (now < start)
    return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex items-center text-sm bg-blue-100 text-blue-700 px-3 py-1 font-semibold", children: "Akan Datang" });
  if (now > end)
    return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex items-center text-sm bg-gray-100 text-gray-500 px-3 py-1 font-semibold", children: "Berakhir" });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 text-sm bg-green-100 text-green-700 px-3 py-1 font-semibold", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2 h-2 bg-green-500 rounded-full" }),
    "Aktif"
  ] });
}
function PromoDetail() {
  const { slug } = useParams({ strict: false });
  const { data: promo, isLoading } = usePromo(slug ?? "");
  const { data: allPromos = [] } = useActivePromos();
  const bannerUrl = useMediaUrl((promo == null ? void 0 : promo.bannerId) ?? null);
  const validBannerUrl = (bannerUrl == null ? void 0 : bannerUrl.startsWith("https://")) ? bannerUrl : null;
  const related = allPromos.filter((p) => String(p.id) !== String(promo == null ? void 0 : promo.id)).slice(0, 3);
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: promo == null ? void 0 : promo.title, url: window.location.href });
    } else {
      navigator.clipboard.writeText(window.location.href);
    }
  };
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 sm:px-6 py-16 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "animate-pulse space-y-4 max-w-2xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-64 bg-gray-100" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-8 bg-gray-100 w-3/4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4 bg-gray-100" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4 bg-gray-100 w-5/6" })
    ] }) }) });
  }
  if (!promo) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 sm:px-6 py-20 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { className: "w-12 h-12 text-gray-300 mx-auto mb-4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-bold text-gray-700", children: "Promo tidak ditemukan" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "a",
        {
          href: "/promo",
          className: "mt-4 inline-block text-[#CC0000] font-semibold hover:underline",
          children: "Lihat semua promo"
        }
      )
    ] }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SEOHead,
      {
        title: `${promo.title} | Promo Mitsubishi Srikandi Subang`,
        description: promo.description.replace(/<[^>]*>/g, "").slice(0, 160),
        ogImage: validBannerUrl || void 0
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 sm:px-6 py-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "a",
          {
            href: "/promo",
            className: "inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors text-sm",
            "data-ocid": "promo_detail.back_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }),
              " Kembali ke Promo"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: handleShare,
            className: "inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors text-sm",
            "data-ocid": "promo_detail.share_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Share2, { className: "w-4 h-4" }),
              " Bagikan"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl", children: [
        validBannerUrl && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-video overflow-hidden mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: validBannerUrl,
            alt: promo.title,
            className: "w-full h-full object-cover"
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-3 mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            PromoStatusBadge,
            {
              startDate: promo.startDate,
              endDate: promo.endDate
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-sm text-gray-500", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-3.5 h-3.5" }),
            formatDate(Number(promo.startDate)),
            " —",
            " ",
            formatDate(Number(promo.endDate))
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl md:text-3xl font-bold text-gray-900 font-display mb-4", children: promo.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "prose prose-sm md:prose-base max-w-none text-gray-700 leading-relaxed",
            dangerouslySetInnerHTML: { __html: promo.description }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "mt-8 p-6 bg-[#CC0000] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4",
            "data-ocid": "promo_detail.cta",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white font-bold text-lg", children: "Tertarik dengan promo ini?" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/80 text-sm", children: "Hubungi sales kami segera sebelum promo berakhir" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "a",
                {
                  href: `https://wa.me/6285212340778?text=Halo+Fuad,+saya+tertarik+dengan+promo+${encodeURIComponent(promo.title)}`,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  className: "flex-shrink-0 bg-white text-[#CC0000] px-6 py-3 font-bold hover:bg-gray-100 transition-colors",
                  "data-ocid": "promo_detail.whatsapp_button",
                  children: "Hubungi via WhatsApp"
                }
              )
            ]
          }
        )
      ] }),
      related.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold text-gray-900 font-display mb-4", children: "Promo Lainnya" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-4", children: related.map((p, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(RelatedPromoCard, { promo: p, idx }, String(p.id))) })
      ] })
    ] }) })
  ] });
}
export {
  PromoDetail as default
};
