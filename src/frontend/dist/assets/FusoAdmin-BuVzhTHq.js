import { r as reactExports, j as jsxRuntimeExports, L as Link } from "./index-CCHKn2xg.js";
import { M as MediaPicker } from "./MediaPicker-CaTCs7nh.js";
import { R as RichTextEditor } from "./RichTextEditor-CHUX1Xp5.js";
import { B as Badge } from "./badge-CpkDaJZz.js";
import { B as Button } from "./button-B1km2g8v.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, d as DialogFooter } from "./index-l1pEk2Sc.js";
import { I as Input } from "./input-Bb2-9rsO.js";
import { L as Label } from "./label-DDwnP0Qo.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-Dm2qZcaE.js";
import { S as Switch } from "./switch-JaxpeNy8.js";
import { T as Tabs, a as TabsList, b as TabsTrigger, c as TabsContent } from "./tabs-D-BFWUu7.js";
import { f as useFusoProducts, i as useHeroSettings, T as useAddFusoProduct, U as useUpdateFusoProduct, V as useDeleteFusoProduct, W as useReorderFusoProducts, X as useAddFusoImage, Y as useAddFusoSpec, R as useSetSeoMeta, S as useUpdateHeroSettings, s as useFusoImages, t as useFusoSpecs } from "./useBackend-iwgN5fY8.js";
import { s as slugify } from "./formatters-DeOyLkql.js";
import { u as ue } from "./index-p-DJzLLc.js";
import { P as Plus } from "./plus-25Jw_v0P.js";
import { A as ArrowUp, a as ArrowDown } from "./arrow-up-DJ7F2sur.js";
import { P as Pencil } from "./pencil-CmGDymy5.js";
import { T as Trash2 } from "./trash-2-b0KBPQuY.js";
import { F as FusoCategory, b as FusoImageType } from "./backend-CjLMck42.js";
import "./skeleton-DJWuaT-d.js";
import "./utils-2v2HxlWs.js";
import "./x-DbQKukdp.js";
import "./createLucideIcon-DNEW2LbA.js";
import "./image-Kz2tds3X.js";
import "./check-Dn-kuPRO.js";
import "./index-BZtuJiVm.js";
import "./index-tug3g4qO.js";
import "./chevron-down-C9uTp7BJ.js";
import "./chevron-up-Cp7J4rVk.js";
const defaultFusoForm = () => ({
  name: "",
  slug: "",
  category: FusoCategory.light_duty,
  subcategory: "",
  priceChassisMin: "",
  description: "",
  isActive: true,
  chassisCabinImages: [],
  karoseriImages: [],
  specs: [],
  seoTitle: "",
  seoDescription: "",
  seoKeywords: "",
  seoCanonical: ""
});
const uid = () => Math.random().toString(36).slice(2);
const FUSO_CATEGORY_LABELS = {
  [FusoCategory.light_duty]: "Light Duty",
  [FusoCategory.medium_duty]: "Medium Duty",
  [FusoCategory.tractor_head]: "Tractor Head"
};
function FusoAdmin() {
  const { data: products = [], isLoading } = useFusoProducts();
  const { data: heroSettings } = useHeroSettings();
  const addProduct = useAddFusoProduct();
  const updateProduct = useUpdateFusoProduct();
  const deleteProduct = useDeleteFusoProduct();
  const reorder = useReorderFusoProducts();
  const addImage = useAddFusoImage();
  const addSpec = useAddFusoSpec();
  const setSeoMeta = useSetSeoMeta();
  const updateHero = useUpdateHeroSettings();
  const [dialogOpen, setDialogOpen] = reactExports.useState(false);
  const [editingId, setEditingId] = reactExports.useState(null);
  const [form, setForm] = reactExports.useState(defaultFusoForm());
  const [deleteId, setDeleteId] = reactExports.useState(null);
  const [saving, setSaving] = reactExports.useState(false);
  const { data: fusoImagesData } = useFusoImages(editingId ?? void 0);
  const { data: fusoSpecsData } = useFusoSpecs(editingId ?? void 0);
  reactExports.useEffect(() => {
    if (!editingId || !fusoImagesData) return;
    const chassisTypes = ["chassis", "cabin"];
    const chassisImgs = fusoImagesData.filter((img) => chassisTypes.includes(img.imageType)).map((img) => ({
      tempId: uid(),
      mediaId: img.mediaId ? BigInt(img.mediaId) : void 0,
      title: img.title ?? "",
      description: img.description ?? "",
      imageType: img.imageType
    }));
    const karoseriImgs = fusoImagesData.filter((img) => img.imageType === "karoseri").map((img) => ({
      tempId: uid(),
      mediaId: img.mediaId ? BigInt(img.mediaId) : void 0,
      title: img.title ?? "",
      description: img.description ?? "",
      imageType: img.imageType
    }));
    setForm((f) => ({
      ...f,
      chassisCabinImages: chassisImgs,
      karoseriImages: karoseriImgs
    }));
  }, [editingId, fusoImagesData]);
  reactExports.useEffect(() => {
    if (!editingId || !fusoSpecsData) return;
    setForm((f) => ({
      ...f,
      specs: fusoSpecsData.map((s) => ({
        tempId: uid(),
        key: s.specKey ?? "",
        value: s.specValue ?? ""
      }))
    }));
  }, [editingId, fusoSpecsData]);
  const [fusoHeroId, setFusoHeroId] = reactExports.useState(
    (heroSettings == null ? void 0 : heroSettings.fusoHeroId) ? BigInt(heroSettings.fusoHeroId) : void 0
  );
  const [lightDutyHeroId, setLightDutyHeroId] = reactExports.useState(
    (heroSettings == null ? void 0 : heroSettings.fusoLightDutyHeroId) ? BigInt(heroSettings.fusoLightDutyHeroId) : void 0
  );
  const [mediumDutyHeroId, setMediumDutyHeroId] = reactExports.useState(
    (heroSettings == null ? void 0 : heroSettings.fusoMediumDutyHeroId) ? BigInt(heroSettings.fusoMediumDutyHeroId) : void 0
  );
  const [tractorHeadHeroId, setTractorHeadHeroId] = reactExports.useState(
    (heroSettings == null ? void 0 : heroSettings.fusoTractorHeadHeroId) ? BigInt(heroSettings.fusoTractorHeadHeroId) : void 0
  );
  function openAdd() {
    setEditingId(null);
    setForm(defaultFusoForm());
    setDialogOpen(true);
  }
  function openEdit(id) {
    const p = products.find((x) => x.id === id);
    if (!p) return;
    setEditingId(id);
    setForm({
      heroImageId: p.heroImageId ? BigInt(p.heroImageId) : void 0,
      name: p.name,
      slug: p.slug,
      category: p.category,
      subcategory: p.subcategory,
      priceChassisMin: p.priceChassisMin ? p.priceChassisMin.toString() : "",
      mainImageId: p.mainImageId ? BigInt(p.mainImageId) : void 0,
      description: p.description,
      brochureId: p.brochureId ? BigInt(p.brochureId) : void 0,
      isActive: p.isActive,
      chassisCabinImages: [],
      karoseriImages: [],
      specs: [],
      seoTitle: "",
      seoDescription: "",
      seoKeywords: "",
      seoCanonical: ""
    });
    setDialogOpen(true);
  }
  function handleNameChange(v) {
    setForm((f) => ({ ...f, name: v, slug: slugify(v) }));
  }
  function addChassisRow() {
    setForm((f) => ({
      ...f,
      chassisCabinImages: [
        ...f.chassisCabinImages,
        {
          tempId: uid(),
          title: "",
          description: "",
          imageType: FusoImageType.chassis
        }
      ]
    }));
  }
  function updateChassisRow(tid, patch) {
    setForm((f) => ({
      ...f,
      chassisCabinImages: f.chassisCabinImages.map(
        (r) => r.tempId === tid ? { ...r, ...patch } : r
      )
    }));
  }
  function removeChassisRow(tid) {
    setForm((f) => ({
      ...f,
      chassisCabinImages: f.chassisCabinImages.filter((r) => r.tempId !== tid)
    }));
  }
  function addKaroseriRow() {
    setForm((f) => ({
      ...f,
      karoseriImages: [
        ...f.karoseriImages,
        {
          tempId: uid(),
          title: "",
          description: "",
          imageType: FusoImageType.karoseri
        }
      ]
    }));
  }
  function updateKaroseriRow(tid, patch) {
    setForm((f) => ({
      ...f,
      karoseriImages: f.karoseriImages.map(
        (r) => r.tempId === tid ? { ...r, ...patch } : r
      )
    }));
  }
  function removeKaroseriRow(tid) {
    setForm((f) => ({
      ...f,
      karoseriImages: f.karoseriImages.filter((r) => r.tempId !== tid)
    }));
  }
  async function handleSave(isActive) {
    var _a, _b, _c, _d, _e, _f, _g, _h, _i;
    if (!form.name.trim()) {
      ue.error("Nama model wajib diisi");
      return;
    }
    setSaving(true);
    try {
      const nextOrder = BigInt(products.length);
      let productId;
      if (editingId !== null) {
        const res = await updateProduct.mutateAsync({
          id: editingId,
          name: form.name,
          slug: form.slug,
          category: form.category,
          subcategory: form.subcategory,
          priceChassisMin: form.priceChassisMin ? BigInt(Math.round(Number(form.priceChassisMin))) : null,
          description: form.description,
          heroImageId: ((_a = form.heroImageId) == null ? void 0 : _a.toString()) ?? null,
          mainImageId: ((_b = form.mainImageId) == null ? void 0 : _b.toString()) ?? null,
          brochureId: ((_c = form.brochureId) == null ? void 0 : _c.toString()) ?? null,
          isActive,
          displayOrder: nextOrder
        });
        if (!res) throw new Error("Gagal mengupdate produk");
        productId = res.id;
      } else {
        const res = await addProduct.mutateAsync({
          name: form.name,
          slug: form.slug,
          category: form.category,
          subcategory: form.subcategory,
          priceChassisMin: form.priceChassisMin ? BigInt(Math.round(Number(form.priceChassisMin))) : null,
          description: form.description,
          heroImageId: ((_d = form.heroImageId) == null ? void 0 : _d.toString()) ?? null,
          mainImageId: ((_e = form.mainImageId) == null ? void 0 : _e.toString()) ?? null,
          brochureId: ((_f = form.brochureId) == null ? void 0 : _f.toString()) ?? null,
          isActive,
          displayOrder: nextOrder
        });
        productId = res.id;
      }
      for (let i = 0; i < form.chassisCabinImages.length; i++) {
        const r = form.chassisCabinImages[i];
        await addImage.mutateAsync({
          productId,
          imageType: r.imageType,
          title: r.title,
          description: r.description,
          mediaId: ((_g = r.mediaId) == null ? void 0 : _g.toString()) ?? null,
          displayOrder: BigInt(i)
        });
      }
      for (let i = 0; i < form.karoseriImages.length; i++) {
        const r = form.karoseriImages[i];
        await addImage.mutateAsync({
          productId,
          imageType: FusoImageType.karoseri,
          title: r.title,
          description: r.description,
          mediaId: ((_h = r.mediaId) == null ? void 0 : _h.toString()) ?? null,
          displayOrder: BigInt(i)
        });
      }
      for (let i = 0; i < form.specs.length; i++) {
        const s = form.specs[i];
        if (s.key.trim() && s.value.trim()) {
          await addSpec.mutateAsync({
            productId,
            specKey: s.key,
            specValue: s.value,
            displayOrder: BigInt(i)
          });
        }
      }
      if (form.seoTitle || form.seoDescription) {
        await setSeoMeta.mutateAsync({
          entityType: "fuso",
          entityId: productId,
          metaTitle: form.seoTitle,
          metaDescription: form.seoDescription,
          metaKeywords: form.seoKeywords,
          ogImageId: ((_i = form.seoOgImageId) == null ? void 0 : _i.toString()) ?? null,
          canonicalUrl: form.seoCanonical
        });
      }
      ue.success(
        isActive ? "Produk Fuso berhasil dipublish" : "Produk Fuso disimpan sebagai draft"
      );
      setDialogOpen(false);
      setForm(defaultFusoForm());
    } catch (e) {
      ue.error(`Gagal menyimpan: ${e instanceof Error ? e.message : e}`);
    } finally {
      setSaving(false);
    }
  }
  async function handleDelete() {
    if (!deleteId) return;
    try {
      await deleteProduct.mutateAsync(deleteId);
      ue.success("Produk berhasil dihapus");
    } catch {
      ue.error("Gagal menghapus produk");
    } finally {
      setDeleteId(null);
    }
  }
  async function handleSaveHeroes() {
    if (!heroSettings) return;
    try {
      await updateHero.mutateAsync({
        ...heroSettings,
        fusoHeroId: (fusoHeroId == null ? void 0 : fusoHeroId.toString()) ?? void 0,
        fusoLightDutyHeroId: (lightDutyHeroId == null ? void 0 : lightDutyHeroId.toString()) ?? void 0,
        fusoMediumDutyHeroId: (mediumDutyHeroId == null ? void 0 : mediumDutyHeroId.toString()) ?? void 0,
        fusoTractorHeadHeroId: (tractorHeadHeroId == null ? void 0 : tractorHeadHeroId.toString()) ?? void 0
      });
      ue.success("Hero images disimpan");
    } catch {
      ue.error("Gagal menyimpan hero");
    }
  }
  async function moveUp(idx) {
    const sorted2 = [...products].sort(
      (a, b) => Number(a.displayOrder) - Number(b.displayOrder)
    );
    if (idx === 0) return;
    const ids = sorted2.map((p) => p.id);
    [ids[idx - 1], ids[idx]] = [ids[idx], ids[idx - 1]];
    await reorder.mutateAsync(ids);
  }
  async function moveDown(idx) {
    const sorted2 = [...products].sort(
      (a, b) => Number(a.displayOrder) - Number(b.displayOrder)
    );
    if (idx >= sorted2.length - 1) return;
    const ids = sorted2.map((p) => p.id);
    [ids[idx], ids[idx + 1]] = [ids[idx + 1], ids[idx]];
    await reorder.mutateAsync(ids);
  }
  const sorted = [...products].sort(
    (a, b) => Number(a.displayOrder) - Number(b.displayOrder)
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 sm:px-6 py-8 space-y-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold font-display", children: "Produk Mitsubishi Fuso" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "Kelola katalog truk dan kendaraan komersial Fuso" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          onClick: openAdd,
          className: "bg-[#FE5E00] hover:bg-[#d94f00] text-white",
          "data-ocid": "fuso.add_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 mr-2" }),
            " Tambah Produk"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border p-4 space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-sm uppercase tracking-wide text-muted-foreground", children: "Hero Images Halaman Fuso" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Hero Halaman /fuso" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            MediaPicker,
            {
              value: fusoHeroId,
              onChange: (v) => setFusoHeroId(v),
              accept: "image",
              label: "Hero Fuso"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Hero /fuso/light-duty" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            MediaPicker,
            {
              value: lightDutyHeroId,
              onChange: (v) => setLightDutyHeroId(v),
              accept: "image",
              label: "Hero Light Duty"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Hero /fuso/medium-duty" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            MediaPicker,
            {
              value: mediumDutyHeroId,
              onChange: (v) => setMediumDutyHeroId(v),
              accept: "image",
              label: "Hero Medium Duty"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Hero /fuso/tractor-head" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            MediaPicker,
            {
              value: tractorHeadHeroId,
              onChange: (v) => setTractorHeadHeroId(v),
              accept: "image",
              label: "Hero Tractor Head"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "button",
          size: "sm",
          onClick: handleSaveHeroes,
          "data-ocid": "fuso.save_hero_button",
          children: "Simpan Semua Hero"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-muted/50 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium", children: "Urutan" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium", children: "Nama" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium", children: "Kategori" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium", children: "Sub Kategori" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-3 font-medium", children: "Harga Chassis" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium", children: "Status" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium", children: "Aksi" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
        isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "td",
          {
            colSpan: 7,
            className: "text-center py-12 text-muted-foreground",
            children: "Memuat..."
          }
        ) }),
        !isLoading && sorted.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "td",
          {
            colSpan: 7,
            className: "text-center py-12 text-muted-foreground",
            "data-ocid": "fuso.empty_state",
            children: "Belum ada produk. Klik Tambah Produk untuk memulai."
          }
        ) }),
        sorted.map((p, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "tr",
          {
            className: "border-b border-border hover:bg-muted/30 transition-colors",
            "data-ocid": `fuso.item.${idx + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => moveUp(idx),
                    disabled: idx === 0,
                    className: "p-1 hover:bg-muted disabled:opacity-30",
                    "data-ocid": `fuso.move_up.${idx + 1}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUp, { className: "w-3 h-3" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => moveDown(idx),
                    disabled: idx === sorted.length - 1,
                    className: "p-1 hover:bg-muted disabled:opacity-30",
                    "data-ocid": `fuso.move_down.${idx + 1}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowDown, { className: "w-3 h-3" })
                  }
                )
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-medium", children: p.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: FUSO_CATEGORY_LABELS[p.category] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground", children: p.subcategory }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right tabular-nums", children: p.priceChassisMin ? `Rp ${Number(p.priceChassisMin).toLocaleString("id-ID")}` : "-" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  variant: p.isActive ? "default" : "secondary",
                  className: p.isActive ? "bg-green-600 text-white" : "",
                  children: p.isActive ? "Aktif" : "Draft"
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 flex-wrap", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Link,
                  {
                    to: "/admin/fuso/specs/$vehicleId",
                    params: { vehicleId: String(p.id) },
                    className: "text-xs bg-blue-50 text-blue-600 border border-blue-200 rounded px-2 py-1 hover:bg-blue-100",
                    "data-ocid": `fuso.spec_button.${idx + 1}`,
                    children: "Spesifikasi"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "button",
                    size: "sm",
                    variant: "outline",
                    onClick: () => openEdit(p.id),
                    "data-ocid": `fuso.edit_button.${idx + 1}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "w-3 h-3" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "button",
                    size: "sm",
                    variant: "destructive",
                    onClick: () => setDeleteId(p.id),
                    "data-ocid": `fuso.delete_button.${idx + 1}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3 h-3" })
                  }
                )
              ] }) })
            ]
          },
          p.id.toString()
        ))
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: dialogOpen, onOpenChange: setDialogOpen, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      DialogContent,
      {
        className: "w-full md:max-w-5xl max-h-[90vh] overflow-y-auto",
        "data-ocid": "fuso.dialog",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: editingId ? "Edit Produk Fuso" : "Tambah Produk Fuso" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Tabs, { defaultValue: "informasi", className: "mt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsList, { className: "flex flex-wrap gap-1 h-auto", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(TabsTrigger, { value: "informasi", children: "Informasi" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TabsTrigger, { value: "chassis", children: "Chassis & Cabin" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TabsTrigger, { value: "karoseri", children: "Karoseri" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TabsTrigger, { value: "spesifikasi", children: "Spesifikasi" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TabsTrigger, { value: "seo", children: "SEO" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsContent, { value: "informasi", className: "space-y-5 mt-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Hero Image" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  MediaPicker,
                  {
                    value: form.heroImageId,
                    onChange: (v) => setForm((f) => ({ ...f, heroImageId: v })),
                    accept: "image",
                    label: "Pilih Hero Image"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "fuso-nama", children: "Nama Model" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "fuso-nama",
                      value: form.name,
                      onChange: (e) => handleNameChange(e.target.value),
                      placeholder: "contoh: Canter FE 71",
                      "data-ocid": "fuso.name_input"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "fuso-slug", children: "Slug" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "fuso-slug",
                      value: form.slug,
                      onChange: (e) => setForm((f) => ({ ...f, slug: e.target.value })),
                      placeholder: "canter-fe-71",
                      "data-ocid": "fuso.slug_input"
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Kategori" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Select,
                    {
                      value: form.category,
                      onValueChange: (v) => setForm((f) => ({ ...f, category: v })),
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "fuso.category_select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: FusoCategory.light_duty, children: "Light Duty" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: FusoCategory.medium_duty, children: "Medium Duty" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: FusoCategory.tractor_head, children: "Tractor Head" })
                        ] })
                      ]
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "fuso-subkat", children: "Sub Kategori" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "fuso-subkat",
                      value: form.subcategory,
                      onChange: (e) => setForm((f) => ({ ...f, subcategory: e.target.value })),
                      placeholder: "Economical, Power, 4x2 ..",
                      "data-ocid": "fuso.subcategory_input"
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "fuso-price", children: "Harga Chassis (Rp)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "fuso-price",
                    type: "number",
                    value: form.priceChassisMin,
                    onChange: (e) => setForm((f) => ({ ...f, priceChassisMin: e.target.value })),
                    placeholder: "500000000",
                    "data-ocid": "fuso.price_input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Gambar Utama" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  MediaPicker,
                  {
                    value: form.mainImageId,
                    onChange: (v) => setForm((f) => ({ ...f, mainImageId: v })),
                    accept: "image",
                    label: "Pilih Gambar Utama"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Deskripsi Produk" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  RichTextEditor,
                  {
                    value: form.description,
                    onChange: (v) => setForm((f) => ({ ...f, description: v })),
                    placeholder: "Deskripsi lengkap produk Fuso..."
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Brosur PDF" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  MediaPicker,
                  {
                    value: form.brochureId,
                    onChange: (v) => setForm((f) => ({ ...f, brochureId: v })),
                    accept: "pdf",
                    label: "Pilih Brosur PDF"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Switch,
                  {
                    checked: form.isActive,
                    onCheckedChange: (v) => setForm((f) => ({ ...f, isActive: v })),
                    "data-ocid": "fuso.active_switch"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Aktif / Tampilkan di website" })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsContent, { value: "chassis", className: "space-y-4 mt-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold", children: "Gambar Chassis & Cabin" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    type: "button",
                    size: "sm",
                    variant: "outline",
                    onClick: addChassisRow,
                    "data-ocid": "fuso.add_chassis_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 mr-1" }),
                      " Tambah Gambar"
                    ]
                  }
                )
              ] }),
              form.chassisCabinImages.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm py-8 text-center", children: "Belum ada gambar chassis/cabin." }),
              form.chassisCabinImages.map((r, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "border border-border p-4 space-y-3",
                  "data-ocid": `fuso.chassis_image.${idx + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-medium", children: [
                          "Gambar ",
                          idx + 1
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          Select,
                          {
                            value: r.imageType,
                            onValueChange: (v) => updateChassisRow(r.tempId, {
                              imageType: v
                            }),
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "h-7 text-xs w-28", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
                              /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: FusoImageType.chassis, children: "Chassis" }),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: FusoImageType.cabin, children: "Cabin" })
                              ] })
                            ]
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          onClick: () => removeChassisRow(r.tempId),
                          className: "text-destructive hover:opacity-80",
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" })
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      MediaPicker,
                      {
                        value: r.mediaId,
                        onChange: (v) => updateChassisRow(r.tempId, { mediaId: v }),
                        accept: "image",
                        label: "Pilih Gambar"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Judul" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Input,
                          {
                            value: r.title,
                            onChange: (e) => updateChassisRow(r.tempId, { title: e.target.value }),
                            placeholder: "Judul gambar"
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Deskripsi" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Input,
                          {
                            value: r.description,
                            onChange: (e) => updateChassisRow(r.tempId, {
                              description: e.target.value
                            }),
                            placeholder: "Deskripsi singkat"
                          }
                        )
                      ] })
                    ] })
                  ]
                },
                r.tempId
              ))
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsContent, { value: "karoseri", className: "space-y-4 mt-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold", children: "Gambar Karoseri" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    type: "button",
                    size: "sm",
                    variant: "outline",
                    onClick: addKaroseriRow,
                    "data-ocid": "fuso.add_karoseri_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 mr-1" }),
                      " Tambah Gambar"
                    ]
                  }
                )
              ] }),
              form.karoseriImages.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm py-8 text-center", children: "Belum ada gambar karoseri." }),
              form.karoseriImages.map((r, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "border border-border p-4 space-y-3",
                  "data-ocid": `fuso.karoseri_image.${idx + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-medium", children: [
                        "Gambar ",
                        idx + 1
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          onClick: () => removeKaroseriRow(r.tempId),
                          className: "text-destructive hover:opacity-80",
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" })
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      MediaPicker,
                      {
                        value: r.mediaId,
                        onChange: (v) => updateKaroseriRow(r.tempId, { mediaId: v }),
                        accept: "image",
                        label: "Pilih Gambar"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Judul" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Input,
                          {
                            value: r.title,
                            onChange: (e) => updateKaroseriRow(r.tempId, { title: e.target.value }),
                            placeholder: "Judul gambar"
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Deskripsi" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Input,
                          {
                            value: r.description,
                            onChange: (e) => updateKaroseriRow(r.tempId, {
                              description: e.target.value
                            }),
                            placeholder: "Deskripsi singkat"
                          }
                        )
                      ] })
                    ] })
                  ]
                },
                r.tempId
              ))
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "spesifikasi", className: "mt-4", children: editingId ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center gap-4 py-12 text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-muted-foreground text-sm", children: "Tabel spesifikasi Fuso dikelola di halaman editor khusus yang lebih lengkap." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: "/admin/fuso/specs/$vehicleId",
                  params: { vehicleId: String(editingId) },
                  className: "inline-flex items-center gap-2 bg-[#FE5E00] hover:bg-[#d94f00] text-white text-sm font-medium px-5 py-2.5 rounded transition-colors",
                  "data-ocid": "fuso.spec_editor_link",
                  children: "Klik untuk mengedit tabel spesifikasi kendaraan ini"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Halaman editor spesifikasi akan terbuka di tab yang sama. Kembali ke halaman ini untuk lanjut mengedit produk." })
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center py-12", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm text-center", children: "Simpan produk terlebih dahulu sebelum mengatur tabel spesifikasi." }) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsContent, { value: "seo", className: "space-y-4 mt-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold", children: "Pengaturan SEO" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Meta Title" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      value: form.seoTitle,
                      onChange: (e) => setForm((f) => ({ ...f, seoTitle: e.target.value })),
                      placeholder: "SEO title",
                      "data-ocid": "fuso.seo_title_input"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Canonical URL" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      value: form.seoCanonical,
                      onChange: (e) => setForm((f) => ({ ...f, seoCanonical: e.target.value })),
                      placeholder: "https://",
                      "data-ocid": "fuso.seo_canonical_input"
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Meta Description" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "textarea",
                  {
                    value: form.seoDescription,
                    onChange: (e) => setForm((f) => ({ ...f, seoDescription: e.target.value })),
                    rows: 3,
                    className: "w-full border border-input bg-background px-3 py-2 text-sm",
                    placeholder: "Deskripsi SEO",
                    "data-ocid": "fuso.seo_description_input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Meta Keywords" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    value: form.seoKeywords,
                    onChange: (e) => setForm((f) => ({ ...f, seoKeywords: e.target.value })),
                    placeholder: "keyword1, keyword2",
                    "data-ocid": "fuso.seo_keywords_input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "OG Image" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  MediaPicker,
                  {
                    value: form.seoOgImageId,
                    onChange: (v) => setForm((f) => ({ ...f, seoOgImageId: v })),
                    accept: "image",
                    label: "Pilih OG Image"
                  }
                )
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { className: "gap-2 flex-wrap mt-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "outline",
                onClick: () => setDialogOpen(false),
                "data-ocid": "fuso.cancel_button",
                children: "Batal"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "secondary",
                onClick: () => handleSave(false),
                disabled: saving,
                "data-ocid": "fuso.draft_button",
                children: "Simpan Draft"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                onClick: () => handleSave(true),
                disabled: saving,
                className: "bg-[#FE5E00] hover:bg-[#d94f00] text-white",
                "data-ocid": "fuso.publish_button",
                children: saving ? "Menyimpan..." : "Publish"
              }
            )
          ] })
        ]
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: deleteId !== null, onOpenChange: () => setDeleteId(null), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { "data-ocid": "fuso.delete_dialog", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: "Hapus Produk?" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Produk ini akan dihapus secara permanen." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { className: "gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            variant: "outline",
            onClick: () => setDeleteId(null),
            "data-ocid": "fuso.delete_cancel_button",
            children: "Batal"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            variant: "destructive",
            onClick: handleDelete,
            "data-ocid": "fuso.delete_confirm_button",
            children: "Hapus"
          }
        )
      ] })
    ] }) })
  ] });
}
export {
  FusoAdmin as default
};
