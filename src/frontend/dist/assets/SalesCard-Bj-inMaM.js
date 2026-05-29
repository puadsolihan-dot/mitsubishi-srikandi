import { j as jsxRuntimeExports } from "./index-CCHKn2xg.js";
import { u as useSiteSettings, G as useSalesProfile, h as useMediaUrl } from "./useBackend-iwgN5fY8.js";
import { e as SiWhatsapp } from "./index-8qYZp9nX.js";
import { P as Phone } from "./phone-D_sduSPv.js";
function SalesCard({ variant = "vertical" }) {
  const { data: settings } = useSiteSettings();
  const { data: sales } = useSalesProfile();
  const photoUrl = useMediaUrl(sales == null ? void 0 : sales.photoId);
  const waNumber = (settings == null ? void 0 : settings.whatsapp) ?? "6285212340778";
  const waLink = `https://wa.me/${waNumber}?text=Halo%20${encodeURIComponent((sales == null ? void 0 : sales.name) ?? "Fuad")}%2C%20saya%20tertarik%20dengan%20produk%20Mitsubishi`;
  const callLink = `tel:${(settings == null ? void 0 : settings.phone) ?? "085212340778"}`;
  if (variant === "horizontal") {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-center gap-3 bg-card border border-border p-3 shadow-card",
        "data-ocid": "sales.card",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 overflow-hidden flex-shrink-0 bg-muted", children: photoUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: photoUrl,
              alt: (sales == null ? void 0 : sales.name) ?? "Sales",
              className: "w-full h-full object-cover"
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full bg-[#CC0000] flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white font-bold text-lg", children: "F" }) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Sales Consultant" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground text-sm truncate", children: (sales == null ? void 0 : sales.name) ?? "Fuad" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Mitsubishi Srikandi Subang" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "a",
            {
              href: waLink,
              target: "_blank",
              rel: "noopener noreferrer",
              className: "flex-shrink-0 bg-[#398E3D] text-white px-3 py-1.5 text-xs font-semibold flex items-center gap-1.5 hover:bg-[#2d7531] transition-colors",
              "data-ocid": "sales.whatsapp_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(SiWhatsapp, { className: "w-3.5 h-3.5" }),
                "WA"
              ]
            }
          )
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "bg-card border border-border p-5 shadow-card",
      "data-ocid": "sales.card",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center text-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 overflow-hidden bg-muted", children: photoUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: photoUrl,
            alt: (sales == null ? void 0 : sales.name) ?? "Sales",
            className: "w-full h-full object-cover"
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full bg-[#CC0000] flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white font-bold text-3xl", children: "F" }) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wide mb-0.5", children: "Sales Consultant" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-foreground text-base", children: (sales == null ? void 0 : sales.name) ?? "Fuad" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Mitsubishi Srikandi Subang" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full flex gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "a",
            {
              href: callLink,
              className: "flex-1 border border-border text-foreground py-2 text-xs font-semibold flex items-center justify-center gap-1.5 hover:bg-muted transition-colors",
              "data-ocid": "sales.call_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-3.5 h-3.5" }),
                "Telpon"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "a",
            {
              href: waLink,
              target: "_blank",
              rel: "noopener noreferrer",
              className: "flex-1 bg-[#398E3D] text-white py-2 text-xs font-semibold flex items-center justify-center gap-1.5 hover:bg-[#2d7531] transition-colors",
              "data-ocid": "sales.whatsapp_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(SiWhatsapp, { className: "w-3.5 h-3.5" }),
                "WhatsApp"
              ]
            }
          )
        ] })
      ] })
    }
  );
}
export {
  SalesCard as S
};
