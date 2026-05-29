import { j as jsxRuntimeExports } from "./index-CCHKn2xg.js";
import { S as SEOHead } from "./SEOHead-CaUrdzOp.js";
import { x as useTestimonials, h as useMediaUrl } from "./useBackend-iwgN5fY8.js";
import { S as Star } from "./star-Dj4VfvHe.js";
import "./backend-CjLMck42.js";
import "./createLucideIcon-DNEW2LbA.js";
function StarRating({ rating }) {
  const n = Number(rating);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-0.5", children: [1, 2, 3, 4, 5].map((n2) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    Star,
    {
      className: `w-4 h-4 ${n2 <= n ? "fill-[#F6C20B] text-[#F6C20B]" : "text-muted-foreground"}`
    },
    `star-${n2}`
  )) });
}
function TestimoniCard({ t }) {
  const photoUrl = useMediaUrl(t.photoId);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "bg-card border border-border shadow-sm flex flex-col gap-3 p-5",
      "data-ocid": "testimoni.card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 overflow-hidden flex-shrink-0 bg-muted", children: (photoUrl == null ? void 0 : photoUrl.startsWith("https://")) ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: photoUrl,
              alt: t.name,
              className: "aspect-video object-cover w-full hover:scale-105 transition-transform duration-500"
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full bg-[#CC0000] flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white font-bold text-lg", children: t.name.charAt(0).toUpperCase() }) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-foreground truncate", children: t.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: t.city })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bg-[#CC0000]/10 text-[#CC0000] text-xs font-semibold px-2 py-0.5", children: t.vehicle }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(StarRating, { rating: t.rating })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-foreground leading-relaxed line-clamp-4", children: [
          "“",
          t.content,
          "”"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-auto", children: t.purchaseDate })
      ]
    }
  );
}
function SkeletonCard() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border p-5 flex flex-col gap-3 animate-pulse", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 bg-muted flex-shrink-0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4 bg-muted w-32" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 bg-muted w-20" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 bg-muted w-24" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 bg-muted w-full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 bg-muted w-5/6" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 bg-muted w-4/6" })
    ] })
  ] });
}
function Testimoni() {
  const { data: testimonials, isLoading } = useTestimonials();
  const active = (testimonials ?? []).filter((t) => t.isActive);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SEOHead,
      {
        title: "Testimoni Pelanggan – Mitsubishi Srikandi Subang",
        description: "Kepuasan pelanggan adalah prioritas utama kami."
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "section",
        {
          className: "w-full h-[160px] md:h-[250px] bg-[#CC0000] flex items-center justify-center",
          "data-ocid": "testimoni.hero",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 sm:px-6 flex flex-col items-center justify-center text-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-8 h-8 text-white mb-2", size: 32 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-white font-display", children: "Testimoni" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/80 text-sm", children: "Kepuasan pelanggan adalah prioritas utama kami." })
          ] })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "container mx-auto px-4 sm:px-6 py-10 md:py-16", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold text-gray-900 mb-8", children: "Apa Kata Pelanggan Kami?" }),
        isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6", children: [1, 2, 3, 4, 5, 6].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(SkeletonCard, {}, `skeleton-${n}`)) }),
        !isLoading && active.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex flex-col items-center justify-center py-20 text-center gap-3",
            "data-ocid": "testimoni.empty_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-12 h-12 text-muted-foreground" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg font-semibold text-muted-foreground", children: "Belum ada testimoni" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Jadilah yang pertama berbagi pengalaman Anda!" })
            ]
          }
        ),
        !isLoading && active.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6", children: active.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx(TestimoniCard, { t }, t.id.toString())) })
      ] })
    ] })
  ] });
}
export {
  Testimoni as default
};
