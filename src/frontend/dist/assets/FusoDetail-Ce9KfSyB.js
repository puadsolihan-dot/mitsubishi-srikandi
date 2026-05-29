import { r as reactExports, j as jsxRuntimeExports, b as useParams, R as React } from "./index-CCHKn2xg.js";
import { u as useActor, a as useQuery, c as createActor, b as FusoImageType, F as FusoCategory, L as LeadSource } from "./backend-CjLMck42.js";
import { S as SEOHead } from "./SEOHead-CaUrdzOp.js";
import { S as SalesCard } from "./SalesCard-Bj-inMaM.js";
import { r as useFusoProduct, s as useFusoImages, t as useFusoSpecs, f as useFusoProducts, q as useAddLead, h as useMediaUrl } from "./useBackend-iwgN5fY8.js";
import { D as Download, d as downloadFile } from "./downloadFile-DSE_OsEo.js";
import { b as formatRupiah } from "./formatters-DeOyLkql.js";
import { S as Share2 } from "./share-2-CpgWE6gH.js";
import { C as ChevronLeft } from "./chevron-left-XReGGHRQ.js";
import { C as ChevronRight } from "./chevron-right-DS5KIWzN.js";
import { M as MessageCircle } from "./message-circle-BZsLFikd.js";
import { C as Calculator } from "./calculator-Cf5vetqz.js";
import "./index-8qYZp9nX.js";
import "./phone-D_sduSPv.js";
import "./createLucideIcon-DNEW2LbA.js";
const FUSO_SPEC_CSS = `
:root {
  --fuso-accent: #CC0000;
  --fuso-accent-light: rgba(204,0,0,0.08);
  --fuso-text-primary: #1a1a1a;
  --fuso-text-secondary: #555;
  --fuso-text-muted: #888;
  --fuso-border-light: #f0f0f0;
}
.spec-card {
  font-family: 'Inter', system-ui, sans-serif;
  color: var(--fuso-text-primary);
  padding: 24px 8px;
}
.spec-tab-bar {
  display: flex;
  overflow-x: auto;
  border-bottom: 2px solid #e5e5e5;
  margin-bottom: 16px;
  scrollbar-width: none;
  -ms-overflow-style: none;
}
.spec-tab-bar::-webkit-scrollbar { display: none; }
.spec-tab-btn {
  padding: 14px 20px;
  font-size: 14px;
  font-weight: 600;
  color: var(--fuso-text-secondary);
  background: transparent;
  border: none;
  border-bottom: 2px solid transparent;
  cursor: pointer;
  white-space: nowrap;
  margin-bottom: -2px;
  transition: color .2s, border-color .2s;
  display: flex;
  align-items: center;
  gap: 6px;
}
.spec-tab-btn.active {
  color: var(--fuso-accent);
  border-bottom-color: var(--fuso-accent);
}
.spec-tab-content { display: none; }
.spec-tab-content.active { display: block; }
.spec-tab-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}
.spec-toggle-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  font-size: 13px;
  color: var(--fuso-text-secondary);
  background: #f5f5f5;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.25s;
  flex-shrink: 0;
}
.spec-toggle-btn:hover { background: #ebebeb; }
.accordion-button:not(.collapsed) .icon-circle {
  background: var(--fuso-accent-light);
}
.accordion-button:not(.collapsed) .icon-circle i {
  color: var(--fuso-accent);
}
.icon-circle {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #f5f5f5;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 12px;
  font-size: 14px;
  color: var(--fuso-text-secondary);
  transition: all 0.25s;
  flex-shrink: 0;
}
.spec-table {
  width: 100%;
  border-collapse: collapse;
}
.spec-table tr {
  border-bottom: 1px solid var(--fuso-border-light);
  transition: background 0.15s;
}
.spec-table tr:last-child { border-bottom: none; }
.spec-table tr:hover { background: var(--fuso-border-light); }
.spec-table th {
  text-align: left;
  font-weight: 500;
  font-size: 13px;
  color: var(--fuso-text-secondary);
  padding: 12px 16px 12px 0;
  white-space: nowrap;
  width: 45%;
}
.spec-table td {
  font-size: 13px;
  color: var(--fuso-text-muted);
  padding: 12px 8px 12px 0;
  white-space: nowrap;
  width: 15%;
}
.spec-table td:last-child {
  font-weight: 600;
  color: var(--fuso-text-primary);
  white-space: normal;
  width: 40%;
}
.spec-table td.colspan-full {
  font-weight: 600;
  color: var(--fuso-text-primary);
}
.price-tag {
  display: inline-flex;
  align-items: baseline;
  gap: 4px;
}
.price-tag .currency {
  font-size: 16px;
  font-weight: 600;
  color: var(--fuso-accent);
}
.price-tag .amount {
  font-size: 22px;
  font-weight: 700;
  color: var(--fuso-accent);
  letter-spacing: -0.02em;
}
.price-note {
  font-size: 12px;
  color: var(--fuso-text-muted);
  margin-top: 6px;
  font-style: italic;
}
@media (max-width: 640px) {
  .spec-tab-btn { padding: 14px 12px; font-size: 13px; }
  .accordion-button { padding: 14px 16px !important; font-size: 14px !important; }
  .accordion-collapse .accordion-body { padding: 0 16px 16px 16px !important; }
  .icon-circle { display: none; }
  .spec-table th { font-size: 12px; padding: 10px 8px 10px 0; width: 50%; }
  .spec-table td { font-size: 12px; padding: 10px 6px 10px 0; }
}
`;
function formatPrice(numStr) {
  const n = Number.parseInt(numStr, 10);
  if (Number.isNaN(n)) return numStr;
  return n.toLocaleString("id-ID");
}
function PriceCell({
  content,
  priceNote
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "price-tag", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "currency", children: "Rp " }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "amount", children: formatPrice(content) })
    ] }),
    priceNote && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "price-note", children: priceNote })
  ] });
}
function FusoTabContent({ tabId, groups }) {
  const sortedGroups = [...groups].sort(
    (a, b) => Number(a.sortOrder) - Number(b.sortOrder)
  );
  const accordionId = `accordion-${tabId}`;
  const toggleBtnId = `toggleBtn-${tabId}`;
  const [allOpen, setAllOpen] = reactExports.useState(false);
  const collapseRefs = reactExports.useRef({});
  reactExports.useEffect(() => {
    const firstDefaultGroup = sortedGroups.find((g) => g.isDefaultOpen);
    if (firstDefaultGroup) {
      const el = collapseRefs.current[String(firstDefaultGroup.id)];
      if (el) el.classList.add("show");
    }
  }, []);
  function syncToggleLabel() {
    const allShown = sortedGroups.every(
      (g) => {
        var _a;
        return (_a = collapseRefs.current[String(g.id)]) == null ? void 0 : _a.classList.contains("show");
      }
    );
    setAllOpen(allShown);
  }
  function handleToggleAll() {
    if (allOpen) {
      for (const g of sortedGroups) {
        const el = collapseRefs.current[String(g.id)];
        if (el) el.classList.remove("show");
      }
      setAllOpen(false);
    } else {
      for (const g of sortedGroups) {
        const el = collapseRefs.current[String(g.id)];
        if (el) el.classList.add("show");
      }
      setAllOpen(true);
    }
  }
  function handleGroupToggle(groupId) {
    const key = String(groupId);
    const el = collapseRefs.current[key];
    if (!el) return;
    const isShown = el.classList.contains("show");
    if (!isShown) {
      for (const g of sortedGroups) {
        const other = collapseRefs.current[String(g.id)];
        if (other && String(g.id) !== key) other.classList.remove("show");
      }
    }
    el.classList.toggle("show", !isShown);
    setTimeout(syncToggleLabel, 0);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "spec-tab-header", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          id: toggleBtnId,
          className: "spec-toggle-btn",
          onClick: handleToggleAll,
          "data-ocid": `fuso_spec.toggle_all.${tabId}`,
          children: allOpen ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("i", { className: "fas fa-compress" }),
            "Tutup Semua"
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("i", { className: "fas fa-expand" }),
            "Buka Semua"
          ] })
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "accordion accordion-flush", id: accordionId, children: sortedGroups.map((group, gIdx) => {
      const groupKey = String(group.id);
      const isFirstDefault = group.isDefaultOpen && gIdx === 0;
      const headerId = `group-h-${group.id}`;
      const collapseId = `group-c-${group.id}`;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "accordion-item",
          "data-ocid": `fuso_spec.group.${gIdx + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "accordion-header", id: headerId, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                className: `accordion-button${isFirstDefault ? "" : " collapsed"}`,
                onClick: () => handleGroupToggle(group.id),
                "aria-expanded": isFirstDefault ? "true" : "false",
                "aria-controls": collapseId,
                children: [
                  group.groupIcon && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "icon-circle", children: /* @__PURE__ */ jsxRuntimeExports.jsx("i", { className: group.groupIcon }) }),
                  group.groupLabel
                ]
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                id: collapseId,
                ref: (el) => {
                  collapseRefs.current[groupKey] = el;
                },
                className: `accordion-collapse collapse${isFirstDefault ? " show" : ""}`,
                "aria-labelledby": headerId,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "accordion-body", children: /* @__PURE__ */ jsxRuntimeExports.jsx("table", { className: "spec-table", children: /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: [...group.rows].sort(
                  (a, b) => Number(a.sortOrder) - Number(b.sortOrder)
                ).map((row) => {
                  const sortedCells = [...row.cells].sort(
                    (a, b) => Number(a.sortOrder) - Number(b.sortOrder)
                  );
                  const labelCell = sortedCells.find(
                    (c) => c.cellType === "label"
                  );
                  const unitCell = sortedCells.find(
                    (c) => c.cellType === "unit"
                  );
                  const valueCell = sortedCells.find(
                    (c) => c.cellType === "value"
                  );
                  if (row.rowType === "merged") {
                    return /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 3, className: "colspan-full", children: (valueCell == null ? void 0 : valueCell.isPrice) ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                      PriceCell,
                      {
                        content: valueCell.cellContent,
                        priceNote: valueCell.priceNote
                      }
                    ) : (valueCell == null ? void 0 : valueCell.cellContent) ?? "" }) }, String(row.id));
                  }
                  return /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: (labelCell == null ? void 0 : labelCell.cellContent) ?? "" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: (unitCell == null ? void 0 : unitCell.cellContent) ?? "" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: (valueCell == null ? void 0 : valueCell.isPrice) ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                      PriceCell,
                      {
                        content: valueCell.cellContent,
                        priceNote: valueCell.priceNote
                      }
                    ) : (valueCell == null ? void 0 : valueCell.cellContent) ?? "" })
                  ] }, String(row.id));
                }) }) }) })
              }
            )
          ]
        },
        groupKey
      );
    }) })
  ] });
}
function FusoSpecCard({ vehicleId }) {
  const { actor, isFetching } = useActor(createActor);
  const { data, isLoading } = useQuery({
    queryKey: ["fusoSpecData", vehicleId.toString()],
    queryFn: async () => {
      if (!actor) return null;
      const r = await actor.getFusoSpecs(vehicleId);
      return r;
    },
    enabled: !!actor && !isFetching
  });
  const sortedTabs = (data == null ? void 0 : data.tabs) ? [...data.tabs].sort((a, b) => Number(a.sortOrder) - Number(b.sortOrder)) : [];
  const [activeTabId, setActiveTabId] = reactExports.useState(null);
  reactExports.useEffect(() => {
    if (sortedTabs.length > 0 && activeTabId === null) {
      setActiveTabId(sortedTabs[0].id);
    }
  }, [sortedTabs.length, activeTabId]);
  if (isLoading || !data) return null;
  if (!data.tabs || data.tabs.length === 0) return null;
  const effectiveTabId = activeTabId ?? sortedTabs[0].id;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "spec-card", "data-ocid": "fuso_spec.card", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("style", { children: FUSO_SPEC_CSS }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "spec-tab-bar", "data-ocid": "fuso_spec.tab_bar", children: sortedTabs.map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        className: `spec-tab-btn${effectiveTabId === tab.id ? " active" : ""}`,
        onClick: () => setActiveTabId(tab.id),
        "data-ocid": `fuso_spec.tab.${tab.id}`,
        children: [
          tab.tabIcon && /* @__PURE__ */ jsxRuntimeExports.jsx("i", { className: tab.tabIcon }),
          tab.tabLabel
        ]
      },
      String(tab.id)
    )) }),
    sortedTabs.map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: `spec-tab-content${effectiveTabId === tab.id ? " active" : ""}`,
        id: `tab-${tab.id}`,
        "data-ocid": `fuso_spec.tab_content.${tab.id}`,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(FusoTabContent, { tabId: tab.id, groups: tab.groups })
      },
      String(tab.id)
    ))
  ] });
}
function ChassisMainImage({
  mediaId,
  title
}) {
  const url = useMediaUrl(mediaId ?? null);
  const validUrl = (url == null ? void 0 : url.startsWith("https://")) ? url : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative aspect-video overflow-hidden bg-gray-100", children: validUrl && /* @__PURE__ */ jsxRuntimeExports.jsx(
    "img",
    {
      src: validUrl,
      alt: title ?? "",
      className: "w-full h-full object-cover"
    }
  ) });
}
function KaroseriMainImage({
  mediaId,
  title
}) {
  const url = useMediaUrl(mediaId ?? null);
  const validUrl = (url == null ? void 0 : url.startsWith("https://")) ? url : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative aspect-video overflow-hidden bg-gray-100", children: validUrl && /* @__PURE__ */ jsxRuntimeExports.jsx(
    "img",
    {
      src: validUrl,
      alt: title ?? "",
      className: "w-full h-full object-cover transition-opacity duration-700"
    }
  ) });
}
function ChassisThumbItem({
  img,
  idx,
  selectedIdx,
  onSelect
}) {
  const url = useMediaUrl(img.mediaId != null ? img.mediaId.toString() : null);
  const validUrl = (url == null ? void 0 : url.startsWith("https://")) ? url : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      type: "button",
      onClick: () => onSelect(idx),
      className: `flex-shrink-0 w-14 h-10 overflow-hidden ${idx === selectedIdx ? "ring-2 ring-[#FE5E00]" : "ring-1 ring-gray-200"}`,
      children: validUrl && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "img",
        {
          src: validUrl,
          alt: img.title,
          className: "w-full h-full object-cover"
        }
      )
    }
  );
}
function KaroseriDotItem({
  img,
  idx,
  selectedIdx,
  onSelect
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      type: "button",
      onClick: () => onSelect(idx),
      className: `w-2 h-2 transition-all ${idx === selectedIdx ? "bg-[#F6C20B] w-4" : "bg-white/50"}`,
      "aria-label": `Slide ${idx + 1}`
    },
    img.id ? img.id.toString() : `dot-${idx + 1}`
  );
}
function FeatureImageItem({ img }) {
  const url = useMediaUrl(img.mediaId != null ? img.mediaId.toString() : null);
  const validUrl = (url == null ? void 0 : url.startsWith("https://")) ? url : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-video overflow-hidden bg-gray-100", children: validUrl && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "img",
      {
        src: validUrl,
        alt: img.title,
        className: "w-full h-full object-cover",
        loading: "lazy"
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-gray-900 p-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white font-semibold text-sm", children: img.title }),
      img.description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-400 text-xs mt-0.5", children: img.description })
    ] })
  ] });
}
function RelatedFusoCard({
  product,
  catSlug,
  idx
}) {
  const heroUrl = useMediaUrl(
    product.heroImageId != null ? product.heroImageId.toString() : null
  );
  const mainUrl = useMediaUrl(
    product.mainImageId != null ? product.mainImageId.toString() : null
  );
  const validUrl = ((heroUrl == null ? void 0 : heroUrl.startsWith("https://")) ? heroUrl : null) ?? ((mainUrl == null ? void 0 : mainUrl.startsWith("https://")) ? mainUrl : null);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "a",
    {
      href: `/fuso/${catSlug}/${product.slug}`,
      className: "group block border border-gray-100 hover:shadow-md transition-shadow",
      "data-ocid": `fuso_detail.related.item.${idx + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-video overflow-hidden bg-gray-50", children: validUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: validUrl,
            alt: product.name,
            className: "w-full h-full object-cover group-hover:scale-105 transition-transform",
            loading: "lazy"
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full bg-gray-800 flex items-center justify-center text-3xl", children: "🚚" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-xs text-gray-900", children: product.name }),
          product.priceChassisMin && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[#FE5E00] font-bold text-xs mt-0.5", children: formatRupiah(Number(product.priceChassisMin)) })
        ] })
      ]
    }
  );
}
const CATEGORY_LABEL = {
  light_duty: "Light Duty",
  medium_duty: "Medium Duty",
  tractor_head: "Tractor Head"
};
const CATEGORY_SLUG = {
  light_duty: "light-duty",
  medium_duty: "medium-duty",
  tractor_head: "tractor-head"
};
function FusoDetail() {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i;
  const { category = "light-duty", slug } = useParams({ strict: false });
  const [chassisCabinIdx, setChassisCabinIdx] = reactExports.useState(0);
  const [karoseriIdx, setKaroseriIdx] = reactExports.useState(0);
  const [downloading, setDownloading] = reactExports.useState(false);
  const [fleetName, setFleetName] = reactExports.useState("");
  const [fleetPhone, setFleetPhone] = reactExports.useState("");
  const [fleetLoading, setFleetLoading] = reactExports.useState(false);
  const [fleetSuccess, setFleetSuccess] = reactExports.useState(false);
  const karoseriInterval = reactExports.useRef(null);
  const { data: product, isLoading } = useFusoProduct(slug ?? "");
  const { data: allImages = [] } = useFusoImages(product == null ? void 0 : product.id);
  const { data: _specs = [] } = useFusoSpecs(product == null ? void 0 : product.id);
  const { data: allProducts = [] } = useFusoProducts();
  const addLead = useAddLead();
  const chassisImages = allImages.filter(
    (img) => img.imageType === FusoImageType.chassis || img.imageType === FusoImageType.cabin
  );
  const karoseriImages = allImages.filter(
    (img) => img.imageType === FusoImageType.karoseri
  );
  const featureImages = allImages.slice(0, 3);
  const heroUrlRaw = useMediaUrl(
    (product == null ? void 0 : product.heroImageId) != null ? product.heroImageId.toString() : null
  );
  const mainImageUrlRaw = useMediaUrl(
    (product == null ? void 0 : product.mainImageId) != null ? product.mainImageId.toString() : null
  );
  const brochureUrlRaw = useMediaUrl(
    (product == null ? void 0 : product.brochureId) != null ? product.brochureId.toString() : null
  );
  const heroUrl = (heroUrlRaw == null ? void 0 : heroUrlRaw.startsWith("https://")) ? heroUrlRaw : null;
  const mainImageUrl = (mainImageUrlRaw == null ? void 0 : mainImageUrlRaw.startsWith("https://")) ? mainImageUrlRaw : null;
  const brochureUrl = (brochureUrlRaw == null ? void 0 : brochureUrlRaw.startsWith("https://")) ? brochureUrlRaw : null;
  const activeChassisMediaId = (_a = chassisImages[chassisCabinIdx]) == null ? void 0 : _a.mediaId;
  const activeKaroseriMediaId = (_b = karoseriImages[karoseriIdx]) == null ? void 0 : _b.mediaId;
  const related = allProducts.filter(
    (p) => p.isActive && String(p.id) !== String(product == null ? void 0 : product.id) && p.category === (product == null ? void 0 : product.category)
  ).slice(0, 4);
  React.useEffect(() => {
    if (karoseriImages.length > 1) {
      karoseriInterval.current = setInterval(() => {
        setKaroseriIdx((prev) => (prev + 1) % karoseriImages.length);
      }, 3500);
    }
    return () => {
      if (karoseriInterval.current) clearInterval(karoseriInterval.current);
    };
  }, [karoseriImages.length]);
  const waText = `Halo Fuad, saya tertarik dengan ${(product == null ? void 0 : product.name) ?? "Mitsubishi Fuso"}. Mohon informasi lebih lanjut.`;
  const waUrl = `https://wa.me/6285212340778?text=${encodeURIComponent(waText)}`;
  const catKey = ((_c = Object.entries(FusoCategory).find(
    ([, v]) => CATEGORY_SLUG[v] === category
  )) == null ? void 0 : _c[1]) ?? FusoCategory.light_duty;
  const catLabel = CATEGORY_LABEL[catKey] ?? "Light Duty";
  const catSlug = CATEGORY_SLUG[catKey] ?? "light-duty";
  const handleShare = () => {
    if (navigator.share)
      navigator.share({ title: product == null ? void 0 : product.name, url: window.location.href });
    else navigator.clipboard.writeText(window.location.href);
  };
  const handleFleetSubmit = async (e) => {
    e.preventDefault();
    setFleetLoading(true);
    try {
      await addLead.mutateAsync({
        name: fleetName,
        phone: fleetPhone,
        address: "",
        email: "",
        vehicle: (product == null ? void 0 : product.name) ?? "",
        source: LeadSource.cta,
        vehicleContext: JSON.stringify({
          page: "fuso-detail",
          productName: (product == null ? void 0 : product.name) ?? "",
          basePrice: (product == null ? void 0 : product.priceChassisMin) ?? 0,
          url: window.location.href
        })
      });
      setFleetSuccess(true);
      setFleetName("");
      setFleetPhone("");
    } catch (err) {
      console.error("Fleet lead error:", err);
    } finally {
      setFleetLoading(false);
    }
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
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "animate-pulse", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-40 md:h-[30rem] bg-gray-200" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 sm:px-6 py-8 space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-8 bg-gray-100 w-1/2" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4 bg-gray-100 w-3/4" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-64 bg-gray-100" })
      ] })
    ] }) });
  }
  if (!product) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 sm:px-6 py-20 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-6xl mb-4", children: "🚚" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-bold text-gray-700", children: "Produk tidak ditemukan" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "a",
        {
          href: `/fuso/${catSlug}`,
          className: "mt-4 inline-block text-[#FE5E00] font-semibold hover:underline",
          children: [
            "Lihat katalog ",
            catLabel
          ]
        }
      )
    ] }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SEOHead,
      {
        title: `${product.name} | Fuso ${catLabel} | Mitsubishi Srikandi Subang`,
        description: product.description.replace(/<[^>]*>/g, "").slice(0, 160),
        ogImage: heroUrl || mainImageUrl || void 0
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "section",
        {
          className: "w-full h-[160px] md:h-[520px] relative overflow-hidden",
          style: { background: "#1a1c1e" },
          "data-ocid": "fuso_detail.hero",
          children: heroUrl && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: heroUrl,
              alt: product.name,
              className: "absolute inset-0 w-full h-full object-cover"
            }
          )
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-b border-gray-100 bg-white", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 sm:px-6 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "text-sm text-gray-500 flex items-center gap-1 flex-wrap", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "/", className: "hover:text-gray-900", children: "Beranda" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "/" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "/fuso", className: "hover:text-gray-900", children: "Produk Fuso" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "/" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: `/fuso/${catSlug}`, className: "hover:text-gray-900", children: catLabel }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "/" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gray-900 font-medium truncate max-w-[160px] sm:max-w-none", children: product.name })
      ] }) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-white border-b border-gray-100", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl md:text-2xl font-black text-gray-900 font-display leading-tight", children: product.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: handleShare,
            className: "flex-shrink-0 flex items-center gap-1.5 text-sm text-gray-600 hover:text-gray-900 border border-gray-200 px-3 py-1.5 hover:bg-gray-50 transition-colors",
            "data-ocid": "fuso_detail.share_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Share2, { className: "w-4 h-4" }),
              " Bagikan"
            ]
          }
        )
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 sm:px-6 py-6 space-y-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl md:text-3xl font-black text-gray-900 font-display", children: product.name }),
          product.priceChassisMin && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xl font-bold text-[#FE5E00] mt-1", children: [
            "Harga Chassis: ",
            formatRupiah(Number(product.priceChassisMin))
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "text-gray-500 mt-3 text-sm leading-relaxed max-w-2xl prose prose-sm",
              dangerouslySetInnerHTML: { __html: product.description || "" }
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-[55%_45%] gap-6 items-start", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            mainImageUrl && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-video overflow-hidden mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: mainImageUrl,
                alt: product.name,
                className: "w-full h-full object-cover"
              }
            ) }),
            chassisImages.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative overflow-hidden bg-gray-100", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  ChassisMainImage,
                  {
                    mediaId: activeChassisMediaId,
                    title: (_d = chassisImages[chassisCabinIdx]) == null ? void 0 : _d.title
                  }
                ),
                chassisImages.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setChassisCabinIdx((i) => Math.max(0, i - 1)),
                      className: "absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 text-white p-1 hover:bg-black/70 transition-colors",
                      "aria-label": "Previous",
                      "data-ocid": "fuso_detail.chassis_prev",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-5 h-5" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setChassisCabinIdx(
                        (i) => Math.min(chassisImages.length - 1, i + 1)
                      ),
                      className: "absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 text-white p-1 hover:bg-black/70 transition-colors",
                      "aria-label": "Next",
                      "data-ocid": "fuso_detail.chassis_next",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-5 h-5" })
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-gray-900 p-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white font-semibold text-sm", children: (_e = chassisImages[chassisCabinIdx]) == null ? void 0 : _e.title }),
                  ((_f = chassisImages[chassisCabinIdx]) == null ? void 0 : _f.description) && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-300 text-xs mt-0.5", children: chassisImages[chassisCabinIdx].description })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1 mt-2 overflow-x-auto", children: chassisImages.map((img, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                ChassisThumbItem,
                {
                  img,
                  idx: i,
                  selectedIdx: chassisCabinIdx,
                  onSelect: setChassisCabinIdx
                },
                String(img.id)
              )) })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sticky top-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SalesCard, { variant: "vertical" }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex flex-col sm:flex-row gap-3",
            "data-ocid": "fuso_detail.cta",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "a",
                {
                  href: waUrl,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  className: "flex-1 flex items-center justify-center gap-2 bg-[#25D366] text-white py-3 font-bold hover:bg-[#1ebe57] transition-colors",
                  "data-ocid": "fuso_detail.whatsapp_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-4 h-4" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: "Konsultasi WhatsApp" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sm:hidden", children: "Konsultasi" })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "a",
                {
                  href: "/simulasi-kredit",
                  className: "flex-1 flex items-center justify-center gap-2 bg-[#FEA500] text-white py-3 font-bold hover:bg-[#e69500] transition-colors",
                  "data-ocid": "fuso_detail.simulasi_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Calculator, { className: "w-4 h-4" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: "Simulasi Kredit" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sm:hidden", children: "Simulasi" })
                  ]
                }
              ),
              brochureUrl && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: handleDownload,
                  disabled: downloading,
                  className: "flex-1 flex items-center justify-center gap-2 bg-gray-800 text-white py-3 font-bold hover:bg-gray-900 transition-colors disabled:opacity-60",
                  "data-ocid": "fuso_detail.download_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-4 h-4" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: downloading ? "Mengunduh..." : "Download Brosur" })
                  ]
                }
              )
            ]
          }
        ),
        karoseriImages.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "fuso_detail.karoseri", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold text-gray-900 font-display mb-4", children: "Pilihan Karoseri" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative overflow-hidden bg-gray-100", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              KaroseriMainImage,
              {
                mediaId: activeKaroseriMediaId,
                title: (_g = karoseriImages[karoseriIdx]) == null ? void 0 : _g.title
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-gray-900 p-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white font-semibold text-sm", children: (_h = karoseriImages[karoseriIdx]) == null ? void 0 : _h.title }),
              ((_i = karoseriImages[karoseriIdx]) == null ? void 0 : _i.description) && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-300 text-xs mt-0.5", children: karoseriImages[karoseriIdx].description })
            ] }),
            karoseriImages.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-14 right-3 flex gap-1", children: karoseriImages.map((img, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              KaroseriDotItem,
              {
                img,
                idx: i,
                selectedIdx: karoseriIdx,
                onSelect: setKaroseriIdx
              },
              img.id ? img.id.toString() : `dot-${i + 1}`
            )) })
          ] })
        ] }),
        featureImages.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "fuso_detail.features", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold text-gray-900 font-display mb-4", children: "Spesifikasi Unggulan" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-4", children: featureImages.slice(0, 3).map((img) => /* @__PURE__ */ jsxRuntimeExports.jsx(FeatureImageItem, { img }, String(img.id))) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "fuso_detail.specs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h2",
            {
              className: "text-xl font-bold font-display mb-4",
              style: { color: "#1a1a1a" },
              children: "Tabel Spesifikasi"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(FusoSpecCard, { vehicleId: product.id })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "section",
        {
          className: "bg-gray-900 py-12 px-4 mt-8",
          "data-ocid": "fuso_detail.fleet_cta",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-xl mx-auto text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl font-bold text-white mb-2", children: "Minta Penawaran Fleet" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-300 mb-6 text-sm", children: "Isi form berikut untuk mendapatkan penawaran terbaik" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleFleetSubmit, className: "space-y-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  value: fleetName,
                  onChange: (e) => setFleetName(e.target.value),
                  placeholder: "Nama Lengkap",
                  required: true,
                  className: "w-full px-4 py-3 bg-white text-gray-900 text-sm outline-none",
                  "data-ocid": "fuso_detail.fleet_name_input"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  value: fleetPhone,
                  onChange: (e) => setFleetPhone(e.target.value),
                  placeholder: "No. Telephone",
                  required: true,
                  className: "w-full px-4 py-3 bg-white text-gray-900 text-sm outline-none",
                  "data-ocid": "fuso_detail.fleet_phone_input"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "submit",
                  disabled: fleetLoading,
                  className: "w-full bg-[#FE5E00] hover:bg-orange-600 text-white font-bold py-3 text-sm transition-colors disabled:opacity-50",
                  "data-ocid": "fuso_detail.fleet_submit_button",
                  children: fleetLoading ? "Mengirim..." : "Minta Penawaran"
                }
              )
            ] }),
            fleetSuccess && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-green-400 mt-3 text-sm",
                "data-ocid": "fuso_detail.fleet_success_state",
                children: "Terima kasih! Tim kami akan menghubungi Anda segera."
              }
            )
          ] })
        }
      ),
      related.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-10", "data-ocid": "fuso_detail.related", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 sm:px-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-xl font-bold text-gray-900 font-display mb-6", children: [
          "Produk ",
          catLabel,
          " Lainnya"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-4", children: related.map((p, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          RelatedFusoCard,
          {
            product: p,
            catSlug,
            idx
          },
          String(p.id)
        )) })
      ] }) })
    ] })
  ] });
}
export {
  FusoDetail as default
};
