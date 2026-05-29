import { r as reactExports, j as jsxRuntimeExports } from "./index-CCHKn2xg.js";
import { u as useActor, e as FileType, E as ExternalBlob, c as createActor } from "./backend-CjLMck42.js";
import { B as Button } from "./button-B1km2g8v.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle } from "./index-l1pEk2Sc.js";
import { I as Input } from "./input-Bb2-9rsO.js";
import { S as Skeleton } from "./skeleton-DJWuaT-d.js";
import { T as Tabs, a as TabsList, b as TabsTrigger, c as TabsContent, V as Video, F as File } from "./tabs-D-BFWUu7.js";
import { Z as useMediaAssets, a2 as useAddMediaAsset, a3 as useDeleteMediaAsset } from "./useBackend-iwgN5fY8.js";
import { c as cn } from "./utils-2v2HxlWs.js";
import { u as ue } from "./index-p-DJzLLc.js";
import { c as createLucideIcon } from "./createLucideIcon-DNEW2LbA.js";
import { I as Image } from "./image-Kz2tds3X.js";
import { C as Copy } from "./copy-C5JFC6ck.js";
import { T as Trash2 } from "./trash-2-b0KBPQuY.js";
import "./index-BZtuJiVm.js";
import "./x-DbQKukdp.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M12 3v12", key: "1x0j5s" }],
  ["path", { d: "m17 8-5-5-5 5", key: "7q97r8" }],
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }]
];
const Upload = createLucideIcon("upload", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["line", { x1: "21", x2: "16.65", y1: "21", y2: "16.65", key: "13gj7c" }],
  ["line", { x1: "11", x2: "11", y1: "8", y2: "14", key: "1vmskp" }],
  ["line", { x1: "8", x2: "14", y1: "11", y2: "11", key: "durymu" }]
];
const ZoomIn = createLucideIcon("zoom-in", __iconNode);
const PAGE_SIZE = 24;
const MAX_SIZES = {
  image: 5 * 1024 * 1024,
  video: 50 * 1024 * 1024,
  pdf: 10 * 1024 * 1024
};
function getFileTypeEnum(file) {
  if (file.type.startsWith("image/")) return FileType.image;
  if (file.type.startsWith("video/")) return FileType.video;
  if (file.type === "application/pdf") return FileType.pdf;
  return null;
}
function formatBytes(bytes) {
  const n = typeof bytes === "bigint" ? Number(bytes) : bytes;
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / 1024 / 1024).toFixed(1)} MB`;
}
function MediaAdmin() {
  var _a;
  const { data: allAssets = [], isLoading } = useMediaAssets();
  const addAsset = useAddMediaAsset();
  const deleteAsset = useDeleteMediaAsset();
  const { actor } = useActor(createActor);
  const [tab, setTab] = reactExports.useState("all");
  const [page, setPage] = reactExports.useState(1);
  const [searchQuery, setSearchQuery] = reactExports.useState("");
  const [uploading, setUploading] = reactExports.useState(false);
  const [uploadProgress, setUploadProgress] = reactExports.useState(0);
  const [dragging, setDragging] = reactExports.useState(false);
  const [preview, setPreview] = reactExports.useState(null);
  const [deleteConfirm, setDeleteConfirm] = reactExports.useState(null);
  const fileInputRef = reactExports.useRef(null);
  const sortedAssets = [...allAssets].sort(
    (a, b) => Number(b.createdAt) - Number(a.createdAt)
  );
  const images = sortedAssets.filter(
    (a) => a.fileType.toString() === FileType.image
  );
  const videos = sortedAssets.filter(
    (a) => a.fileType.toString() === FileType.video
  );
  const pdfs = sortedAssets.filter(
    (a) => a.fileType.toString() === FileType.pdf
  );
  const baseTabAssets = tab === "image" ? images : tab === "video" ? videos : tab === "pdf" ? pdfs : sortedAssets;
  const tabAssets = searchQuery ? baseTabAssets.filter(
    (a) => a.fileName.toLowerCase().includes(searchQuery.toLowerCase())
  ) : baseTabAssets;
  const totalPages = Math.max(1, Math.ceil(tabAssets.length / PAGE_SIZE));
  const paged = tabAssets.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  async function handleUpload(file) {
    const fileTypeEnum = getFileTypeEnum(file);
    if (!fileTypeEnum) {
      ue.error("Format file tidak didukung");
      return;
    }
    const category = file.type.startsWith("image/") ? "image" : file.type.startsWith("video/") ? "video" : "pdf";
    if (file.size > MAX_SIZES[category]) {
      ue.error(
        `File terlalu besar. Maks ${formatBytes(MAX_SIZES[category])} untuk ${category}`
      );
      return;
    }
    if (!actor) {
      ue.error("Koneksi backend belum siap");
      return;
    }
    setUploading(true);
    setUploadProgress(0);
    try {
      const bytes = new Uint8Array(await file.arrayBuffer());
      const blob = ExternalBlob.fromBytes(bytes);
      blob.withUploadProgress((pct) => setUploadProgress(Math.round(pct)));
      const hashBytes = await actor._uploadFile(blob);
      const storedBlob = await actor._downloadFile(hashBytes);
      const fileUrl = storedBlob.getDirectURL();
      await addAsset.mutateAsync({
        fileName: file.name,
        fileUrl,
        fileType: fileTypeEnum,
        fileSize: BigInt(file.size)
      });
      ue.success(`${file.name} berhasil diunggah`);
    } catch {
      ue.error("Upload gagal. Coba lagi.");
    } finally {
      setUploading(false);
      setUploadProgress(0);
    }
  }
  const onFileChange = reactExports.useCallback(
    async (e) => {
      var _a2;
      const file = (_a2 = e.target.files) == null ? void 0 : _a2[0];
      if (file) await handleUpload(file);
      if (fileInputRef.current) fileInputRef.current.value = "";
    },
    [actor]
  );
  const onDrop = reactExports.useCallback(
    async (e) => {
      var _a2;
      e.preventDefault();
      setDragging(false);
      const file = (_a2 = e.dataTransfer.files) == null ? void 0 : _a2[0];
      if (file) await handleUpload(file);
    },
    [actor]
  );
  async function handleDelete() {
    if (!deleteConfirm) return;
    await deleteAsset.mutateAsync(deleteConfirm.id);
    ue.success("File berhasil dihapus");
    setDeleteConfirm(null);
    if ((preview == null ? void 0 : preview.id) === deleteConfirm.id) setPreview(null);
  }
  async function copyUrl(url) {
    await navigator.clipboard.writeText(url);
    ue.success("URL disalin ke clipboard");
  }
  const isListTab = tab === "video" || tab === "pdf";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 sm:px-6 py-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold font-display", children: "Media Manager" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "Kelola gambar, video, dan dokumen PDF" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          type: "button",
          onClick: () => {
            var _a2;
            return (_a2 = fileInputRef.current) == null ? void 0 : _a2.click();
          },
          disabled: uploading,
          className: "bg-[#CC0000] hover:bg-[#aa0000] text-white",
          "data-ocid": "media.upload_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-4 h-4 mr-2" }),
            uploading ? `Uploading ${uploadProgress}%` : "Upload File"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6", children: [
      { label: "Total", value: allAssets.length },
      { label: "Gambar", value: images.length },
      { label: "Video", value: videos.length },
      { label: "PDF", value: pdfs.length }
    ].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bg-card border border-border p-4 shadow-sm",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: s.label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold mt-1", children: s.value })
        ]
      },
      s.label
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        className: cn(
          "w-full border-2 border-dashed p-8 text-center mb-6 transition-colors cursor-pointer",
          dragging ? "border-[#CC0000] bg-[#CC0000]/5" : "border-border hover:border-[#CC0000]/50 bg-muted/20"
        ),
        onKeyDown: (e) => {
          var _a2;
          if (e.key === "Enter" || e.key === " ") (_a2 = fileInputRef.current) == null ? void 0 : _a2.click();
        },
        onDragOver: (e) => {
          e.preventDefault();
          setDragging(true);
        },
        onDragLeave: () => setDragging(false),
        onDrop,
        onClick: () => {
          var _a2;
          return (_a2 = fileInputRef.current) == null ? void 0 : _a2.click();
        },
        "data-ocid": "media.dropzone",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-8 h-8 mx-auto text-muted-foreground mb-3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium", children: "Seret & lepas file di sini, atau klik untuk pilih" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "JPG, PNG, WebP, SVG (maks 5MB) · MP4, WebM, MOV (maks 50MB) · PDF (maks 10MB)" }),
          uploading && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full bg-muted h-2 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "bg-[#CC0000] h-2 transition-all",
                style: { width: `${uploadProgress}%` }
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs mt-1 text-muted-foreground", children: [
              "Mengunggah... ",
              uploadProgress,
              "%"
            ] })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        ref: fileInputRef,
        type: "file",
        className: "hidden",
        accept: "image/*,video/*,application/pdf",
        onChange: onFileChange,
        "data-ocid": "media.file_input"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Input,
      {
        value: searchQuery,
        onChange: (e) => {
          setSearchQuery(e.target.value);
          setPage(1);
        },
        placeholder: "Cari berdasarkan nama file...",
        className: "w-full",
        "data-ocid": "media.search_input"
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Tabs,
      {
        value: tab,
        onValueChange: (v) => {
          setTab(v);
          setPage(1);
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsList, { className: "mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsTrigger, { value: "all", "data-ocid": "media.tab.all", children: [
              "Semua (",
              allAssets.length,
              ")"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsTrigger, { value: "image", "data-ocid": "media.tab.image", children: [
              "Gambar (",
              images.length,
              ")"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsTrigger, { value: "video", "data-ocid": "media.tab.video", children: [
              "Video (",
              videos.length,
              ")"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsTrigger, { value: "pdf", "data-ocid": "media.tab.pdf", children: [
              "PDF (",
              pdfs.length,
              ")"
            ] })
          ] }),
          ["all", "image", "video", "pdf"].map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsContent, { value: t, children: [
            isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 sm:grid-cols-5 gap-2", children: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15].map(
              (n) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "aspect-square w-full" }, n)
            ) }) : paged.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "py-16 text-center text-muted-foreground",
                "data-ocid": "media.empty_state",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { className: "w-10 h-10 mx-auto opacity-30 mb-3" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Belum ada file." })
                ]
              }
            ) : isListTab ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: paged.map((asset, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex items-center gap-3 p-3 bg-card border border-border hover:bg-muted/30 transition-colors",
                "data-ocid": `media.item.${idx + 1}`,
                children: [
                  asset.fileType.toString() === FileType.video ? /* @__PURE__ */ jsxRuntimeExports.jsx(Video, { className: "w-8 h-8 text-muted-foreground flex-shrink-0" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(File, { className: "w-8 h-8 text-muted-foreground flex-shrink-0" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium truncate", children: asset.fileName }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: formatBytes(asset.fileSize) })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      type: "button",
                      variant: "ghost",
                      size: "icon",
                      onClick: () => copyUrl(asset.fileUrl),
                      "data-ocid": `media.copy_button.${idx + 1}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "w-4 h-4" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      type: "button",
                      variant: "ghost",
                      size: "icon",
                      className: "text-destructive hover:text-destructive",
                      onClick: () => setDeleteConfirm(asset),
                      "data-ocid": `media.delete_button.${idx + 1}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" })
                    }
                  )
                ]
              },
              asset.id.toString()
            )) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 sm:grid-cols-5 gap-2", children: paged.map((asset, idx) => {
              var _a2;
              return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "group relative aspect-square overflow-hidden bg-muted cursor-pointer",
                    onClick: () => asset.fileType.toString() === FileType.image ? setPreview(asset) : copyUrl(asset.fileUrl),
                    "data-ocid": `media.item.${idx + 1}`,
                    children: [
                      asset.fileType.toString() === FileType.image ? ((_a2 = asset.fileUrl) == null ? void 0 : _a2.startsWith("https://")) ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "img",
                        {
                          src: asset.fileUrl,
                          alt: asset.fileName,
                          className: "w-full h-full object-cover",
                          loading: "lazy"
                        }
                      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full flex items-center justify-center bg-gray-100", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { className: "w-8 h-8 text-muted-foreground opacity-40" }) }) : asset.fileType.toString() === FileType.video ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Video, { className: "w-8 h-8 text-muted-foreground" }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(File, { className: "w-8 h-8 text-muted-foreground" }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ZoomIn, { className: "w-6 h-6 text-white" }) })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs truncate w-full text-center mt-1 text-muted-foreground", children: asset.fileName })
              ] }, asset.id.toString());
            }) }),
            totalPages > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-center gap-2 mt-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  variant: "outline",
                  size: "sm",
                  disabled: page <= 1,
                  onClick: () => setPage((p) => p - 1),
                  "data-ocid": "media.pagination_prev",
                  children: "Sebelumnya"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center text-sm px-2", children: [
                page,
                " / ",
                totalPages
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  variant: "outline",
                  size: "sm",
                  disabled: page >= totalPages,
                  onClick: () => setPage((p) => p + 1),
                  "data-ocid": "media.pagination_next",
                  children: "Selanjutnya"
                }
              )
            ] })
          ] }, t))
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: !!preview, onOpenChange: () => setPreview(null), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      DialogContent,
      {
        className: "max-w-3xl w-full",
        "data-ocid": "media.preview.dialog",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "truncate", children: preview == null ? void 0 : preview.fileName }) }),
          preview && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
            ((_a = preview.fileUrl) == null ? void 0 : _a.startsWith("https://")) ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: preview.fileUrl,
                alt: preview.fileName,
                className: "w-full max-h-96 object-contain bg-muted"
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "w-full max-h-96 bg-muted flex items-center justify-center",
                style: { minHeight: "200px" },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { className: "w-12 h-12 text-muted-foreground opacity-30" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium", children: preview.fileName }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: formatBytes(preview.fileSize) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    type: "button",
                    variant: "outline",
                    size: "sm",
                    onClick: () => copyUrl(preview.fileUrl),
                    "data-ocid": "media.preview.copy_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "w-4 h-4 mr-2" }),
                      " Salin URL"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    type: "button",
                    variant: "destructive",
                    size: "sm",
                    onClick: () => {
                      setDeleteConfirm(preview);
                      setPreview(null);
                    },
                    "data-ocid": "media.preview.delete_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4 mr-2" }),
                      " Hapus"
                    ]
                  }
                )
              ] })
            ] })
          ] })
        ]
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Dialog,
      {
        open: !!deleteConfirm,
        onOpenChange: () => setDeleteConfirm(null),
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-sm", "data-ocid": "media.delete.dialog", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: "Hapus File?" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
            "File ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: deleteConfirm == null ? void 0 : deleteConfirm.fileName }),
            " akan dihapus permanen."
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-2 pt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "outline",
                onClick: () => setDeleteConfirm(null),
                "data-ocid": "media.delete.cancel_button",
                children: "Batal"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "destructive",
                onClick: handleDelete,
                disabled: deleteAsset.isPending,
                "data-ocid": "media.delete.confirm_button",
                children: deleteAsset.isPending ? "Menghapus..." : "Hapus"
              }
            )
          ] })
        ] })
      }
    )
  ] });
}
export {
  MediaAdmin as default
};
