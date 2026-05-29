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
import { e as useMmksiProducts, i as useHeroSettings, H as useAddMmksiProduct, I as useUpdateMmksiProduct, J as useDeleteMmksiProduct, K as useReorderMmksiProducts, L as useAddMmksiVariant, M as useAddMmksiVariantColor, N as useAddMmksiFeatureImage, O as useAddMmksiFootnote, P as useAddMmksiSpec, Q as useSetMmksiAfterSaleImage, R as useSetSeoMeta, S as useUpdateHeroSettings, k as useMmksiVariants, o as useMmksiFeatureImages, n as useMmksiFootnotes } from "./useBackend-iwgN5fY8.js";
import { s as slugify } from "./formatters-DeOyLkql.js";
import { u as ue } from "./index-p-DJzLLc.js";
import { P as Plus } from "./plus-25Jw_v0P.js";
import { A as ArrowUp, a as ArrowDown } from "./arrow-up-DJ7F2sur.js";
import { M as MmksiCategory, H as HeroType } from "./backend-CjLMck42.js";
import { P as Pencil } from "./pencil-CmGDymy5.js";
import { T as Trash2 } from "./trash-2-b0KBPQuY.js";
import { C as ChevronUp } from "./chevron-up-Cp7J4rVk.js";
import { C as ChevronDown } from "./chevron-down-C9uTp7BJ.js";
import "./skeleton-DJWuaT-d.js";
import "./utils-2v2HxlWs.js";
import "./x-DbQKukdp.js";
import "./createLucideIcon-DNEW2LbA.js";
import "./image-Kz2tds3X.js";
import "./check-Dn-kuPRO.js";
import "./index-BZtuJiVm.js";
import "./index-tug3g4qO.js";
const defaultForm = () => ({
  heroType: "image",
  name: "",
  slug: "",
  category: MmksiCategory.passenger,
  description: "",
  isActive: true,
  variants: [],
  featureImages: [],
  footnotes: [],
  specs: [],
  seoTitle: "",
  seoDescription: "",
  seoKeywords: "",
  seoCanonical: ""
});
const uid = () => Math.random().toString(36).slice(2);
function MmksiAdmin() {
  const { data: products = [], isLoading } = useMmksiProducts();
  const { data: heroSettings } = useHeroSettings();
  const addProduct = useAddMmksiProduct();
  const updateProduct = useUpdateMmksiProduct();
  const deleteProduct = useDeleteMmksiProduct();
  const reorder = useReorderMmksiProducts();
  const addVariant = useAddMmksiVariant();
  const addColor = useAddMmksiVariantColor();
  const addFeatureImage = useAddMmksiFeatureImage();
  const addFootnote = useAddMmksiFootnote();
  const addSpec = useAddMmksiSpec();
  const setAfterSale = useSetMmksiAfterSaleImage();
  const setSeoMeta = useSetSeoMeta();
  const updateHero = useUpdateHeroSettings();
  const [dialogOpen, setDialogOpen] = reactExports.useState(false);
  const [editingId, setEditingId] = reactExports.useState(null);
  const [form, setForm] = reactExports.useState(defaultForm());
  const [deleteId, setDeleteId] = reactExports.useState(null);
  const { data: variantsData } = useMmksiVariants(editingId ?? void 0);
  const { data: featureImagesData } = useMmksiFeatureImages(
    editingId ?? void 0
  );
  const { data: footnotesData } = useMmksiFootnotes(editingId ?? void 0);
  const [saving, setSaving] = reactExports.useState(false);
  const [catalogHeroId, setCatalogHeroId] = reactExports.useState(
    (heroSettings == null ? void 0 : heroSettings.mmksiCatalogHeroId) ? BigInt(heroSettings.mmksiCatalogHeroId) : void 0
  );
  function openAdd() {
    setEditingId(null);
    setForm(defaultForm());
    setDialogOpen(true);
  }
  function openEdit(id) {
    const p = products.find((x) => x.id === id);
    if (!p) return;
    setEditingId(id);
    setForm({
      heroType: p.heroType === HeroType.video ? "video" : "image",
      heroMediaId: p.heroMediaId ? BigInt(p.heroMediaId) : void 0,
      titleImageId: p.titleImageId ? BigInt(p.titleImageId) : void 0,
      name: p.name,
      slug: p.slug,
      category: p.category,
      description: p.description,
      brochureId: p.brochureId ? BigInt(p.brochureId) : void 0,
      isActive: p.isActive,
      variants: [],
      featureImages: [],
      footnotes: [],
      specs: [],
      seoTitle: "",
      seoDescription: "",
      seoKeywords: "",
      seoCanonical: ""
    });
    setDialogOpen(true);
  }
  reactExports.useEffect(() => {
    if (saving) return;
    if (!editingId || !variantsData) return;
    if (variantsData) {
      setForm((f) => ({
        ...f,
        variants: variantsData.map((v) => ({
          tempId: uid(),
          name: v.name ?? "",
          isPremium: v.isPremium ?? false,
          thumbnailId: v.thumbnailId ? BigInt(v.thumbnailId) : void 0,
          price: v.price ? String(v.price) : "",
          expanded: false,
          colors: []
        }))
      }));
    }
  }, [editingId, variantsData, saving]);
  reactExports.useEffect(() => {
    if (saving) return;
    if (!editingId || !featureImagesData) return;
    if (featureImagesData) {
      setForm((f) => ({
        ...f,
        featureImages: featureImagesData.map((fi) => ({
          tempId: uid(),
          imageId: fi.imageId ? BigInt(fi.imageId) : void 0,
          title: fi.title ?? "",
          description: fi.description ?? ""
        }))
      }));
    }
  }, [editingId, featureImagesData, saving]);
  reactExports.useEffect(() => {
    if (saving) return;
    if (!editingId || !footnotesData) return;
    if (footnotesData) {
      setForm((f) => ({
        ...f,
        footnotes: footnotesData.map((fn) => fn.note ?? "")
      }));
    }
  }, [editingId, footnotesData, saving]);
  function handleNameChange(v) {
    setForm((f) => ({ ...f, name: v, slug: slugify(v) }));
  }
  function addVariantRow() {
    setForm((f) => ({
      ...f,
      variants: [
        ...f.variants,
        {
          tempId: uid(),
          name: "",
          isPremium: false,
          price: "",
          expanded: true,
          colors: []
        }
      ]
    }));
  }
  function updateVariant(tid, patch) {
    setForm((f) => ({
      ...f,
      variants: f.variants.map(
        (v) => v.tempId === tid ? { ...v, ...patch } : v
      )
    }));
  }
  function removeVariant(tid) {
    setForm((f) => ({
      ...f,
      variants: f.variants.filter((v) => v.tempId !== tid)
    }));
  }
  function addColorRow(variantTid) {
    setForm((f) => ({
      ...f,
      variants: f.variants.map(
        (v) => v.tempId === variantTid ? {
          ...v,
          colors: [
            ...v.colors,
            { tempId: uid(), colorName: "", price: "" }
          ]
        } : v
      )
    }));
  }
  function updateColor(variantTid, colorTid, patch) {
    setForm((f) => ({
      ...f,
      variants: f.variants.map(
        (v) => v.tempId === variantTid ? {
          ...v,
          colors: v.colors.map(
            (c) => c.tempId === colorTid ? { ...c, ...patch } : c
          )
        } : v
      )
    }));
  }
  function removeColor(variantTid, colorTid) {
    setForm((f) => ({
      ...f,
      variants: f.variants.map(
        (v) => v.tempId === variantTid ? { ...v, colors: v.colors.filter((c) => c.tempId !== colorTid) } : v
      )
    }));
  }
  function addFeatureRow() {
    setForm((f) => ({
      ...f,
      featureImages: [
        ...f.featureImages,
        { tempId: uid(), title: "", description: "" }
      ]
    }));
  }
  function updateFeatureRow(tid, patch) {
    setForm((f) => ({
      ...f,
      featureImages: f.featureImages.map(
        (fi) => fi.tempId === tid ? { ...fi, ...patch } : fi
      )
    }));
  }
  function removeFeatureRow(tid) {
    setForm((f) => ({
      ...f,
      featureImages: f.featureImages.filter((fi) => fi.tempId !== tid)
    }));
  }
  async function handleSave(isActive) {
    var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k;
    if (!form.name.trim()) {
      ue.error("Nama model wajib diisi");
      return;
    }
    setSaving(true);
    const currentVariants = form.variants;
    const currentFeatureImages = form.featureImages;
    const currentFootnotes = form.footnotes;
    const currentSpecs = form.specs;
    try {
      const nextOrder = BigInt(products.length);
      let productId;
      if (editingId !== null) {
        const res = await updateProduct.mutateAsync({
          id: editingId,
          name: form.name,
          slug: form.slug,
          category: form.category,
          description: form.description,
          heroType: form.heroType === "video" ? HeroType.video : HeroType.image,
          heroMediaId: ((_a = form.heroMediaId) == null ? void 0 : _a.toString()) ?? null,
          titleImageId: ((_b = form.titleImageId) == null ? void 0 : _b.toString()) ?? null,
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
          description: form.description,
          heroType: form.heroType === "video" ? HeroType.video : HeroType.image,
          heroMediaId: ((_d = form.heroMediaId) == null ? void 0 : _d.toString()) ?? null,
          titleImageId: ((_e = form.titleImageId) == null ? void 0 : _e.toString()) ?? null,
          brochureId: ((_f = form.brochureId) == null ? void 0 : _f.toString()) ?? null,
          isActive,
          displayOrder: nextOrder
        });
        productId = res.id;
      }
      if (form.afterSale1Id !== void 0) {
        await setAfterSale.mutateAsync({
          productId,
          imageId: form.afterSale1Id.toString(),
          slot: BigInt(1)
        });
      }
      if (form.afterSale2Id !== void 0) {
        await setAfterSale.mutateAsync({
          productId,
          imageId: form.afterSale2Id.toString(),
          slot: BigInt(2)
        });
      }
      for (let vi = 0; vi < currentVariants.length; vi++) {
        const vf = currentVariants[vi];
        const variant = await addVariant.mutateAsync({
          productId,
          name: vf.name,
          isPremium: vf.isPremium,
          thumbnailId: ((_g = vf.thumbnailId) == null ? void 0 : _g.toString()) ?? null,
          price: BigInt(Math.round(Number(vf.price) || 0)),
          displayOrder: BigInt(vi)
        });
        for (let ci = 0; ci < vf.colors.length; ci++) {
          const cf = vf.colors[ci];
          await addColor.mutateAsync({
            variantId: variant.id,
            colorName: cf.colorName,
            price: BigInt(Math.round(Number(cf.price) || 0)),
            swatchImageId: ((_h = cf.swatchImageId) == null ? void 0 : _h.toString()) ?? null,
            carImageId: ((_i = cf.carImageId) == null ? void 0 : _i.toString()) ?? null
          });
        }
      }
      for (let fi = 0; fi < currentFeatureImages.length; fi++) {
        const fimg = currentFeatureImages[fi];
        await addFeatureImage.mutateAsync({
          productId,
          imageId: ((_j = fimg.imageId) == null ? void 0 : _j.toString()) ?? null,
          title: fimg.title,
          description: fimg.description,
          displayOrder: BigInt(fi)
        });
      }
      for (let i = 0; i < currentFootnotes.length; i++) {
        if (currentFootnotes[i].trim()) {
          await addFootnote.mutateAsync({
            productId,
            note: currentFootnotes[i],
            displayOrder: BigInt(i)
          });
        }
      }
      for (let i = 0; i < currentSpecs.length; i++) {
        const s = currentSpecs[i];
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
          entityType: "mmksi",
          entityId: productId,
          metaTitle: form.seoTitle,
          metaDescription: form.seoDescription,
          metaKeywords: form.seoKeywords,
          ogImageId: ((_k = form.seoOgImageId) == null ? void 0 : _k.toString()) ?? null,
          canonicalUrl: form.seoCanonical
        });
      }
      ue.success(
        isActive ? "Produk berhasil dipublish" : "Produk disimpan sebagai draft"
      );
      setDialogOpen(false);
      setForm(defaultForm());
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
  async function handleSaveHero() {
    if (!heroSettings) return;
    try {
      await updateHero.mutateAsync({
        ...heroSettings,
        mmksiCatalogHeroId: (catalogHeroId == null ? void 0 : catalogHeroId.toString()) ?? void 0
      });
      ue.success("Hero katalog disimpan");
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
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold font-display", children: "Produk Mitsubishi MMKSI" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "Kelola katalog produk Mitsubishi" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          onClick: openAdd,
          className: "bg-[#CC0000] hover:bg-[#aa0000] text-white",
          "data-ocid": "mmksi.add_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 mr-2" }),
            " Tambah Produk"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border p-4 space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-sm uppercase tracking-wide text-muted-foreground", children: "Hero Halaman Katalog /mmksi" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        MediaPicker,
        {
          value: catalogHeroId,
          onChange: (v) => setCatalogHeroId(v),
          accept: "image",
          label: "Pilih Hero Image Katalog"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "button",
          size: "sm",
          onClick: handleSaveHero,
          "data-ocid": "mmksi.save_hero_button",
          children: "Simpan Hero"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-muted/50 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium", children: "Urutan" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium", children: "Nama" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium", children: "Kategori" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium", children: "Status" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium", children: "Aksi" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
        isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "td",
          {
            colSpan: 5,
            className: "text-center py-12 text-muted-foreground",
            children: "Memuat..."
          }
        ) }),
        !isLoading && sorted.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "td",
          {
            colSpan: 5,
            className: "text-center py-12 text-muted-foreground",
            "data-ocid": "mmksi.empty_state",
            children: "Belum ada produk. Klik Tambah Produk untuk memulai."
          }
        ) }),
        sorted.map((p, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "tr",
          {
            className: "border-b border-border hover:bg-muted/30 transition-colors",
            "data-ocid": `mmksi.item.${idx + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => moveUp(idx),
                    disabled: idx === 0,
                    className: "p-1 hover:bg-muted disabled:opacity-30",
                    "data-ocid": `mmksi.move_up.${idx + 1}`,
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
                    "data-ocid": `mmksi.move_down.${idx + 1}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowDown, { className: "w-3 h-3" })
                  }
                )
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-medium", children: p.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: p.category === MmksiCategory.passenger ? "Passenger" : "Commercial" }),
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
                    to: "/admin/mmksi/specs/$vehicleId",
                    params: { vehicleId: String(p.id) },
                    className: "text-xs bg-blue-50 text-blue-600 border border-blue-200 rounded px-2 py-1 hover:bg-blue-100",
                    "data-ocid": `mmksi.spec_button.${idx + 1}`,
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
                    "data-ocid": `mmksi.edit_button.${idx + 1}`,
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
                    "data-ocid": `mmksi.delete_button.${idx + 1}`,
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
        "data-ocid": "mmksi.dialog",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: editingId ? "Edit Produk MMKSI" : "Tambah Produk MMKSI" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Tabs, { defaultValue: "informasi", className: "mt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsList, { className: "flex flex-wrap gap-1 h-auto", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(TabsTrigger, { value: "informasi", children: "Informasi" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TabsTrigger, { value: "varian", children: "Varian & Warna" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TabsTrigger, { value: "gambar", children: "Gambar Fitur" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TabsTrigger, { value: "footnote", children: "Footnote" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TabsTrigger, { value: "spesifikasi", children: "Tabel Spesifikasi" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TabsTrigger, { value: "seo", children: "SEO" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsContent, { value: "informasi", className: "space-y-5 mt-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Tipe Hero" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-2 cursor-pointer", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "input",
                      {
                        type: "radio",
                        checked: form.heroType === "image",
                        onChange: () => setForm((f) => ({ ...f, heroType: "image" }))
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Gambar" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-2 cursor-pointer", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "input",
                      {
                        type: "radio",
                        checked: form.heroType === "video",
                        onChange: () => setForm((f) => ({ ...f, heroType: "video" }))
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Video" })
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { children: [
                  "Hero ",
                  form.heroType === "video" ? "Video" : "Image"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  MediaPicker,
                  {
                    value: form.heroMediaId,
                    onChange: (v) => setForm((f) => ({ ...f, heroMediaId: v })),
                    accept: form.heroType === "video" ? "video" : "image",
                    label: "Pilih Hero Media"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Gambar Judul (putih, sebagai title)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  MediaPicker,
                  {
                    value: form.titleImageId,
                    onChange: (v) => setForm((f) => ({ ...f, titleImageId: v })),
                    accept: "image",
                    label: "Pilih Gambar Judul"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "mmksi-nama", children: "Nama Model" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "mmksi-nama",
                      value: form.name,
                      onChange: (e) => handleNameChange(e.target.value),
                      placeholder: "contoh: Xpander Cross",
                      "data-ocid": "mmksi.name_input"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "mmksi-slug", children: "Slug" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "mmksi-slug",
                      value: form.slug,
                      onChange: (e) => setForm((f) => ({ ...f, slug: e.target.value })),
                      placeholder: "xpander-cross",
                      "data-ocid": "mmksi.slug_input"
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Kategori" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Select,
                  {
                    value: form.category,
                    onValueChange: (v) => setForm((f) => ({ ...f, category: v })),
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "mmksi.category_select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: MmksiCategory.passenger, children: "Passenger" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: MmksiCategory.commercial, children: "Commercial" })
                      ] })
                    ]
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
                    placeholder: "Deskripsi lengkap produk..."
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
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Gambar Purna Jual 1" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    MediaPicker,
                    {
                      value: form.afterSale1Id,
                      onChange: (v) => setForm((f) => ({ ...f, afterSale1Id: v })),
                      accept: "image",
                      label: "Purna Jual 1"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Gambar Purna Jual 2" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    MediaPicker,
                    {
                      value: form.afterSale2Id,
                      onChange: (v) => setForm((f) => ({ ...f, afterSale2Id: v })),
                      accept: "image",
                      label: "Purna Jual 2"
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Switch,
                  {
                    checked: form.isActive,
                    onCheckedChange: (v) => setForm((f) => ({ ...f, isActive: v })),
                    "data-ocid": "mmksi.active_switch"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Aktif / Tampilkan di website" })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsContent, { value: "varian", className: "space-y-4 mt-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold", children: "Varian Produk" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    type: "button",
                    size: "sm",
                    variant: "outline",
                    onClick: addVariantRow,
                    "data-ocid": "mmksi.add_variant_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 mr-1" }),
                      " Tambah Varian"
                    ]
                  }
                )
              ] }),
              form.variants.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm py-8 text-center", children: "Belum ada varian." }),
              form.variants.map((vf, vi) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "border border-border bg-muted/20 p-4 space-y-4",
                  "data-ocid": `mmksi.variant.${vi + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "button",
                        {
                          type: "button",
                          className: "flex items-center gap-2 font-medium text-sm",
                          onClick: () => updateVariant(vf.tempId, { expanded: !vf.expanded }),
                          children: [
                            vf.expanded ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "w-4 h-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-4 h-4" }),
                            "Varian ",
                            vi + 1,
                            ": ",
                            vf.name || "(belum diberi nama)"
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          onClick: () => removeVariant(vf.tempId),
                          className: "text-destructive hover:opacity-80",
                          "data-ocid": `mmksi.delete_variant.${vi + 1}`,
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" })
                        }
                      )
                    ] }),
                    vf.expanded && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Nama Varian" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            Input,
                            {
                              value: vf.name,
                              onChange: (e) => updateVariant(vf.tempId, { name: e.target.value }),
                              placeholder: "Ultimate"
                            }
                          )
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Harga (Rp)" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            Input,
                            {
                              type: "number",
                              value: vf.price,
                              onChange: (e) => updateVariant(vf.tempId, {
                                price: e.target.value
                              }),
                              placeholder: "395000000"
                            }
                          )
                        ] })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "input",
                          {
                            type: "checkbox",
                            id: `premium-${vf.tempId}`,
                            checked: vf.isPremium,
                            onChange: (e) => {
                              const checked = e.target.checked;
                              const patch = {
                                isPremium: checked
                              };
                              if (checked) {
                                const basePrice = Number.parseFloat(vf.price) || 0;
                                patch.price = String(basePrice + 3e7);
                              }
                              updateVariant(vf.tempId, patch);
                            }
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: `premium-${vf.tempId}`, children: "Opsi Premium (tampilkan toggle)" })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Thumbnail Varian" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          MediaPicker,
                          {
                            value: vf.thumbnailId,
                            onChange: (v) => updateVariant(vf.tempId, { thumbnailId: v }),
                            accept: "image",
                            label: "Pilih Thumbnail"
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "font-semibold", children: "Pilihan Warna" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            Button,
                            {
                              type: "button",
                              size: "sm",
                              variant: "outline",
                              onClick: () => addColorRow(vf.tempId),
                              "data-ocid": `mmksi.add_color.${vi + 1}`,
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-3 h-3 mr-1" }),
                                " Tambah Warna"
                              ]
                            }
                          )
                        ] }),
                        vf.colors.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Belum ada pilihan warna." }),
                        vf.colors.map((cf, ci) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "div",
                          {
                            className: "border border-border p-3 space-y-3 bg-background",
                            "data-ocid": `mmksi.color.${vi + 1}.${ci + 1}`,
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-medium text-muted-foreground", children: [
                                  "Warna ",
                                  ci + 1
                                ] }),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  "button",
                                  {
                                    type: "button",
                                    onClick: () => removeColor(vf.tempId, cf.tempId),
                                    className: "text-destructive hover:opacity-80",
                                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3 h-3" })
                                  }
                                )
                              ] }),
                              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Nama Warna" }),
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    Input,
                                    {
                                      value: cf.colorName,
                                      onChange: (e) => updateColor(vf.tempId, cf.tempId, {
                                        colorName: e.target.value
                                      }),
                                      placeholder: "Quartz White Pearl"
                                    }
                                  )
                                ] }),
                                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Harga Warna (Rp)" }),
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    Input,
                                    {
                                      type: "number",
                                      value: cf.price,
                                      onChange: (e) => updateColor(vf.tempId, cf.tempId, {
                                        price: e.target.value
                                      }),
                                      placeholder: "0"
                                    }
                                  )
                                ] })
                              ] }),
                              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Swatch" }),
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    MediaPicker,
                                    {
                                      value: cf.swatchImageId,
                                      onChange: (v) => updateColor(vf.tempId, cf.tempId, {
                                        swatchImageId: v
                                      }),
                                      accept: "image",
                                      label: "Pilih Swatch"
                                    }
                                  )
                                ] }),
                                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Gambar Mobil" }),
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    MediaPicker,
                                    {
                                      value: cf.carImageId,
                                      onChange: (v) => updateColor(vf.tempId, cf.tempId, {
                                        carImageId: v
                                      }),
                                      accept: "image",
                                      label: "Pilih Gambar"
                                    }
                                  )
                                ] })
                              ] })
                            ]
                          },
                          cf.tempId
                        ))
                      ] })
                    ] })
                  ]
                },
                vf.tempId
              ))
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsContent, { value: "gambar", className: "space-y-4 mt-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold", children: "Gambar Fitur" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    type: "button",
                    size: "sm",
                    variant: "outline",
                    onClick: addFeatureRow,
                    "data-ocid": "mmksi.add_feature_image_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 mr-1" }),
                      " Tambah Gambar"
                    ]
                  }
                )
              ] }),
              form.featureImages.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm py-8 text-center", children: "Belum ada gambar fitur." }),
              form.featureImages.map((fi, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "border border-border p-4 space-y-3",
                  "data-ocid": `mmksi.feature_image.${idx + 1}`,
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
                          onClick: () => removeFeatureRow(fi.tempId),
                          className: "text-destructive hover:opacity-80",
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" })
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      MediaPicker,
                      {
                        value: fi.imageId,
                        onChange: (v) => updateFeatureRow(fi.tempId, { imageId: v }),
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
                            value: fi.title,
                            onChange: (e) => updateFeatureRow(fi.tempId, { title: e.target.value }),
                            placeholder: "Judul fitur"
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Deskripsi" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Input,
                          {
                            value: fi.description,
                            onChange: (e) => updateFeatureRow(fi.tempId, {
                              description: e.target.value
                            }),
                            placeholder: "Deskripsi singkat"
                          }
                        )
                      ] })
                    ] })
                  ]
                },
                fi.tempId
              ))
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsContent, { value: "footnote", className: "space-y-4 mt-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold", children: "Catatan Kaki (Footnote)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    type: "button",
                    size: "sm",
                    variant: "outline",
                    onClick: () => setForm((f) => ({ ...f, footnotes: [...f.footnotes, ""] })),
                    "data-ocid": "mmksi.add_footnote_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 mr-1" }),
                      " Tambah Catatan"
                    ]
                  }
                )
              ] }),
              form.footnotes.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm py-8 text-center", children: "Belum ada catatan kaki." }),
              form.footnotes.map((fn, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex gap-2 items-center",
                  "data-ocid": `mmksi.footnote.${idx + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        value: fn,
                        onChange: (e) => {
                          const next = [...form.footnotes];
                          next[idx] = e.target.value;
                          setForm((f) => ({ ...f, footnotes: next }));
                        },
                        placeholder: `* Catatan ${idx + 1}`
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => setForm((f) => ({
                          ...f,
                          footnotes: f.footnotes.filter((_, i) => i !== idx)
                        })),
                        className: "text-destructive hover:opacity-80 shrink-0",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" })
                      }
                    )
                  ]
                },
                `fn-${idx}-${fn.slice(0, 10)}`
              ))
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "spesifikasi", className: "mt-4", children: editingId ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center gap-4 py-12 text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-muted-foreground text-sm", children: "Tabel spesifikasi dikelola di halaman terpisah agar lebih mudah dan detail." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: "/admin/mmksi/specs/$vehicleId",
                  params: { vehicleId: String(editingId) },
                  className: "inline-flex items-center gap-2 bg-[#CC0000] hover:bg-[#aa0000] text-white text-sm font-medium px-5 py-2.5 rounded transition-colors",
                  "data-ocid": "mmksi.spec_editor_link",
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
                      "data-ocid": "mmksi.seo_title_input"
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
                      "data-ocid": "mmksi.seo_canonical_input"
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
                    "data-ocid": "mmksi.seo_description_input"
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
                    "data-ocid": "mmksi.seo_keywords_input"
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
                "data-ocid": "mmksi.cancel_button",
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
                "data-ocid": "mmksi.draft_button",
                children: "Simpan Draft"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                onClick: () => handleSave(true),
                disabled: saving,
                className: "bg-[#CC0000] hover:bg-[#aa0000] text-white",
                "data-ocid": "mmksi.publish_button",
                children: saving ? "Menyimpan..." : "Publish"
              }
            )
          ] })
        ]
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: deleteId !== null, onOpenChange: () => setDeleteId(null), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { "data-ocid": "mmksi.delete_dialog", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: "Hapus Produk?" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Produk ini akan dihapus secara permanen." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { className: "gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            variant: "outline",
            onClick: () => setDeleteId(null),
            "data-ocid": "mmksi.delete_cancel_button",
            children: "Batal"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            variant: "destructive",
            onClick: handleDelete,
            "data-ocid": "mmksi.delete_confirm_button",
            children: "Hapus"
          }
        )
      ] })
    ] }) })
  ] });
}
export {
  MmksiAdmin as default
};
