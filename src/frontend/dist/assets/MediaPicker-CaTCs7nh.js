import { r as reactExports, j as jsxRuntimeExports } from "./index-CCHKn2xg.js";
import { B as Button } from "./button-B1km2g8v.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle } from "./index-l1pEk2Sc.js";
import { I as Input } from "./input-Bb2-9rsO.js";
import { S as Skeleton } from "./skeleton-DJWuaT-d.js";
import { F as File, T as Tabs, a as TabsList, b as TabsTrigger, c as TabsContent, V as Video } from "./tabs-D-BFWUu7.js";
import { Z as useMediaAssets } from "./useBackend-iwgN5fY8.js";
import { c as cn } from "./utils-2v2HxlWs.js";
import { X } from "./x-DbQKukdp.js";
import { I as Image } from "./image-Kz2tds3X.js";
import { c as createLucideIcon } from "./createLucideIcon-DNEW2LbA.js";
import { C as Check } from "./check-Dn-kuPRO.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71", key: "1cjeqo" }],
  ["path", { d: "M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71", key: "19qd67" }]
];
const Link = createLucideIcon("link", __iconNode);
function MediaPicker({
  value,
  onChange,
  accept = "all",
  label = "Pilih Media",
  placeholder = "https://..."
}) {
  const [open, setOpen] = reactExports.useState(false);
  const [urlInput, setUrlInput] = reactExports.useState("");
  const [searchQuery, setSearchQuery] = reactExports.useState("");
  const { data: assets = [], isLoading } = useMediaAssets();
  const filtered = assets.filter((a) => {
    const matchesType = accept === "all" || accept === "image" && a.fileType.toString().includes("image") || accept === "video" && a.fileType.toString().includes("video") || accept === "pdf" && a.fileType.toString().includes("pdf");
    const matchesSearch = !searchQuery || a.fileName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesSearch;
  });
  const selectedAsset = value !== void 0 ? assets.find((a) => BigInt(a.id) === value) : void 0;
  function handleSelect(assetId) {
    onChange(assetId);
    setOpen(false);
  }
  function handleUrlSubmit() {
    if (urlInput.trim()) {
      onChange(void 0);
      setOpen(false);
    }
  }
  function handleClear(e) {
    e.stopPropagation();
    onChange(void 0);
  }
  const isImage = (fileType) => fileType.toString().toLowerCase().includes("image");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
    selectedAsset ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative inline-block group", children: [
      isImage(selectedAsset.fileType.toString()) ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "img",
        {
          src: selectedAsset.fileUrl,
          alt: selectedAsset.fileName,
          className: "h-24 w-40 object-cover border border-border"
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 p-3 border border-border bg-muted text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(File, { className: "w-4 h-4" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate max-w-[140px]", children: selectedAsset.fileName })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: handleClear,
          className: "absolute -top-2 -right-2 bg-destructive text-white rounded-full w-5 h-5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3 h-3" })
        }
      )
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-muted-foreground", children: "Belum ada media dipilih" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Button,
      {
        type: "button",
        variant: "outline",
        size: "sm",
        onClick: () => setOpen(true),
        "data-ocid": "media_picker.open_modal_button",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { className: "w-4 h-4 mr-2" }),
          label
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: setOpen, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      DialogContent,
      {
        className: "max-w-4xl w-full",
        "data-ocid": "media_picker.dialog",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: "Pilih Media" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Tabs, { defaultValue: "library", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsList, { className: "mb-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(TabsTrigger, { value: "library", children: "Library" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsTrigger, { value: "url", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { className: "w-3 h-3 mr-1" }),
                "URL"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsContent, { value: "library", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  value: searchQuery,
                  onChange: (e) => setSearchQuery(e.target.value),
                  placeholder: "Cari berdasarkan nama file...",
                  className: "w-full",
                  "data-ocid": "media_picker.search_input"
                }
              ) }),
              isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 gap-2", children: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                Skeleton,
                {
                  className: "aspect-square w-full"
                },
                `skeleton-${n}`
              )) }) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex flex-col items-center justify-center py-16 text-muted-foreground",
                  "data-ocid": "media_picker.empty_state",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { className: "w-10 h-10 mb-3 opacity-40" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm", children: "Belum ada media. Upload terlebih dahulu di Media Manager." })
                  ]
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 gap-2 max-h-96 overflow-y-auto pr-1", children: filtered.map((asset) => {
                const assetBig = BigInt(asset.id);
                const isSelected = value !== void 0 && value === assetBig;
                return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => handleSelect(assetBig),
                    className: cn(
                      "relative aspect-square border-2 overflow-hidden transition-all hover:border-[#CC0000]",
                      isSelected ? "border-[#CC0000]" : "border-transparent"
                    ),
                    "data-ocid": `media_picker.item.${asset.id}`,
                    children: [
                      isImage(asset.fileType.toString()) ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "img",
                        {
                          src: asset.fileUrl,
                          alt: asset.fileName,
                          className: "w-full h-full object-cover"
                        }
                      ) : asset.fileType.toString().includes("video") ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Video, { className: "w-6 h-6 text-muted-foreground" }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(File, { className: "w-6 h-6 text-muted-foreground" }) }),
                      isSelected && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-[#CC0000]/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-6 h-6 text-[#CC0000]" }) })
                    ]
                  },
                  asset.id
                );
              }) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "url", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Masukkan URL langsung untuk media eksternal." }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    value: urlInput,
                    onChange: (e) => setUrlInput(e.target.value),
                    placeholder,
                    "data-ocid": "media_picker.input"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "button",
                    onClick: handleUrlSubmit,
                    "data-ocid": "media_picker.submit_button",
                    children: "Gunakan"
                  }
                )
              ] })
            ] }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end mt-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              variant: "ghost",
              onClick: () => setOpen(false),
              "data-ocid": "media_picker.cancel_button",
              children: "Batal"
            }
          ) })
        ]
      }
    ) })
  ] });
}
export {
  MediaPicker as M
};
