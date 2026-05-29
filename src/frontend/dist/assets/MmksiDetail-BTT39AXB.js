import { j as jsxRuntimeExports, r as reactExports, b as useParams } from "./index-CCHKn2xg.js";
import { u as useActor, a as useQuery, c as createActor, H as HeroType } from "./backend-CjLMck42.js";
import { S as SEOHead } from "./SEOHead-CaUrdzOp.js";
import { S as SalesCard } from "./SalesCard-Bj-inMaM.js";
import { j as useMmksiProduct, k as useMmksiVariants, e as useMmksiProducts, l as useMmksiVariantColors, m as useMmksiSpecs, n as useMmksiFootnotes, o as useMmksiFeatureImages, p as useMmksiAfterSaleImages, h as useMediaUrl } from "./useBackend-iwgN5fY8.js";
import { D as Download, d as downloadFile } from "./downloadFile-DSE_OsEo.js";
import { b as formatRupiah } from "./formatters-DeOyLkql.js";
import { S as Share2 } from "./share-2-CpgWE6gH.js";
import { M as MessageCircle } from "./message-circle-BZsLFikd.js";
import { C as Calculator } from "./calculator-Cf5vetqz.js";
import "./index-8qYZp9nX.js";
import "./phone-D_sduSPv.js";
import "./createLucideIcon-DNEW2LbA.js";
const SPEC_CSS = `
.spec-wrap{font-family:'Plus Jakarta Sans',system-ui,sans-serif}
.spec-wrap table{border-collapse:collapse;width:100%;min-width:640px;font-size:13px}
.spec-scr{overflow-x:auto;-webkit-overflow-scrolling:touch}
.spec-scr::-webkit-scrollbar{display:none}
.spec-scr{-ms-overflow-style:none;scrollbar-width:none}
.spec-wrap .sh{background:#CC0000;color:#fff;box-shadow:0 3px 16px rgba(204,0,0,.25)}
.spec-wrap .sh th{padding:8px 16px;font-weight:700;text-align:center;border-bottom:1px solid #990000}
.spec-wrap .sh th:first-child{text-align:left}
.spec-wrap .sh th+th{border-left:1px solid #990000}
.spec-wrap .st{cursor:pointer;transition:background-color 250ms ease,color 250ms ease,box-shadow 250ms ease,border-color 250ms ease;border-bottom:1px solid #c8c8cc;background:#e5e5e7;color:#1a1a1a}
.spec-wrap .st:hover{background:#dbdbdf}
.spec-wrap .st:active{background:#d0d0d4}
.spec-wrap .st.on{border-bottom-color:#e5e5e5;background:#1a1c1e;color:#fff;box-shadow:0 3px 12px rgba(0,0,0,.2)}
.spec-wrap .st.on:hover{background:#26282b}
.spec-wrap .st.on:active{background:#121314}
.spec-wrap .st td{padding:8px 16px}
.spec-wrap .sl{display:flex;align-items:center}
.spec-wrap .sn{font-weight:700;font-size:13px;letter-spacing:.14em}
.spec-wrap .sr{display:flex;align-items:center;justify-content:flex-end}
.spec-wrap .sb{width:0;height:0;border-radius:2px;background:#CC0000;margin-left:0;flex-shrink:0;transition:width .25s cubic-bezier(.34,1.56,.64,1) .05s,height .25s cubic-bezier(.34,1.56,.64,1) .05s,margin .25s cubic-bezier(.34,1.56,.64,1) .05s}
.spec-wrap .st.on .sb{width:6px;height:6px;margin-left:10px}
.spec-wrap .sc{width:14px;height:14px;opacity:.35;transition:transform .35s cubic-bezier(.34,1.56,.64,1),opacity .25s ease}
.spec-wrap .st.on .sc{transform:rotate(180deg);opacity:.6}
.spec-wrap .bw{padding:0;border:0;background:transparent}
.spec-wrap .bd{max-height:0;overflow:hidden;transition:max-height .5s cubic-bezier(.32,.72,0,1);opacity:0}
.spec-wrap .bd.on{opacity:1}
.spec-wrap .dr{opacity:0;transform:translateX(10px);transition:opacity .3s,transform .3s}
.spec-wrap .dr.v{opacity:1;transform:translateX(0)}
.spec-wrap .dr td{padding:8px 16px;color:#404040;border-left:1px solid #e5e5e5;text-align:center}
.spec-wrap .dr td:first-child{padding-left:24px;text-align:left;color:#555;border-left:none}
.spec-wrap .w{background:#fff}
.spec-wrap .g{background:#f9fafb}
.spec-wrap .dr+.dr{border-top:1px solid #f0f0f0}
`;
function SpecHeaderBlock({ specData }) {
  var _a, _b;
  const { header, columns, tabs } = specData;
  const sortedCols = [...columns].sort(
    (a, b) => Number(a.sortOrder) - Number(b.sortOrder)
  );
  const sortedTabs = [...tabs].sort(
    (a, b) => Number(a.tab.sortOrder) - Number(b.tab.sortOrder)
  );
  const defaultOpen = ((_a = sortedTabs.find((t) => t.tab.isDefaultOpen)) == null ? void 0 : _a.tab.id) ?? ((_b = sortedTabs[0]) == null ? void 0 : _b.tab.id) ?? null;
  const [openTabId, setOpenTabId] = reactExports.useState(defaultOpen);
  const bodyRefs = reactExports.useRef({});
  const totalCols = 1 + sortedCols.length;
  const variantWidth = sortedCols.length > 0 ? ((100 - 34) / sortedCols.length).toFixed(2) : "33";
  function animateRows(bodyEl) {
    const rows = bodyEl.querySelectorAll(".dr");
    for (const r of Array.from(rows)) {
      r.classList.remove("v");
    }
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        for (const r of Array.from(rows)) {
          r.classList.add("v");
        }
      });
    });
  }
  function handleTabClick(tabId, rowCount) {
    if (openTabId === tabId) {
      setOpenTabId(null);
    } else {
      setOpenTabId(tabId);
      setTimeout(() => {
        const bodyEl = bodyRefs.current[tabId];
        if (bodyEl) {
          bodyEl.style.maxHeight = `${rowCount * 38}px`;
          animateRows(bodyEl);
        }
      }, 0);
    }
  }
  reactExports.useEffect(() => {
    if (!openTabId) return;
    const bodyEl = bodyRefs.current[openTabId];
    if (!bodyEl) return;
    const tabData = sortedTabs.find((t) => t.tab.id === openTabId);
    if (!tabData) return;
    bodyEl.style.maxHeight = `${tabData.rows.length * 38}px`;
    animateRows(bodyEl);
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-8", "data-ocid": "mmksi_spec.header_block", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "h2",
      {
        style: {
          fontWeight: 800,
          fontSize: "13px",
          letterSpacing: ".15em",
          textTransform: "uppercase",
          margin: "0 0 10px",
          color: "#1a1a1a"
        },
        children: header.title
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "spec-scr", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("colgroup", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("col", { style: { width: "34%" } }),
        sortedCols.map((col) => /* @__PURE__ */ jsxRuntimeExports.jsx("col", { style: { width: `${variantWidth}%` } }, col.id))
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "sh", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", {}),
        sortedCols.map((col) => /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: col.name }, col.id))
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: sortedTabs.map((tabData) => {
        const tab = tabData.tab;
        const isOpen = openTabId === tab.id;
        const sortedRows = [...tabData.rows].sort(
          (a, b) => Number(a.row.sortOrder) - Number(b.row.sortOrder)
        );
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "tr",
            {
              className: `st${isOpen ? " on" : ""}`,
              onClick: () => handleTabClick(tab.id, sortedRows.length),
              onKeyDown: (e) => {
                if (e.key === "Enter" || e.key === " ")
                  handleTabClick(tab.id, sortedRows.length);
              },
              "data-ocid": `mmksi_spec.tab.${tab.id}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: totalCols, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  style: {
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between"
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sl", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sn", children: tab.name }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sb" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sr", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "svg",
                      {
                        className: "sc",
                        fill: "none",
                        stroke: "currentColor",
                        strokeWidth: "2.5",
                        viewBox: "0 0 24 24",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("title", { children: "chevron" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "path",
                            {
                              strokeLinecap: "round",
                              strokeLinejoin: "round",
                              d: "M19 9l-7 7-7-7"
                            }
                          )
                        ]
                      }
                    ) })
                  ]
                }
              ) })
            },
            `tab-${tab.id}`
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "bw", children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: totalCols, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              ref: (el) => {
                bodyRefs.current[tab.id] = el;
              },
              className: `bd${isOpen ? " on" : ""}`,
              style: isOpen ? void 0 : { maxHeight: 0 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("colgroup", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("col", { style: { width: "34%" } }),
                  sortedCols.map((col) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "col",
                    {
                      style: { width: `${variantWidth}%` }
                    },
                    col.id
                  ))
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: sortedRows.map((rowData, rowIdx) => {
                  const row = rowData.row;
                  const cells = [...rowData.cells].sort(
                    (a, b) => sortedCols.findIndex(
                      (c) => c.id === a.columnId
                    ) - sortedCols.findIndex(
                      (c) => c.id === b.columnId
                    )
                  );
                  const rowClass = `dr ${rowIdx % 2 === 0 ? "w" : "g"}`;
                  if (!row.rowLabel && cells.length === 1 && Number(cells[0].colspan) === sortedCols.length) {
                    return /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: rowClass, children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: totalCols, children: cells[0].value }) }, row.id);
                  }
                  return /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: rowClass, children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: row.rowLabel }),
                    (() => {
                      const rendered = [];
                      for (const cell of cells) {
                        const span = Number(cell.colspan);
                        rendered.push(
                          span > 1 ? /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: span, children: cell.value }, cell.id) : /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: cell.value }, cell.id)
                        );
                      }
                      return rendered;
                    })()
                  ] }, row.id);
                }) })
              ] })
            }
          ) }) }, `body-${tab.id}`)
        ] });
      }) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "p",
      {
        style: {
          fontSize: "11px",
          color: "#888",
          fontStyle: "italic",
          marginTop: "6px"
        },
        children: "*Untuk spesifikasi lengkap hubungi sales atau download Brosur."
      }
    )
  ] });
}
function MmksiSpecTable({ vehicleId }) {
  const { actor, isFetching } = useActor(createActor);
  const { data, isLoading } = useQuery({
    queryKey: ["vehicleSpecs", vehicleId],
    queryFn: async () => {
      if (!actor) return null;
      const r = await actor.getVehicleSpecs(vehicleId);
      if ("err" in r) return null;
      return r.ok;
    },
    enabled: !!actor && !isFetching
  });
  if (isLoading || !data) return null;
  if (!data.tabs || data.tabs.length === 0) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "spec-wrap", "data-ocid": "mmksi_spec.table", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("style", { children: SPEC_CSS }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SpecHeaderBlock, { specData: data })
  ] });
}
function ColorSwatchItem({
  color,
  idx,
  selectedIdx,
  onSelect,
  size = "md"
}) {
  const url = useMediaUrl(
    color.swatchImageId ? String(color.swatchImageId) : void 0
  );
  const isSelected = selectedIdx === idx;
  const dim = size === "sm" ? "w-10 h-10" : "w-16 h-16";
  const ocid = size === "sm" ? `mmksi_detail.mobile_color_swatch.${idx + 1}` : `mmksi_detail.color_swatch.${idx + 1}`;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      type: "button",
      title: color.colorName,
      onClick: () => onSelect(idx),
      className: `${dim} overflow-hidden transition-all ${isSelected ? "ring-2 ring-offset-2 ring-gray-400" : "ring-1 ring-gray-200"}`,
      "data-ocid": ocid,
      children: (url == null ? void 0 : url.startsWith("https://")) ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "img",
        {
          src: url,
          alt: color.colorName,
          className: "w-full h-full object-cover"
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full bg-muted flex items-center justify-center text-xs text-muted-foreground", children: color.colorName.slice(0, 2) })
    }
  );
}
function VariantThumbItem({
  variant,
  idx,
  selectedIdx,
  onSelect
}) {
  const url = useMediaUrl(
    variant.thumbnailId ? String(variant.thumbnailId) : void 0
  );
  const isSelected = selectedIdx === idx;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      onClick: () => onSelect(idx),
      className: `flex flex-col items-center gap-1 flex-shrink-0 transition-opacity ${isSelected ? "opacity-100" : "opacity-50 hover:opacity-75"}`,
      "data-ocid": `mmksi_detail.variant.${idx + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 overflow-hidden bg-gray-100", children: (url == null ? void 0 : url.startsWith("https://")) ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: url,
            alt: variant.name,
            className: "w-full h-full object-contain"
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full bg-gray-200" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: `text-[11px] font-medium leading-tight text-center ${isSelected ? "text-gray-900" : "text-gray-400"}`,
              children: variant.name
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: `absolute bottom-0 left-0 h-0.5 bg-[#CC0000] transition-all duration-300 ${isSelected ? "w-full" : "w-0"}`
            }
          )
        ] })
      ]
    }
  );
}
function MobileVariantThumb({
  variant,
  idx,
  selectedIdx,
  onSelect
}) {
  const url = useMediaUrl(
    variant.thumbnailId ? String(variant.thumbnailId) : void 0
  );
  const isSelected = selectedIdx === idx;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      onClick: () => onSelect(idx),
      className: `flex flex-col items-center gap-1 flex-shrink-0 min-w-[4rem] transition-opacity ${isSelected ? "opacity-100" : "opacity-50 hover:opacity-75"}`,
      "data-ocid": `mmksi_detail.mobile_variant.${idx + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `w-16 h-12 overflow-hidden bg-gray-100 ${isSelected ? "ring-1 ring-[#CC0000]" : ""}`,
            children: (url == null ? void 0 : url.startsWith("https://")) ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: url,
                alt: variant.name,
                className: "w-full h-full object-contain"
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full bg-gray-200" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative pb-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: `text-[11px] font-medium text-center leading-tight ${isSelected ? "text-gray-900" : "text-gray-400"}`,
              children: variant.name
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: `absolute bottom-0 left-0 h-0.5 bg-[#CC0000] transition-all duration-300 ${isSelected ? "w-full" : "w-0"}`
            }
          )
        ] })
      ]
    }
  );
}
function FeatureImageItem({ img }) {
  const url = useMediaUrl(img.imageId ? String(img.imageId) : void 0);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative overflow-hidden group", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-video overflow-hidden bg-gray-100", children: (url == null ? void 0 : url.startsWith("https://")) ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      "img",
      {
        src: url,
        alt: img.title,
        className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-300",
        loading: "lazy"
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full bg-gray-200" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-gray-900 p-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white font-semibold text-sm", children: img.title }),
      img.description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-400 text-xs mt-0.5", children: img.description })
    ] })
  ] });
}
function AfterSaleImageItem({
  img,
  index
}) {
  const url = useMediaUrl(img.imageId ? String(img.imageId) : void 0);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "overflow-hidden bg-gray-200",
      style: { aspectRatio: "10/4.5" },
      children: (url == null ? void 0 : url.startsWith("https://")) ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "img",
        {
          src: url,
          alt: `Purna Jual ${index + 1}`,
          className: "w-full h-full object-cover",
          loading: "lazy"
        }
      ) : null
    }
  );
}
function RelatedVehicleCard({
  product,
  idx
}) {
  const url = useMediaUrl(
    product.heroMediaId ? String(product.heroMediaId) : void 0
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "a",
    {
      href: `/mmksi/${product.slug}`,
      className: "group block border border-gray-100 hover:shadow-md transition-shadow",
      "data-ocid": `mmksi_detail.related.item.${idx + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-video overflow-hidden bg-gray-50", children: (url == null ? void 0 : url.startsWith("https://")) ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: url,
            alt: product.name,
            className: "w-full h-full object-cover group-hover:scale-105 transition-transform",
            loading: "lazy"
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full bg-gray-100 flex items-center justify-center text-3xl", children: "🚗" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-xs text-gray-900", children: product.name }) })
      ]
    }
  );
}
function CarMainImage({
  colorImageId,
  variantThumbId,
  heroMediaId,
  name
}) {
  const colorUrl = useMediaUrl(colorImageId ?? void 0);
  const variantUrl = useMediaUrl(variantThumbId ?? void 0);
  const heroUrl = useMediaUrl(heroMediaId ?? void 0);
  const url = ((colorUrl == null ? void 0 : colorUrl.startsWith("https://")) ? colorUrl : void 0) ?? ((variantUrl == null ? void 0 : variantUrl.startsWith("https://")) ? variantUrl : void 0) ?? ((heroUrl == null ? void 0 : heroUrl.startsWith("https://")) ? heroUrl : void 0);
  return url ? /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: url, alt: name, className: "w-full h-full object-contain" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full bg-gray-50 flex items-center justify-center text-6xl", children: "🚗" });
}
function MmksiDetail() {
  const { slug } = useParams({ strict: false });
  const [selectedVariantIdx, setSelectedVariantIdx] = reactExports.useState(0);
  const [selectedColorIdx, setSelectedColorIdx] = reactExports.useState(0);
  const [isPremium, setIsPremium] = reactExports.useState(false);
  const [downloading, setDownloading] = reactExports.useState(false);
  const { data: product, isLoading } = useMmksiProduct(slug ?? "");
  const { data: variants = [] } = useMmksiVariants(product == null ? void 0 : product.id);
  const { data: allProducts = [] } = useMmksiProducts();
  const selectedVariant = variants[selectedVariantIdx];
  const { data: colors = [] } = useMmksiVariantColors(selectedVariant == null ? void 0 : selectedVariant.id);
  const { data: _specs = [] } = useMmksiSpecs(product == null ? void 0 : product.id);
  const { data: footnotes = [] } = useMmksiFootnotes(product == null ? void 0 : product.id);
  const { data: featureImages = [] } = useMmksiFeatureImages(product == null ? void 0 : product.id);
  const { data: afterSaleImages = [] } = useMmksiAfterSaleImages(product == null ? void 0 : product.id);
  const selectedColor = colors[selectedColorIdx];
  const activePrice = selectedColor ? Number(selectedColor.price) : selectedVariant ? Number(selectedVariant.price) : 0;
  const heroUrl = useMediaUrl(
    (product == null ? void 0 : product.heroMediaId) ? String(product.heroMediaId) : void 0
  );
  const titleImgUrl = useMediaUrl(
    (product == null ? void 0 : product.titleImageId) ? String(product.titleImageId) : void 0
  );
  const brochureUrl = useMediaUrl(
    (product == null ? void 0 : product.brochureId) ? String(product.brochureId) : void 0
  );
  const handleVariantChange = reactExports.useCallback((idx) => {
    setSelectedVariantIdx(idx);
    setSelectedColorIdx(0);
    setIsPremium(false);
  }, []);
  const handleShare = () => {
    if (navigator.share)
      navigator.share({ title: product == null ? void 0 : product.name, url: window.location.href });
    else navigator.clipboard.writeText(window.location.href);
  };
  const handleDownload = async () => {
    if (!brochureUrl || !product) return;
    setDownloading(true);
    try {
      await downloadFile(brochureUrl, `Brosur-${product.name}.pdf`);
    } finally {
      setDownloading(false);
    }
  };
  const related = allProducts.filter((p) => p.isActive && String(p.id) !== String(product == null ? void 0 : product.id)).slice(0, 4);
  const waText = `Halo Fuad, saya tertarik dengan ${(product == null ? void 0 : product.name) ?? "Mitsubishi"}. Mohon informasi lebih lanjut.`;
  const waUrl = `https://wa.me/6285212340778?text=${encodeURIComponent(waText)}`;
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "animate-pulse", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-40 md:h-[30rem] bg-muted" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 sm:px-6 py-8 space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-8 bg-muted w-1/2" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4 bg-muted w-3/4" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-64 bg-muted" })
      ] })
    ] }) });
  }
  if (!product) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 sm:px-6 py-20 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-6xl mb-4", children: "🚗" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-bold text-foreground", children: "Produk tidak ditemukan" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "a",
        {
          href: "/mmksi",
          className: "mt-4 inline-block text-[#CC0000] font-semibold hover:underline",
          children: "Lihat katalog"
        }
      )
    ] }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SEOHead,
      {
        title: `${product.name} | Mitsubishi Srikandi Subang`,
        description: product.description.slice(0, 160),
        ogImage: (heroUrl == null ? void 0 : heroUrl.startsWith("https://")) ? heroUrl : void 0
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "section",
        {
          className: "w-full h-[160px] md:h-[520px] relative overflow-hidden",
          style: { background: "#1a1c1e" },
          "data-ocid": "mmksi_detail.hero",
          children: [
            product.heroType === HeroType.video && (heroUrl == null ? void 0 : heroUrl.startsWith("https://")) ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              "video",
              {
                src: heroUrl,
                autoPlay: true,
                muted: true,
                loop: true,
                playsInline: true,
                className: "absolute inset-0 w-full h-full object-cover"
              }
            ) : (heroUrl == null ? void 0 : heroUrl.startsWith("https://")) ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: heroUrl,
                alt: product.name,
                className: "absolute inset-0 w-full h-full object-cover"
              }
            ) : null,
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-black/20" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-b border-border bg-card", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 sm:px-6 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "text-sm text-muted-foreground flex items-center gap-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "/", className: "hover:text-foreground", children: "Beranda" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "/" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "/mmksi", className: "hover:text-foreground", children: "Produk Mitsubishi" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "/" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium", children: product.name })
      ] }) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 sm:px-6 pt-6 pb-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: (titleImgUrl == null ? void 0 : titleImgUrl.startsWith("https://")) ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: titleImgUrl,
              alt: product.name,
              className: "h-10 md:h-14 object-contain"
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl md:text-3xl font-black text-foreground font-display", children: product.name }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: handleShare,
              className: "flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors ml-4 flex-shrink-0",
              "data-ocid": "mmksi_detail.share_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Share2, { className: "w-4 h-4" }),
                " Bagikan"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "text-muted-foreground mt-3 text-sm leading-relaxed max-w-2xl prose prose-sm",
            dangerouslySetInnerHTML: { __html: product.description || "" }
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 sm:px-6 py-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden md:grid md:grid-cols-[20%_50%_30%] gap-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground uppercase mb-3", children: "Pilih Warna" }),
            colors.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-4", children: colors.map((c, ci) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                ColorSwatchItem,
                {
                  color: c,
                  idx: ci,
                  selectedIdx: selectedColorIdx,
                  onSelect: setSelectedColorIdx,
                  size: "md"
                },
                String(c.id)
              )) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-3 font-medium", children: selectedColor == null ? void 0 : selectedColor.colorName })
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Tidak ada pilihan warna" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full aspect-video overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              CarMainImage,
              {
                colorImageId: (selectedColor == null ? void 0 : selectedColor.carImageId) ? String(selectedColor.carImageId) : null,
                variantThumbId: (selectedVariant == null ? void 0 : selectedVariant.thumbnailId) ? String(selectedVariant.thumbnailId) : null,
                heroMediaId: product.heroMediaId ? String(product.heroMediaId) : null,
                name: product.name
              }
            ) }),
            (selectedVariant == null ? void 0 : selectedVariant.isPremium) && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex mt-3 border border-border",
                "data-ocid": "mmksi_detail.premium_toggle",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setIsPremium(false),
                      className: `px-6 py-2 text-sm font-semibold transition-colors ${!isPremium ? "bg-gray-900 text-white" : "bg-card text-foreground border-r border-border"}`,
                      children: "Ultimate"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setIsPremium(true),
                      className: `px-6 py-2 text-sm font-semibold transition-colors ${isPremium ? "bg-gray-900 text-white" : "bg-card text-foreground"}`,
                      children: "Ultimate Premium"
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-black text-foreground mt-3 text-center", children: activePrice > 0 ? formatRupiah(activePrice) : "Hubungi Kami" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground uppercase mb-3", children: "Pilih Varian" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap justify-start gap-3", children: variants.map((v, vi) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              VariantThumbItem,
              {
                variant: v,
                idx: vi,
                selectedIdx: selectedVariantIdx,
                onSelect: handleVariantChange
              },
              String(v.id)
            )) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "md:hidden space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-video w-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            CarMainImage,
            {
              colorImageId: (selectedColor == null ? void 0 : selectedColor.carImageId) ? String(selectedColor.carImageId) : null,
              variantThumbId: (selectedVariant == null ? void 0 : selectedVariant.thumbnailId) ? String(selectedVariant.thumbnailId) : null,
              heroMediaId: product.heroMediaId ? String(product.heroMediaId) : null,
              name: product.name
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center font-bold text-foreground", children: selectedVariant == null ? void 0 : selectedVariant.name }),
          (selectedVariant == null ? void 0 : selectedVariant.isPremium) && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "flex justify-center",
              "data-ocid": "mmksi_detail.mobile_premium_toggle",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 border border-border", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setIsPremium(false),
                    className: `px-4 py-2 text-sm font-semibold text-center ${!isPremium ? "bg-gray-900 text-white" : "bg-card text-foreground"}`,
                    children: "Ultimate"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setIsPremium(true),
                    className: `px-4 py-2 text-sm font-semibold text-center border-l border-border ${isPremium ? "bg-gray-900 text-white" : "bg-card text-foreground"}`,
                    children: "Ultimate Premium"
                  }
                )
              ] })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-black text-foreground text-center", children: activePrice > 0 ? formatRupiah(activePrice) : "Hubungi Kami" }),
          colors.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap justify-center gap-1.5", children: colors.slice(0, 7).map((c, ci) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            ColorSwatchItem,
            {
              color: c,
              idx: ci,
              selectedIdx: selectedColorIdx,
              onSelect: setSelectedColorIdx,
              size: "sm"
            },
            String(c.id)
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap justify-start gap-3 pt-1", children: variants.map((v, vi) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            MobileVariantThumb,
            {
              variant: v,
              idx: vi,
              selectedIdx: selectedVariantIdx,
              onSelect: handleVariantChange
            },
            String(v.id)
          )) })
        ] }),
        (footnotes.length > 0 || true) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 grid grid-cols-1 md:grid-cols-[70%_30%] gap-6 items-start", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: footnotes.map((fn) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "p",
            {
              className: "text-xs text-muted-foreground leading-relaxed",
              children: [
                "* ",
                fn.note
              ]
            },
            String(fn.id)
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SalesCard, { variant: "vertical" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "sticky bottom-0 z-10 bg-card border-t border-border py-3 shadow-md",
          "data-ocid": "mmksi_detail.cta",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 sm:px-6 flex gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "a",
              {
                href: waUrl,
                target: "_blank",
                rel: "noopener noreferrer",
                className: "flex-1 flex items-center justify-center gap-2 bg-[#25D366] text-white py-3 text-sm font-bold hover:bg-[#1ebe57] transition-colors",
                "data-ocid": "mmksi_detail.whatsapp_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-4 h-4" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: "WhatsApp" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sm:hidden", children: "WA" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "a",
              {
                href: "/simulasi-kredit",
                className: "flex-1 flex items-center justify-center gap-2 bg-[#FEA500] text-white py-3 text-sm font-bold hover:bg-[#e69500] transition-colors",
                "data-ocid": "mmksi_detail.simulasi_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Calculator, { className: "w-4 h-4" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: "Simulasi Kredit" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sm:hidden", children: "Simulasi" })
                ]
              }
            ),
            (brochureUrl == null ? void 0 : brochureUrl.startsWith("https://")) && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: handleDownload,
                disabled: downloading,
                className: "flex-1 flex items-center justify-center gap-2 bg-gray-800 text-white py-3 text-sm font-bold hover:bg-gray-900 transition-colors disabled:opacity-60",
                "data-ocid": "mmksi_detail.download_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-4 h-4" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: downloading ? "Mengunduh..." : "Download Brosur" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sm:hidden", children: "Brosur" })
                ]
              }
            )
          ] })
        }
      ),
      afterSaleImages.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "section",
        {
          className: "bg-muted/40 py-10",
          "data-ocid": "mmksi_detail.after_sale",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 sm:px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-[60%_40%] gap-8 items-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-[#CC0000] font-black uppercase tracking-widest", children: "Layanan Purna Jual" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl font-bold text-foreground font-display mt-1", children: "Keunggulan Layanan Kami" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-2", children: "Mitsubishi Motors berkomitmen memberikan pelayanan purna jual terbaik untuk Anda." })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-3", children: afterSaleImages.slice(0, 2).map((img, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              AfterSaleImageItem,
              {
                img,
                index: i
              },
              String(img.id)
            )) })
          ] }) })
        }
      ),
      featureImages.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-10", "data-ocid": "mmksi_detail.features", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 sm:px-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold text-foreground font-display mb-6", children: "Fitur Unggulan" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-4", children: featureImages.slice(0, 3).map((img) => /* @__PURE__ */ jsxRuntimeExports.jsx(FeatureImageItem, { img }, String(img.id))) })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-10", "data-ocid": "mmksi_detail.specs", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 sm:px-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "h2",
          {
            className: "text-xl font-bold font-display mb-6",
            style: { color: "#1a1a1a" },
            children: "Spesifikasi Kendaraan"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(MmksiSpecTable, { vehicleId: String(product.id) })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "section",
        {
          className: "bg-[#CC0000] py-10",
          "data-ocid": "mmksi_detail.cta_bottom",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 sm:px-6 text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-2xl font-bold text-white font-display", children: [
              "Tertarik dengan ",
              product.name,
              "?"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/80 mt-2 text-sm", children: "Hubungi sales consultant kami untuk penawaran terbaik" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "a",
              {
                href: waUrl,
                target: "_blank",
                rel: "noopener noreferrer",
                className: "inline-block mt-4 bg-white text-[#CC0000] px-8 py-3 font-bold hover:bg-gray-100 transition-colors",
                "data-ocid": "mmksi_detail.cta_whatsapp_button",
                children: "Konsultasi Sekarang"
              }
            )
          ] })
        }
      ),
      related.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-10", "data-ocid": "mmksi_detail.related", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 sm:px-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold text-foreground font-display mb-6", children: "Produk Lainnya" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-4", children: related.map((p, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          RelatedVehicleCard,
          {
            product: p,
            idx
          },
          String(p.id)
        )) })
      ] }) })
    ] })
  ] });
}
export {
  MmksiDetail as default
};
