import { r as reactExports, j as jsxRuntimeExports } from "./index-CCHKn2xg.js";
import { M as MediaPicker } from "./MediaPicker-CaTCs7nh.js";
import { B as Badge } from "./badge-CpkDaJZz.js";
import { B as Button } from "./button-B1km2g8v.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle } from "./index-l1pEk2Sc.js";
import { I as Input } from "./input-Bb2-9rsO.js";
import { L as Label } from "./label-DDwnP0Qo.js";
import { S as Skeleton } from "./skeleton-DJWuaT-d.js";
import { S as Switch } from "./switch-JaxpeNy8.js";
import { T as Table, a as TableHeader, b as TableRow, c as TableHead, d as TableBody, e as TableCell } from "./table-D-Mor3ch.js";
import { T as Textarea } from "./textarea-DNxmBAsk.js";
import { x as useTestimonials, _ as useAddTestimonial, $ as useUpdateTestimonial, a0 as useDeleteTestimonial, a1 as useReorderTestimonials, h as useMediaUrl } from "./useBackend-iwgN5fY8.js";
import { u as ue } from "./index-p-DJzLLc.js";
import { P as Plus } from "./plus-25Jw_v0P.js";
import { M as MessageSquare } from "./message-square-wzpa0VF6.js";
import { S as Star } from "./star-Dj4VfvHe.js";
import { C as ChevronUp } from "./chevron-up-Cp7J4rVk.js";
import { C as ChevronDown } from "./chevron-down-C9uTp7BJ.js";
import { P as Pencil } from "./pencil-CmGDymy5.js";
import { T as Trash2 } from "./trash-2-b0KBPQuY.js";
import "./tabs-D-BFWUu7.js";
import "./createLucideIcon-DNEW2LbA.js";
import "./index-BZtuJiVm.js";
import "./utils-2v2HxlWs.js";
import "./x-DbQKukdp.js";
import "./image-Kz2tds3X.js";
import "./check-Dn-kuPRO.js";
import "./index-tug3g4qO.js";
import "./backend-CjLMck42.js";
const emptyForm = () => ({
  name: "",
  city: "",
  vehicle: "",
  purchaseDate: "",
  rating: 5,
  content: "",
  photoId: void 0,
  isActive: true
});
function StarRating({
  value,
  onChange
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1", children: [1, 2, 3, 4, 5].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      type: "button",
      onClick: () => onChange(n),
      className: "transition-transform hover:scale-110",
      "aria-label": `Rating ${n}`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Star,
        {
          className: `w-7 h-7 ${n <= value ? "fill-amber-400 text-amber-400" : "text-muted-foreground/30"}`
        }
      )
    },
    n
  )) });
}
function TestimoniPhotoCell({ photoId }) {
  const url = useMediaUrl(photoId);
  if (!url)
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSquare, { className: "w-4 h-4 text-muted-foreground" }) });
  return /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: url, alt: "foto", className: "w-10 h-10 object-cover" });
}
function TestimoniAdmin() {
  const { data: testimonials = [], isLoading } = useTestimonials();
  const addTestimoni = useAddTestimonial();
  const updateTestimoni = useUpdateTestimonial();
  const deleteTestimoni = useDeleteTestimonial();
  const reorderTestimonials = useReorderTestimonials();
  const [dialogOpen, setDialogOpen] = reactExports.useState(false);
  const [editTarget, setEditTarget] = reactExports.useState(null);
  const [form, setForm] = reactExports.useState(emptyForm());
  const [deleteConfirm, setDeleteConfirm] = reactExports.useState(null);
  const [saving, setSaving] = reactExports.useState(false);
  const sorted = [...testimonials].sort(
    (a, b) => Number(a.displayOrder) - Number(b.displayOrder)
  );
  const totalActive = testimonials.filter((t) => t.isActive).length;
  const totalDraft = testimonials.filter((t) => !t.isActive).length;
  function openAdd() {
    setEditTarget(null);
    setForm(emptyForm());
    setDialogOpen(true);
  }
  function openEdit(t) {
    setEditTarget(t);
    setForm({
      name: t.name,
      city: t.city,
      vehicle: t.vehicle,
      purchaseDate: t.purchaseDate,
      rating: Number(t.rating),
      content: t.content,
      photoId: t.photoId ? BigInt(t.photoId) : void 0,
      isActive: t.isActive
    });
    setDialogOpen(true);
  }
  async function handleSave() {
    if (!form.name.trim() || !form.content.trim()) {
      ue.error("Nama dan testimoni wajib diisi");
      return;
    }
    setSaving(true);
    try {
      const photoIdStr = form.photoId ? form.photoId.toString() : null;
      if (editTarget) {
        await updateTestimoni.mutateAsync({
          id: editTarget.id,
          name: form.name,
          city: form.city,
          vehicle: form.vehicle,
          purchaseDate: form.purchaseDate,
          rating: BigInt(form.rating),
          content: form.content,
          photoId: photoIdStr,
          isActive: form.isActive,
          displayOrder: editTarget.displayOrder
        });
        ue.success("Testimoni berhasil diperbarui");
      } else {
        await addTestimoni.mutateAsync({
          name: form.name,
          city: form.city,
          vehicle: form.vehicle,
          purchaseDate: form.purchaseDate,
          rating: BigInt(form.rating),
          content: form.content,
          photoId: photoIdStr,
          isActive: form.isActive,
          displayOrder: BigInt(testimonials.length)
        });
        ue.success("Testimoni berhasil ditambahkan");
      }
      setDialogOpen(false);
    } catch {
      ue.error("Gagal menyimpan testimoni");
    } finally {
      setSaving(false);
    }
  }
  async function handleDelete() {
    if (!deleteConfirm) return;
    await deleteTestimoni.mutateAsync(deleteConfirm.id);
    ue.success("Testimoni berhasil dihapus");
    setDeleteConfirm(null);
  }
  async function moveUp(idx) {
    if (idx === 0) return;
    const newOrder = [...sorted];
    [newOrder[idx - 1], newOrder[idx]] = [newOrder[idx], newOrder[idx - 1]];
    await reorderTestimonials.mutateAsync(newOrder.map((t) => t.id));
  }
  async function moveDown(idx) {
    if (idx === sorted.length - 1) return;
    const newOrder = [...sorted];
    [newOrder[idx], newOrder[idx + 1]] = [newOrder[idx + 1], newOrder[idx]];
    await reorderTestimonials.mutateAsync(newOrder.map((t) => t.id));
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 sm:px-6 py-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold font-display", children: "Manajemen Testimoni" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "Kelola ulasan pelanggan" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          type: "button",
          onClick: openAdd,
          className: "bg-[#CC0000] hover:bg-[#aa0000] text-white",
          "data-ocid": "testimoni.add_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 mr-2" }),
            " Tambah Testimoni"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-4 mb-6", children: [
      { label: "Total", value: testimonials.length, color: "" },
      { label: "Aktif", value: totalActive, color: "text-green-600" },
      { label: "Draft", value: totalDraft, color: "text-muted-foreground" }
    ].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bg-card border border-border p-4 shadow-sm",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: s.label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: `text-2xl font-bold mt-1 ${s.color}`, children: s.value })
        ]
      },
      s.label
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border shadow-sm overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Table, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(TableHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "w-12", children: "Foto" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Nama" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Kendaraan" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Rating" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Tanggal" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Status" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-right", children: "Aksi" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TableBody, { children: isLoading ? [1, 2, 3, 4].map((ri) => /* @__PURE__ */ jsxRuntimeExports.jsx(TableRow, { children: [1, 2, 3, 4, 5, 6, 7].map((ci) => /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full" }) }, ci)) }, ri)) : sorted.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(TableRow, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        TableCell,
        {
          colSpan: 7,
          className: "text-center py-16",
          "data-ocid": "testimoni.empty_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSquare, { className: "w-10 h-10 mx-auto text-muted-foreground/40 mb-3" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Belum ada testimoni" })
          ]
        }
      ) }) : sorted.map((t, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        TableRow,
        {
          "data-ocid": `testimoni.item.${idx + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(TestimoniPhotoCell, { photoId: t.photoId }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium", children: t.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: t.city })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-sm", children: t.vehicle }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-0.5", children: [1, 2, 3, 4, 5].map((si) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              Star,
              {
                className: `w-3 h-3 ${si <= Number(t.rating) ? "fill-amber-400 text-amber-400" : "text-muted-foreground/20"}`
              },
              si
            )) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-sm", children: t.purchaseDate }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: t.isActive ? "default" : "outline", children: t.isActive ? "Aktif" : "Draft" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  variant: "ghost",
                  size: "icon",
                  onClick: () => moveUp(idx),
                  disabled: idx === 0,
                  "aria-label": "Naik",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "w-4 h-4" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  variant: "ghost",
                  size: "icon",
                  onClick: () => moveDown(idx),
                  disabled: idx === sorted.length - 1,
                  "aria-label": "Turun",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-4 h-4" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  variant: "ghost",
                  size: "icon",
                  onClick: () => openEdit(t),
                  "data-ocid": `testimoni.edit_button.${idx + 1}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "w-4 h-4" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  variant: "ghost",
                  size: "icon",
                  className: "text-destructive hover:text-destructive",
                  onClick: () => setDeleteConfirm(t),
                  "data-ocid": `testimoni.delete_button.${idx + 1}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" })
                }
              )
            ] }) })
          ]
        },
        t.id.toString()
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: dialogOpen, onOpenChange: setDialogOpen, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      DialogContent,
      {
        className: "w-full md:max-w-5xl max-h-[90vh] overflow-y-auto",
        "data-ocid": "testimoni.dialog",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: editTarget ? "Edit Testimoni" : "Tambah Testimoni" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 py-2 max-h-[70vh] overflow-y-auto pr-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Foto Pelanggan" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                MediaPicker,
                {
                  value: form.photoId,
                  onChange: (v) => setForm((p) => ({ ...p, photoId: v })),
                  accept: "image",
                  label: "Pilih Foto"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "t-name", children: "Nama Pelanggan *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "t-name",
                    value: form.name,
                    onChange: (e) => setForm((p) => ({ ...p, name: e.target.value })),
                    placeholder: "Budi Santoso",
                    "data-ocid": "testimoni.name.input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "t-city", children: "Kota Asal" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "t-city",
                    value: form.city,
                    onChange: (e) => setForm((p) => ({ ...p, city: e.target.value })),
                    placeholder: "Subang",
                    "data-ocid": "testimoni.city.input"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "t-vehicle", children: "Kendaraan yang Dibeli" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "t-vehicle",
                    value: form.vehicle,
                    onChange: (e) => setForm((p) => ({ ...p, vehicle: e.target.value })),
                    placeholder: "Mitsubishi Xpander",
                    "data-ocid": "testimoni.vehicle.input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "t-date", children: "Tanggal Pembelian" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "t-date",
                    type: "date",
                    value: form.purchaseDate,
                    onChange: (e) => setForm((p) => ({ ...p, purchaseDate: e.target.value })),
                    "data-ocid": "testimoni.date.input"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Rating" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                StarRating,
                {
                  value: form.rating,
                  onChange: (v) => setForm((p) => ({ ...p, rating: v }))
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "t-content", children: "Testimoni *" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Textarea,
                {
                  id: "t-content",
                  value: form.content,
                  onChange: (e) => setForm((p) => ({ ...p, content: e.target.value })),
                  rows: 4,
                  placeholder: "Pelayanan sangat memuaskan...",
                  "data-ocid": "testimoni.content.textarea"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Switch,
                {
                  checked: form.isActive,
                  onCheckedChange: (v) => setForm((p) => ({ ...p, isActive: v })),
                  id: "t-active",
                  "data-ocid": "testimoni.active.switch"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "t-active", children: "Tampilkan di website" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-2 pt-2 border-t border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "outline",
                onClick: () => setDialogOpen(false),
                "data-ocid": "testimoni.dialog.cancel_button",
                children: "Batal"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                onClick: handleSave,
                disabled: saving,
                className: "bg-[#CC0000] hover:bg-[#aa0000] text-white",
                "data-ocid": "testimoni.dialog.save_button",
                children: saving ? "Menyimpan..." : editTarget ? "Simpan Perubahan" : "Tambah Testimoni"
              }
            )
          ] })
        ]
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Dialog,
      {
        open: !!deleteConfirm,
        onOpenChange: () => setDeleteConfirm(null),
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-sm", "data-ocid": "testimoni.delete.dialog", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: "Hapus Testimoni?" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
            "Testimoni dari ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: deleteConfirm == null ? void 0 : deleteConfirm.name }),
            " akan dihapus permanen."
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-2 pt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "outline",
                onClick: () => setDeleteConfirm(null),
                "data-ocid": "testimoni.delete.cancel_button",
                children: "Batal"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "destructive",
                onClick: handleDelete,
                disabled: deleteTestimoni.isPending,
                "data-ocid": "testimoni.delete.confirm_button",
                children: deleteTestimoni.isPending ? "Menghapus..." : "Hapus"
              }
            )
          ] })
        ] })
      }
    )
  ] });
}
export {
  TestimoniAdmin as default
};
