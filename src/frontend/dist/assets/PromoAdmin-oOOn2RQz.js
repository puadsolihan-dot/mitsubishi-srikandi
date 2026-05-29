import { e as useQueryClient, r as reactExports, j as jsxRuntimeExports } from "./index-CCHKn2xg.js";
import { u as useActor, a as useQuery, d as useMutation, c as createActor } from "./backend-CjLMck42.js";
import { M as MediaPicker } from "./MediaPicker-CaTCs7nh.js";
import { R as RichTextEditor } from "./RichTextEditor-CHUX1Xp5.js";
import { A as AlertDialog, a as AlertDialogContent, b as AlertDialogHeader, c as AlertDialogTitle, d as AlertDialogDescription, e as AlertDialogFooter, f as AlertDialogCancel, g as AlertDialogAction } from "./alert-dialog-CcR7Yuas.js";
import { B as Badge } from "./badge-CpkDaJZz.js";
import { B as Button } from "./button-B1km2g8v.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle } from "./index-l1pEk2Sc.js";
import { I as Input } from "./input-Bb2-9rsO.js";
import { L as Label } from "./label-DDwnP0Qo.js";
import { S as Switch } from "./switch-JaxpeNy8.js";
import { i as useHeroSettings, Z as useMediaAssets, S as useUpdateHeroSettings } from "./useBackend-iwgN5fY8.js";
import { u as ue } from "./index-p-DJzLLc.js";
import { P as Plus } from "./plus-25Jw_v0P.js";
import { T as Tag } from "./tag-C_E-oeDz.js";
import { C as ChevronUp } from "./chevron-up-Cp7J4rVk.js";
import { C as ChevronDown } from "./chevron-down-C9uTp7BJ.js";
import { P as Pencil } from "./pencil-CmGDymy5.js";
import { T as Trash2 } from "./trash-2-b0KBPQuY.js";
import "./skeleton-DJWuaT-d.js";
import "./utils-2v2HxlWs.js";
import "./tabs-D-BFWUu7.js";
import "./createLucideIcon-DNEW2LbA.js";
import "./index-BZtuJiVm.js";
import "./x-DbQKukdp.js";
import "./image-Kz2tds3X.js";
import "./check-Dn-kuPRO.js";
import "./index-tug3g4qO.js";
function slugify(text) {
  return text.toLowerCase().replace(/[^a-z0-9\s-]/g, "").trim().replace(/\s+/g, "-").replace(/-+/g, "-");
}
function formatDate(ts) {
  if (ts === null || ts === void 0 || ts === "" || ts === 0n) return "-";
  try {
    const num = typeof ts === "bigint" ? Number(ts) : typeof ts === "string" ? Number(ts) : ts;
    if (Number.isNaN(num) || num === 0) return "-";
    const ms = num > 1e15 ? num / 1e6 : num > 1e12 ? num : num * 1e3;
    const d = new Date(ms);
    if (Number.isNaN(d.getTime())) return "-";
    return d.toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
  } catch {
    return "-";
  }
}
function msToInputDate(ms) {
  if (!ms || ms === 0n) return "";
  const num = typeof ms === "bigint" ? Number(ms) : ms;
  if (Number.isNaN(num) || num === 0) return "";
  const d = new Date(num < 1e12 ? num * 1e3 : num);
  if (Number.isNaN(d.getTime())) return "";
  return d.toISOString().slice(0, 10);
}
function inputDateToMs(d) {
  return BigInt(new Date(d).getTime());
}
const emptyForm = () => ({
  title: "",
  slug: "",
  bannerId: void 0,
  description: "",
  startDate: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10),
  endDate: "",
  metaTitle: "",
  metaDescription: "",
  metaKeywords: "",
  canonicalUrl: "",
  isActive: true
});
function PromoAdmin() {
  const { actor, isFetching } = useActor(createActor);
  const qc = useQueryClient();
  const { data: promos = [], isLoading } = useQuery({
    queryKey: ["promos"],
    queryFn: async () => actor ? actor.listPromos() : [],
    enabled: !!actor && !isFetching
  });
  const [heroId, setHeroId] = reactExports.useState(void 0);
  const { data: heroSettings } = useHeroSettings();
  const { data: mediaAssets } = useMediaAssets();
  const updateSettings = useUpdateHeroSettings();
  const [dialogOpen, setDialogOpen] = reactExports.useState(false);
  const [editId, setEditId] = reactExports.useState(null);
  const [form, setForm] = reactExports.useState(emptyForm());
  const [deleteId, setDeleteId] = reactExports.useState(null);
  const addMut = useMutation({
    mutationFn: async ({
      f,
      isActive
    }) => {
      if (!actor) throw new Error("No actor");
      return actor.addPromo(
        f.title,
        f.slug,
        f.bannerId != null ? f.bannerId.toString() : null,
        f.description,
        inputDateToMs(f.startDate),
        f.endDate ? inputDateToMs(f.endDate) : BigInt(0),
        isActive,
        BigInt(promos.length)
      );
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["promos"] });
      ue.success("Promo berhasil disimpan");
      setDialogOpen(false);
    },
    onError: () => ue.error("Gagal menyimpan promo")
  });
  const updateMut = useMutation({
    mutationFn: async ({
      id,
      f,
      isActive
    }) => {
      if (!actor) throw new Error("No actor");
      return actor.updatePromo(
        id,
        f.title,
        f.slug,
        f.bannerId != null ? f.bannerId.toString() : null,
        f.description,
        inputDateToMs(f.startDate),
        f.endDate ? inputDateToMs(f.endDate) : BigInt(0),
        isActive,
        BigInt(0)
      );
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["promos"] });
      ue.success("Promo diperbarui");
      setDialogOpen(false);
    },
    onError: () => ue.error("Gagal memperbarui promo")
  });
  const deleteMut = useMutation({
    mutationFn: async (id) => {
      if (!actor) throw new Error("No actor");
      return actor.deletePromo(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["promos"] });
      ue.success("Promo dihapus");
      setDeleteId(null);
    },
    onError: () => ue.error("Gagal menghapus promo")
  });
  const reorderMut = useMutation({
    mutationFn: async (ids) => {
      if (!actor) throw new Error("No actor");
      return actor.reorderPromos(ids);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["promos"] })
  });
  const openAdd = reactExports.useCallback(() => {
    setEditId(null);
    setForm(emptyForm());
    setDialogOpen(true);
  }, []);
  const openEdit = reactExports.useCallback((p) => {
    setEditId(p.id);
    setForm({
      title: p.title,
      slug: p.slug,
      bannerId: p.bannerId ? BigInt(p.bannerId) : void 0,
      description: p.description,
      startDate: msToInputDate(p.startDate),
      endDate: p.endDate ? msToInputDate(p.endDate) : "",
      metaTitle: "",
      metaDescription: "",
      metaKeywords: "",
      canonicalUrl: "",
      isActive: p.isActive
    });
    setDialogOpen(true);
  }, []);
  const handleTitleChange = (v) => setForm((f) => ({ ...f, title: v, slug: slugify(v) }));
  const sorted = [...promos].sort(
    (a, b) => Number(a.displayOrder) - Number(b.displayOrder)
  );
  const total = promos.length;
  const aktif = promos.filter(
    (p) => p.isActive && p.endDate > BigInt(Date.now())
  ).length;
  const draft = promos.filter((p) => !p.isActive).length;
  const berakhir = promos.filter(
    (p) => p.isActive && p.endDate > 0n && p.endDate < BigInt(Date.now())
  ).length;
  const movePromo = (idx, dir) => {
    const newList = [...sorted];
    const swap = idx + dir;
    if (swap < 0 || swap >= newList.length) return;
    [newList[idx], newList[swap]] = [newList[swap], newList[idx]];
    reorderMut.mutate(newList.map((p) => p.id));
  };
  const submit = (isActive) => {
    if (!form.title || !form.slug) {
      ue.error("Judul dan slug wajib diisi");
      return;
    }
    if (editId != null) updateMut.mutate({ id: editId, f: form, isActive });
    else addMut.mutate({ f: form, isActive });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 sm:px-6 py-8 space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold font-display", children: "Manajemen Promo" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "Kelola promo dan penawaran spesial" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          onClick: openAdd,
          className: "flex items-center gap-2",
          "data-ocid": "promo.add_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
            " Tambah Promo"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-4", children: [
      { label: "Total", val: total },
      { label: "Aktif", val: aktif },
      { label: "Draft", val: draft },
      { label: "Berakhir", val: berakhir }
    ].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border p-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: s.label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold mt-1", children: s.val })
    ] }, s.label)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border p-4 space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold", children: "Hero Section Halaman Katalog Promo" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        MediaPicker,
        {
          value: heroId,
          onChange: (v) => {
            setHeroId(v);
          },
          accept: "image",
          label: "Pilih Gambar Hero"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "button",
          size: "sm",
          disabled: !heroId || !heroSettings || updateSettings.isPending,
          onClick: async () => {
            if (!heroSettings || !heroId) return;
            try {
              const asset = mediaAssets == null ? void 0 : mediaAssets.find((a) => a.id === heroId);
              const heroUrl = (asset == null ? void 0 : asset.fileUrl) ?? "";
              await updateSettings.mutateAsync({
                ...heroSettings,
                promoHeroImageUrl: heroUrl
              });
              ue.success("Hero promo tersimpan");
            } catch (e) {
              ue.error(
                `Gagal menyimpan hero: ${e instanceof Error ? e.message : "Error"}`
              );
            }
          },
          "data-ocid": "promo.save_hero_button",
          children: "Simpan Hero"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border overflow-hidden", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-8 text-center text-muted-foreground", children: "Memuat data..." }) : sorted.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-12 text-center", "data-ocid": "promo.empty_state", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { className: "w-12 h-12 mx-auto text-muted-foreground mb-3" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Belum ada promo. Tambah promo pertama." })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-muted/50 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium", children: "Urutan" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium", children: "Banner" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium", children: "Judul" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium", children: "Status" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium", children: "Mulai" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium", children: "Berakhir" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-3 font-medium", children: "Aksi" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: sorted.map((p, idx) => {
        var _a, _b;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "tr",
          {
            className: "border-b border-border hover:bg-muted/30 transition-colors",
            "data-ocid": `promo.item.${idx + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => movePromo(idx, -1),
                    disabled: idx === 0,
                    className: "p-0.5 hover:text-primary disabled:opacity-30",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "w-4 h-4" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => movePromo(idx, 1),
                    disabled: idx === sorted.length - 1,
                    className: "p-0.5 hover:text-primary disabled:opacity-30",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-4 h-4" })
                  }
                )
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: ((_b = (_a = p.bannerId) == null ? void 0 : _a.startsWith) == null ? void 0 : _b.call(_a, "https://")) ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: p.bannerId,
                  alt: p.title,
                  className: "w-16 h-10 object-cover"
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-10 bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { className: "w-4 h-4 text-muted-foreground" }) }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-medium max-w-[180px] truncate", children: p.title }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: p.isActive ? "default" : "secondary", children: p.isActive ? "Aktif" : "Draft" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground", children: formatDate(p.startDate) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground", children: p.endDate ? formatDate(p.endDate) : "-" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-end gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    size: "sm",
                    variant: "outline",
                    onClick: () => openEdit(p),
                    "data-ocid": `promo.edit_button.${idx + 1}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "w-3.5 h-3.5" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    size: "sm",
                    variant: "outline",
                    className: "text-destructive border-destructive/30 hover:bg-destructive/10",
                    onClick: () => setDeleteId(p.id),
                    "data-ocid": `promo.delete_button.${idx + 1}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5" })
                  }
                )
              ] }) })
            ]
          },
          String(p.id)
        );
      }) })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: dialogOpen, onOpenChange: setDialogOpen, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      DialogContent,
      {
        className: "w-full md:max-w-5xl max-h-[90vh] overflow-y-auto",
        "data-ocid": "promo.dialog",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: editId ? "Edit Promo" : "Tambah Promo" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5 pt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Banner Promo" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                MediaPicker,
                {
                  value: form.bannerId,
                  onChange: (v) => setForm((f) => ({ ...f, bannerId: v })),
                  accept: "image",
                  label: "Pilih Banner"
                }
              ) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "promo-title", children: "Judul Promo *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "promo-title",
                    value: form.title,
                    onChange: (e) => handleTitleChange(e.target.value),
                    placeholder: "Judul promo...",
                    className: "mt-1",
                    "data-ocid": "promo.title_input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "promo-slug", children: "Slug *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "promo-slug",
                    value: form.slug,
                    onChange: (e) => setForm((f) => ({ ...f, slug: slugify(e.target.value) })),
                    placeholder: "slug-promo",
                    className: "mt-1 font-mono text-sm",
                    "data-ocid": "promo.slug_input"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "promo-start", children: "Tanggal Mulai" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "promo-start",
                    type: "date",
                    value: form.startDate,
                    onChange: (e) => setForm((f) => ({ ...f, startDate: e.target.value })),
                    className: "mt-1",
                    "data-ocid": "promo.start_date_input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "promo-end", children: "Tanggal Berakhir" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "promo-end",
                    type: "date",
                    value: form.endDate,
                    onChange: (e) => setForm((f) => ({ ...f, endDate: e.target.value })),
                    className: "mt-1",
                    "data-ocid": "promo.end_date_input"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Deskripsi" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                RichTextEditor,
                {
                  value: form.description,
                  onChange: (v) => setForm((f) => ({ ...f, description: v })),
                  placeholder: "Deskripsi promo..."
                }
              ) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border pt-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold mb-3 text-muted-foreground", children: "SEO" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Meta Title" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      value: form.metaTitle,
                      onChange: (e) => setForm((f) => ({ ...f, metaTitle: e.target.value })),
                      placeholder: "Meta title...",
                      className: "mt-1"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Canonical URL" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      value: form.canonicalUrl,
                      onChange: (e) => setForm((f) => ({ ...f, canonicalUrl: e.target.value })),
                      placeholder: "https://...",
                      className: "mt-1"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Meta Description" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      value: form.metaDescription,
                      onChange: (e) => setForm((f) => ({
                        ...f,
                        metaDescription: e.target.value
                      })),
                      placeholder: "Meta description...",
                      className: "mt-1"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Meta Keywords" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      value: form.metaKeywords,
                      onChange: (e) => setForm((f) => ({ ...f, metaKeywords: e.target.value })),
                      placeholder: "kata kunci, dipisah koma",
                      className: "mt-1"
                    }
                  )
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Switch,
                {
                  id: "promo-active",
                  checked: form.isActive,
                  onCheckedChange: (v) => setForm((f) => ({ ...f, isActive: v })),
                  "data-ocid": "promo.active_switch"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "promo-active", children: "Aktif" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 justify-end pt-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "outline",
                  onClick: () => setDialogOpen(false),
                  "data-ocid": "promo.cancel_button",
                  children: "Batal"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "secondary",
                  onClick: () => submit(false),
                  disabled: addMut.isPending || updateMut.isPending,
                  "data-ocid": "promo.draft_button",
                  children: "Simpan Draft"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  onClick: () => submit(true),
                  disabled: addMut.isPending || updateMut.isPending,
                  "data-ocid": "promo.submit_button",
                  children: "Publish"
                }
              )
            ] })
          ] })
        ]
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      AlertDialog,
      {
        open: deleteId !== null,
        onOpenChange: (o) => !o && setDeleteId(null),
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogContent, { "data-ocid": "promo.delete_dialog", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogHeader, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTitle, { children: "Hapus Promo?" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogDescription, { children: "Tindakan ini tidak dapat dibatalkan." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogFooter, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogCancel, { "data-ocid": "promo.cancel_button", children: "Batal" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              AlertDialogAction,
              {
                onClick: () => deleteId && deleteMut.mutate(deleteId),
                className: "bg-destructive hover:bg-destructive/90",
                "data-ocid": "promo.confirm_button",
                children: "Hapus"
              }
            )
          ] })
        ] })
      }
    )
  ] });
}
export {
  PromoAdmin as default
};
