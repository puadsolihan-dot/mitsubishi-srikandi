import { r as reactExports, j as jsxRuntimeExports } from "./index-CCHKn2xg.js";
import { L as LeadSource } from "./backend-CjLMck42.js";
import { S as SEOHead } from "./SEOHead-CaUrdzOp.js";
import { i as useHeroSettings, f as useFusoProducts, q as useAddLead, h as useMediaUrl } from "./useBackend-iwgN5fY8.js";
import { u as ue } from "./index-p-DJzLLc.js";
function CategorySlideImage({
  imageIds
}) {
  const [idx, setIdx] = reactExports.useState(0);
  const validIds = imageIds.filter(Boolean);
  reactExports.useEffect(() => {
    if (validIds.length <= 1) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % validIds.length), 3e3);
    return () => clearInterval(t);
  }, [validIds.length]);
  const currentId = validIds[idx % Math.max(validIds.length, 1)];
  const url = useMediaUrl(currentId ?? null);
  const validUrl = (url == null ? void 0 : url.startsWith("https://")) ? url : null;
  if (!validUrl) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full bg-gradient-to-br from-[#1a1c1e] to-[#333] flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white font-black text-4xl tracking-wider opacity-10 uppercase", children: "FUSO" }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "img",
    {
      src: validUrl,
      alt: "",
      className: "w-full h-full object-cover transition-opacity duration-700"
    }
  );
}
function CategoryCard({
  cat,
  idx,
  imageIds
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "a",
    {
      href: `/fuso/${cat.slug}`,
      className: "block",
      "data-ocid": `fuso_category.item.${idx + 1}`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-none overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 bg-white border border-gray-100 h-full flex flex-col", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "overflow-hidden aspect-video relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CategorySlideImage, { imageIds }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "absolute top-3 right-3 text-black text-xs font-bold px-2 py-0.5 uppercase",
              style: { background: cat.color },
              children: cat.badge
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5 bg-[#F9FAFB] flex flex-col flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-bold text-gray-900 hover:text-[#FE5E00] transition-colors", children: cat.label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-500 text-sm mt-2 leading-relaxed", children: cat.description }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-3 space-y-1", children: cat.specs.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "li",
            {
              className: "flex items-center gap-2 text-xs text-gray-600",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-1.5 h-1.5 bg-[#FE5E00] flex-shrink-0" }),
                s
              ]
            },
            s
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 flex items-center gap-2 mt-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#FE5E00] text-sm font-bold", children: "Lihat Produk ->" }) })
        ] })
      ] })
    }
  );
}
function HeroImage({ id }) {
  const url = useMediaUrl(id ?? null);
  const validUrl = (url == null ? void 0 : url.startsWith("https://")) ? url : null;
  if (!validUrl) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "img",
    {
      src: validUrl,
      alt: "Mitsubishi Fuso",
      className: "absolute inset-0 w-full h-full object-cover opacity-60"
    }
  );
}
const FUSO_CATEGORIES = [
  {
    slug: "light-duty",
    label: "Light Duty",
    categoryKey: "light_duty",
    description: "Truk ringan untuk kebutuhan distribusi, angkutan kota, dan UMKM. Efisien, gesit, dan ekonomis.",
    badge: "Paling Populer",
    specs: ["GVW 5-8 Ton", "Mesin 4 Silinder", "Cocok untuk Kota"],
    color: "#F6C20B"
  },
  {
    slug: "medium-duty",
    label: "Medium Duty",
    categoryKey: "medium_duty",
    description: "Truk menengah untuk angkutan antar kota, logistik, dan industri. Bertenaga dan andal.",
    badge: "Untuk Bisnis",
    specs: ["GVW 10-15 Ton", "Mesin 6 Silinder", "Jarak Jauh"],
    color: "#FE5E00"
  },
  {
    slug: "tractor-head",
    label: "Tractor Head",
    categoryKey: "tractor_head",
    description: "Kepala traktor untuk angkutan berat, pertambangan, dan perkebunan skala besar.",
    badge: "Heavy Duty",
    specs: ["GVW 40+ Ton", "Mesin Turbo", "Kapasitas Maksimal"],
    color: "#F6C20B"
  }
];
function FusoCategory() {
  const { data: heroSettings } = useHeroSettings();
  const { data: lightDutyProducts = [] } = useFusoProducts(
    "light_duty"
  );
  const { data: mediumDutyProducts = [] } = useFusoProducts(
    "medium_duty"
  );
  const { data: tractorHeadProducts = [] } = useFusoProducts(
    "tractor_head"
  );
  const addLead = useAddLead();
  const [submitting, setSubmitting] = reactExports.useState(false);
  const productsByCategory = {
    light_duty: lightDutyProducts,
    medium_duty: mediumDutyProducts,
    tractor_head: tractorHeadProducts
  };
  const handleFleetCTA = async (e) => {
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
        vehicle: "Mitsubishi Fuso (Fleet)",
        source: LeadSource.cta,
        vehicleContext: JSON.stringify({
          page: "fuso-category",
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
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SEOHead,
      {
        title: "Mitsubishi Fuso | Truk & Kendaraan Niaga",
        description: "Mitsubishi Fuso — solusi kendaraan niaga terbaik untuk logistik, pertambangan, dan fleet perusahaan."
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "section",
        {
          className: "w-full h-[160px] md:h-[520px] relative flex items-end overflow-hidden",
          style: { background: "#1a1c1e" },
          "data-ocid": "fuso_category.hero",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(HeroImage, { id: heroSettings == null ? void 0 : heroSettings.fusoHeroId }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative container mx-auto px-4 sm:px-6 pb-8", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "text-white/60 text-sm mb-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "/", className: "hover:text-white transition-colors", children: "Beranda" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mx-2", children: "/" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white", children: "Produk Fuso" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden md:block", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block bg-[#F6C20B] text-black text-xs font-black px-3 py-1 uppercase tracking-widest", children: "FUSO" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl md:text-4xl font-bold text-white font-display mt-2", children: "Mitsubishi Fuso" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/80 mt-1 text-sm md:text-base max-w-xl", children: "Solusi kendaraan niaga terpercaya untuk logistik, ekspedisi, pertambangan, dan fleet perusahaan." })
              ] })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 sm:px-6 py-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl md:text-2xl font-bold text-gray-900 font-display", children: "Pilih Kategori Kendaraan" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-500 mt-1 text-sm", children: "Kami menyediakan berbagai kategori truk Fuso untuk memenuhi kebutuhan bisnis Anda" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "grid grid-cols-1 md:grid-cols-3 gap-6",
            "data-ocid": "fuso_category.list",
            children: FUSO_CATEGORIES.map((cat, idx) => {
              const products = productsByCategory[cat.categoryKey] ?? [];
              const imageIds = products.filter((p) => p.isActive).map((p) => {
                var _a;
                return ((_a = p.mainImageId) == null ? void 0 : _a.toString()) ?? null;
              });
              return /* @__PURE__ */ jsxRuntimeExports.jsx(
                CategoryCard,
                {
                  cat,
                  idx,
                  imageIds
                },
                cat.slug
              );
            })
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "section",
        {
          className: "bg-gray-900 py-12 px-4",
          "data-ocid": "fuso_category.fleet_cta",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-xl mx-auto text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl font-bold text-white mb-2", children: "Penawaran Fleet Mitsubishi Fuso" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-300 mb-6 text-sm", children: "Dapatkan penawaran terbaik untuk pembelian armada kendaraan Fuso" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "form",
              {
                onSubmit: handleFleetCTA,
                className: "space-y-3",
                "data-ocid": "fuso_category.fleet_form",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      name: "nama",
                      placeholder: "Nama Lengkap",
                      required: true,
                      className: "w-full px-4 py-3 rounded-none bg-white text-gray-900 text-sm outline-none focus:ring-2 focus:ring-[#FE5E00]",
                      "data-ocid": "fuso_category.fleet_name_input"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      name: "telepon",
                      placeholder: "No. Telephone",
                      required: true,
                      className: "w-full px-4 py-3 rounded-none bg-white text-gray-900 text-sm outline-none focus:ring-2 focus:ring-[#FE5E00]",
                      "data-ocid": "fuso_category.fleet_phone_input"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "submit",
                      disabled: submitting,
                      className: "w-full bg-[#FE5E00] text-white font-bold py-3 text-sm hover:bg-orange-600 transition-colors disabled:opacity-60",
                      "data-ocid": "fuso_category.fleet_submit_button",
                      children: submitting ? "Mengirim..." : "Minta Penawaran"
                    }
                  )
                ]
              }
            )
          ] })
        }
      )
    ] })
  ] });
}
export {
  FusoCategory as default
};
