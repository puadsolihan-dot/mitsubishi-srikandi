import { j as jsxRuntimeExports, r as reactExports, L as Link } from "./index-CCHKn2xg.js";
import { S as SalesCard } from "./SalesCard-Bj-inMaM.js";
import { d as useHomepageSliders, u as useSiteSettings, e as useMmksiProducts, f as useFusoProducts, g as useBlogPosts, h as useMediaUrl } from "./useBackend-iwgN5fY8.js";
import { a as formatDate, b as formatRupiah } from "./formatters-DeOyLkql.js";
import { m as motion } from "./proxy-CisoqdVY.js";
import { C as ChevronLeft } from "./chevron-left-XReGGHRQ.js";
import { C as ChevronRight } from "./chevron-right-DS5KIWzN.js";
import { S as Search } from "./search-DdKdCuj0.js";
import { c as createLucideIcon } from "./createLucideIcon-DNEW2LbA.js";
import { C as CircleCheckBig } from "./circle-check-big-sUxCjOqk.js";
import { M as MessageCircle } from "./message-circle-BZsLFikd.js";
import { F as FusoCategory } from "./backend-CjLMck42.js";
import { C as Calendar } from "./calendar-BHgvZlWR.js";
import "./index-8qYZp9nX.js";
import "./phone-D_sduSPv.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "2", key: "ynyp8z" }],
  ["line", { x1: "2", x2: "22", y1: "10", y2: "10", key: "1b3vmo" }]
];
const CreditCard = createLucideIcon("credit-card", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "m11 17 2 2a1 1 0 1 0 3-3", key: "efffak" }],
  [
    "path",
    {
      d: "m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4",
      key: "9pr0kb"
    }
  ],
  ["path", { d: "m21 3 1 11h-2", key: "1tisrp" }],
  ["path", { d: "M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3", key: "1uvwmv" }],
  ["path", { d: "M3 4h8", key: "1ep09j" }]
];
const Handshake = createLucideIcon("handshake", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["line", { x1: "19", x2: "5", y1: "5", y2: "19", key: "1x9vlm" }],
  ["circle", { cx: "6.5", cy: "6.5", r: "2.5", key: "4mh3h7" }],
  ["circle", { cx: "17.5", cy: "17.5", r: "2.5", key: "1mdrzq" }]
];
const Percent = createLucideIcon("percent", __iconNode);
function SlideImage({ mediaId }) {
  const url = useMediaUrl(mediaId);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "absolute inset-0 bg-gradient-to-br from-[#1a1c1e] to-[#262729]",
      style: url ? {
        backgroundImage: `url(${url})`,
        backgroundSize: "cover",
        backgroundPosition: "center"
      } : {}
    }
  );
}
function HeroSlider() {
  const { data: sliders } = useHomepageSliders();
  const validSlides = (sliders ?? []).filter((s) => !!s.mediaId);
  const slides = validSlides.length > 0 ? validSlides : [];
  const [current, setCurrent] = reactExports.useState(0);
  const timerRef = reactExports.useRef(null);
  const next = reactExports.useCallback(
    () => setCurrent((c) => slides.length > 0 ? (c + 1) % slides.length : 0),
    [slides.length]
  );
  const prev = reactExports.useCallback(
    () => setCurrent(
      (c) => slides.length > 0 ? (c - 1 + slides.length) % slides.length : 0
    ),
    [slides.length]
  );
  reactExports.useEffect(() => {
    if (slides.length <= 1) return;
    timerRef.current = setInterval(next, 5e3);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [next, slides.length]);
  if (slides.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "relative w-full h-40 md:h-[30rem] overflow-hidden bg-gradient-to-br from-[#1a1c1e] to-[#262729]",
        "data-ocid": "hero.slider",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-[#1a1c1e]/50" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 h-full flex flex-col items-center justify-center text-center px-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl md:text-5xl font-bold text-white font-display mb-2 md:mb-4", children: "Mitsubishi Srikandi Subang" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm md:text-xl text-white/80 max-w-2xl", children: "Dealer resmi Mitsubishi terpercaya di Subang" })
          ] })
        ]
      }
    );
  }
  const slide = slides[current];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "relative w-full h-40 md:h-[30rem] overflow-hidden",
      "data-ocid": "hero.slider",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SlideImage, { mediaId: slide.mediaId }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-[#1a1c1e]/50" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 h-full flex flex-col items-center justify-center text-center px-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.h1,
            {
              initial: { opacity: 0, y: 16 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.4 },
              className: "text-2xl md:text-5xl font-bold text-white font-display mb-2 md:mb-4",
              children: slide.title
            },
            `title-${current}`
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.p,
            {
              initial: { opacity: 0, y: 12 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.4, delay: 0.08 },
              className: "text-sm md:text-xl text-white/80 max-w-2xl",
              children: slide.subtitle
            },
            `sub-${current}`
          )
        ] }),
        slides.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: prev,
              className: "absolute left-3 top-1/2 -translate-y-1/2 z-20 bg-black/30 hover:bg-black/60 text-white p-2 transition-colors",
              "aria-label": "Sebelumnya",
              "data-ocid": "hero.prev_button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-5 h-5" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: next,
              className: "absolute right-3 top-1/2 -translate-y-1/2 z-20 bg-black/30 hover:bg-black/60 text-white p-2 transition-colors",
              "aria-label": "Berikutnya",
              "data-ocid": "hero.next_button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-5 h-5" })
            }
          )
        ] }),
        slides.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-20", children: slides.map((s, slideIdx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setCurrent(slideIdx),
            className: `h-1.5 transition-all ${slideIdx === current ? "w-6 bg-[#CC0000]" : "w-1.5 bg-white/50"}`,
            "aria-label": `Slide ${slideIdx + 1}`,
            "data-ocid": `hero.dot.${slideIdx + 1}`
          },
          s.id ? `slide-${s.id}` : `slide-${slideIdx}`
        )) })
      ]
    }
  );
}
function RunningTextBar() {
  const { data: settings } = useSiteSettings();
  const text = (settings == null ? void 0 : settings.runningText) ?? "Promo spesial Mitsubishi Srikandi Subang — Hubungi kami sekarang! ★ DP ringan dan angsuran terjangkau ★ Proses cepat, syarat mudah";
  const [query, setQuery] = reactExports.useState("");
  const item = `${text}   ★   `;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "h-12 bg-[#F6C20B] flex items-center overflow-hidden",
      "data-ocid": "running_text.bar",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 sm:px-6 flex items-center justify-between gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "animate-marquee whitespace-nowrap text-[#262729] text-sm font-medium inline-block", children: [
          item,
          item
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "form",
          {
            onSubmit: (e) => {
              e.preventDefault();
              if (query.trim())
                window.location.href = `/search?q=${encodeURIComponent(query)}`;
            },
            className: "hidden md:flex items-center bg-white/80 border border-[#E5E7EB] h-8",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  value: query,
                  onChange: (e) => setQuery(e.target.value),
                  type: "search",
                  placeholder: "Cari kendaraan...",
                  className: "px-3 text-sm text-[#262729] bg-transparent outline-none w-44",
                  "data-ocid": "running_text.search_input"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "submit",
                  className: "px-3 text-[#262729] hover:text-[#CC0000] transition-colors",
                  "aria-label": "Cari",
                  "data-ocid": "running_text.search_button",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "w-4 h-4" })
                }
              )
            ]
          }
        )
      ] })
    }
  );
}
function MmksiProductCard({ p }) {
  const imgUrl = useMediaUrl(p.heroMediaId);
  const isValidImg = imgUrl == null ? void 0 : imgUrl.startsWith("https://");
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: `/mmksi/${p.slug}`, className: "block", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-none overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 bg-white border border-gray-100 h-full flex flex-col", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-hidden", children: isValidImg ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      "img",
      {
        src: imgUrl,
        alt: p.name,
        className: "aspect-video object-cover w-full hover:scale-105 transition-transform duration-500",
        loading: "lazy"
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-video bg-gray-100 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gray-300 text-4xl font-bold", children: p.name[0] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-2 md:p-4 bg-[#F9FAFB] flex flex-col flex-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-base font-bold text-gray-900 mt-2 hover:text-[#CC0000] transition-colors", children: p.name }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-gray-500 mt-2 line-clamp-2 leading-relaxed hidden md:block", children: p.description ? p.description.replace(/<[^>]*>/g, "").slice(0, 120) : "Kendaraan pilihan keluarga Indonesia." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between mt-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-gray-700", children: "Harga mulai: Hubungi Kami" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-auto pt-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full text-xs font-bold text-white bg-[#CC0000] px-3 py-2 text-center", children: "Lihat Detail" }) })
    ] })
  ] }) });
}
function MmksiCarouselSection() {
  const { data: products = [], isLoading } = useMmksiProducts();
  const active = products.filter((p) => p.isActive);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-10 bg-background", "data-ocid": "home.mmksi_section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 sm:px-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end justify-between mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[#CC0000] text-xs font-semibold uppercase tracking-wider mb-1", children: "Kendaraan Pilihan" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl md:text-3xl font-bold text-foreground font-display", children: "Produk Mitsubishi" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Link,
        {
          to: "/mmksi",
          className: "text-sm text-[#CC0000] hover:underline font-medium",
          "data-ocid": "home.mmksi_all_link",
          children: "Lihat Semua →"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6", children: ["a", "b", "c", "d", "e", "f", "g", "h"].map((id) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "rounded-none overflow-hidden shadow-sm bg-white border border-gray-100 h-full flex flex-col animate-pulse",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-video bg-gray-200" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-2 md:p-4 bg-[#F9FAFB] flex flex-col flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4 bg-gray-200 rounded mt-2" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 bg-gray-200 rounded mt-2" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 bg-gray-200 rounded mt-2 w-2/3" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-auto pt-2 h-8 bg-gray-200 rounded" })
          ] })
        ]
      },
      `mmksi-skel-${id}`
    )) }) : active.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "text-center py-12 text-muted-foreground",
        "data-ocid": "home.mmksi_empty_state",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Produk belum tersedia. Admin dapat menambahkan melalui panel admin." })
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6", children: active.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        "data-ocid": `home.mmksi.item.${i + 1}`,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(MmksiProductCard, { p })
      },
      p.id.toString()
    )) }) })
  ] }) });
}
function FusoProductCard({ p }) {
  const imgUrl = useMediaUrl(p.mainImageId);
  const isValidImg = imgUrl == null ? void 0 : imgUrl.startsWith("https://");
  const categorySlug = p.category === FusoCategory.light_duty ? "light-duty" : p.category === FusoCategory.medium_duty ? "medium-duty" : "tractor-head";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: `/fuso/${categorySlug}/${p.slug}`, className: "block", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-none overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 bg-white border border-gray-100 h-full flex flex-col", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-hidden", children: isValidImg ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      "img",
      {
        src: imgUrl,
        alt: p.name,
        className: "aspect-video object-cover w-full hover:scale-105 transition-transform duration-500",
        loading: "lazy"
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-video bg-gray-100 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gray-300 text-4xl font-bold", children: p.name[0] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-2 md:p-4 bg-[#F9FAFB] flex flex-col flex-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-base font-bold text-gray-900 mt-2 hover:text-[#FE5E00] transition-colors", children: p.name }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-gray-500 mt-2 line-clamp-2 leading-relaxed hidden md:block", children: p.description ? p.description.replace(/<[^>]*>/g, "").slice(0, 120) : "Kendaraan niaga handal untuk bisnis Anda." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-gray-700 mt-2", children: p.priceChassisMin ? `Harga Chassis: ${formatRupiah(p.priceChassisMin)}` : "Harga Chassis: Hubungi Kami" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-gray-100 mt-2 md:mt-4 pt-2 md:pt-4 mt-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-bold text-[#FE5E00]", children: "Lihat Detail →" }) })
    ] })
  ] }) });
}
function FusoCarouselSection() {
  const { data: productsLD = [], isLoading: loadingLD } = useFusoProducts(
    FusoCategory.light_duty
  );
  const { data: productsMD = [], isLoading: loadingMD } = useFusoProducts(
    FusoCategory.medium_duty
  );
  const { data: productsTH = [], isLoading: loadingTH } = useFusoProducts(
    FusoCategory.tractor_head
  );
  const allFuso = [
    ...productsLD.filter((p) => p.isActive),
    ...productsMD.filter((p) => p.isActive),
    ...productsTH.filter((p) => p.isActive)
  ];
  const isLoading = loadingLD || loadingMD || loadingTH;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-10 bg-muted/30", "data-ocid": "home.fuso_section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 sm:px-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end justify-between mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[#FE5E00] text-xs font-semibold uppercase tracking-wider mb-1", children: "Kendaraan Niaga" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl md:text-3xl font-bold text-foreground font-display", children: "Produk Mitsubishi Fuso" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Link,
        {
          to: "/fuso",
          className: "text-sm text-[#FE5E00] hover:underline font-medium",
          "data-ocid": "home.fuso_all_link",
          children: "Lihat Semua →"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6", children: ["a", "b", "c", "d", "e", "f", "g", "h"].map((id) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "rounded-none overflow-hidden shadow-sm bg-white border border-gray-100 h-full flex flex-col animate-pulse",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-video bg-gray-200" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-2 md:p-4 bg-[#F9FAFB] flex flex-col flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4 bg-gray-200 rounded mt-2" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 bg-gray-200 rounded mt-2" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 bg-gray-200 rounded mt-2 w-3/4" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-auto pt-2 h-6 bg-gray-200 rounded w-1/2" })
          ] })
        ]
      },
      `fuso-skel-${id}`
    )) }) : allFuso.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "text-center py-12 text-muted-foreground",
        "data-ocid": "home.fuso_empty_state",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Produk Fuso belum tersedia." })
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6", children: allFuso.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        "data-ocid": `home.fuso.item.${i + 1}`,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(FusoProductCard, { p })
      },
      p.id.toString()
    )) }) })
  ] }) });
}
const STATS = [
  { value: "1000+", label: "Unit Terjual" },
  { value: "40+", label: "Tahun Pengalaman" },
  { value: "98%", label: "Pelanggan Puas" },
  { value: "47", label: "Cabang Dealer" }
];
function TentangSection() {
  const { data: settings } = useSiteSettings();
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-12 bg-[#F6C20B]", "data-ocid": "home.tentang_section", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 sm:px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-10 items-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[#262729]/70 text-xs font-semibold uppercase tracking-wider mb-2", children: "Tentang Kami" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl md:text-3xl font-bold text-[#262729] font-display mb-4", children: (settings == null ? void 0 : settings.aboutTitle) ?? "Mitsubishi Srikandi Subang" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "text-[#262729]/80 text-sm leading-relaxed",
          dangerouslySetInnerHTML: {
            __html: (settings == null ? void 0 : settings.aboutDescription) ?? "Dealer resmi Mitsubishi yang melayani kebutuhan kendaraan penumpang dan niaga di wilayah Subang dan sekitarnya dengan pelayanan profesional dan terpercaya."
          }
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-4", children: STATS.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, scale: 0.9 },
        whileInView: { opacity: 1, scale: 1 },
        viewport: { once: true },
        transition: { delay: i * 0.1 },
        className: "bg-[#262729] p-5 text-center",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-3xl font-bold text-[#F6C20B] font-display", children: s.value }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white text-sm mt-1", children: s.label })
        ]
      },
      s.label
    )) })
  ] }) }) });
}
const KEUNGGULAN = [
  {
    icon: CreditCard,
    title: "Angsuran Ringan",
    desc: "Cicilan disesuaikan kemampuan finansial Anda"
  },
  {
    icon: Percent,
    title: "DP Rendah",
    desc: "Uang muka terjangkau untuk semua tipe kendaraan"
  },
  {
    icon: CircleCheckBig,
    title: "Persyaratan Mudah",
    desc: "Proses pengajuan cepat dengan dokumen minimal"
  },
  {
    icon: Handshake,
    title: "Nego Sampai Deal",
    desc: "Harga fleksibel, kami siap bernegosiasi"
  }
];
function KeunggulanSection() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "section",
    {
      className: "py-12 bg-background",
      "data-ocid": "home.keunggulan_section",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 sm:px-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[#CC0000] text-xs font-semibold uppercase tracking-wider mb-1", children: "Kenapa Kami" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl md:text-3xl font-bold text-foreground font-display", children: "Keunggulan Dealer Kami" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5", children: KEUNGGULAN.map((k, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 20 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true },
            transition: { delay: i * 0.1 },
            className: "bg-card border border-border p-6 text-center group hover:border-[#CC0000] transition-colors",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 bg-[#CC0000]/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-[#CC0000] transition-colors", children: /* @__PURE__ */ jsxRuntimeExports.jsx(k.icon, { className: "w-6 h-6 text-[#CC0000] group-hover:text-white transition-colors" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-foreground mb-2", children: k.title }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: k.desc })
            ]
          },
          k.title
        )) })
      ] })
    }
  );
}
function BlogSearchSection() {
  const { data: posts = [] } = useBlogPosts();
  const latest = posts.filter((p) => p.isActive).slice(0, 5);
  const [query, setQuery] = reactExports.useState("");
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-12 bg-muted/30", "data-ocid": "home.blog_section", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 sm:px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold text-foreground font-display mb-5", children: "Artikel Terbaru" }),
      latest.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "text-center py-8 text-muted-foreground",
          "data-ocid": "home.blog_empty_state",
          children: "Belum ada artikel."
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: latest.map((post, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, x: -12 },
          whileInView: { opacity: 1, x: 0 },
          viewport: { once: true },
          transition: { delay: i * 0.05 },
          "data-ocid": `home.blog.item.${i + 1}`,
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Link,
            {
              to: `/blog/${post.slug}`,
              className: "flex gap-3 bg-card border border-border p-3 hover:border-[#CC0000] transition-colors group",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  BlogPostThumb,
                  {
                    coverId: post.coverId,
                    title: post.title
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-0.5", children: formatDate(post.createdAt) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold text-foreground line-clamp-2 group-hover:text-[#CC0000] transition-colors", children: post.title }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1 line-clamp-1", children: post.summary })
                ] })
              ]
            }
          )
        },
        post.id.toString()
      )) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Link,
        {
          to: "/blog",
          className: "inline-block mt-4 text-sm text-[#CC0000] hover:underline font-medium",
          "data-ocid": "home.blog_all_link",
          children: "Lihat Semua Artikel →"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-bold text-foreground font-display mb-4", children: "Cari di Website" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "form",
        {
          onSubmit: (e) => {
            e.preventDefault();
            if (query.trim())
              window.location.href = `/search?q=${encodeURIComponent(query)}`;
          },
          className: "flex mb-4",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                value: query,
                onChange: (e) => setQuery(e.target.value),
                type: "search",
                placeholder: "Cari kendaraan, artikel, promo...",
                className: "flex-1 border border-border px-3 py-2 text-sm focus:outline-none focus:border-[#CC0000] bg-card text-foreground",
                "data-ocid": "home.global_search_input"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "submit",
                className: "bg-[#CC0000] text-white px-4",
                "aria-label": "Cari",
                "data-ocid": "home.global_search_button",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "w-4 h-4" })
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2 text-sm", children: [
        { href: "/mmksi", label: "Produk Mitsubishi MMKSI" },
        { href: "/fuso", label: "Produk Mitsubishi Fuso" },
        { href: "/promo", label: "Promo Terkini" },
        { href: "/simulasi-kredit", label: "Simulasi Kredit" },
        { href: "/kontak", label: "Hubungi Sales" }
      ].map((l) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Link,
        {
          to: l.href,
          className: "block text-muted-foreground hover:text-[#CC0000] py-1 border-b border-border transition-colors",
          children: [
            "› ",
            l.label
          ]
        },
        l.href
      )) })
    ] })
  ] }) }) });
}
function BlogPostThumb({
  coverId,
  title
}) {
  const url = useMediaUrl(coverId);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 flex-shrink-0 bg-muted overflow-hidden", children: url ? /* @__PURE__ */ jsxRuntimeExports.jsx(
    "img",
    {
      src: url,
      alt: title,
      className: "w-full h-full object-cover",
      loading: "lazy"
    }
  ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full flex items-center justify-center bg-[#CC0000]/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-5 h-5 text-[#CC0000]/50" }) }) });
}
function CTASection() {
  const { data: settings } = useSiteSettings();
  const waNumber = (settings == null ? void 0 : settings.whatsapp) ?? "6285212340778";
  const waLink = `https://wa.me/${waNumber}?text=Halo%20Fuad%2C%20saya%20tertarik%20dengan%20kendaraan%20Mitsubishi.%20Mohon%20informasinya.`;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-14 bg-[#CC0000]", "data-ocid": "home.cta_section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 sm:px-6 text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl md:text-3xl font-bold text-white font-display mb-3", children: "Siap Memiliki Mitsubishi Impian Anda?" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/80 mb-6 max-w-xl mx-auto", children: "Konsultasikan kebutuhan kendaraan Anda dengan Sales Consultant kami. Gratis konsultasi, harga transparan." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row items-center justify-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "a",
        {
          href: waLink,
          target: "_blank",
          rel: "noopener noreferrer",
          className: "inline-flex items-center gap-2 bg-[#262729] text-white px-6 py-3 font-semibold hover:bg-black transition-colors",
          "data-ocid": "home.cta_wa_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-5 h-5" }),
            " Hubungi via WhatsApp"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Link,
        {
          to: "/simulasi-kredit",
          className: "inline-flex items-center gap-2 bg-white text-[#CC0000] px-6 py-3 font-semibold hover:bg-[#f5f5f5] transition-colors",
          "data-ocid": "home.cta_simulasi_button",
          children: "Simulasi Kredit"
        }
      )
    ] })
  ] }) });
}
function Home() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(HeroSlider, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(RunningTextBar, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(MmksiCarouselSection, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(FusoCarouselSection, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-10 bg-background", "data-ocid": "home.sales_section", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 sm:px-6 max-w-sm mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SalesCard, {}) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(TentangSection, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(KeunggulanSection, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(BlogSearchSection, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(CTASection, {})
  ] });
}
export {
  Home as default
};
