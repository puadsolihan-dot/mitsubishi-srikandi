import MediaPicker from "@/components/ui/MediaPicker";
import RichTextEditor from "@/components/ui/RichTextEditor";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  HeroType,
  MmksiCategory,
  useAddMmksiFeatureImage,
  useAddMmksiFootnote,
  useAddMmksiProduct,
  useAddMmksiSpec,
  useAddMmksiVariant,
  useAddMmksiVariantColor,
  useDeleteMmksiProduct,
  useHeroSettings,
  useMmksiFeatureImages,
  useMmksiFootnotes,
  useMmksiProducts,
  useMmksiVariants,
  useReorderMmksiProducts,
  useSetMmksiAfterSaleImage,
  useSetSeoMeta,
  useUpdateHeroSettings,
  useUpdateMmksiProduct,
} from "@/hooks/useBackend";
import { slugify } from "@/utils/formatters";
import { Link } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowUp,
  ChevronDown,
  ChevronUp,
  Pencil,
  Plus,
  Trash2,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

interface ColorForm {
  tempId: string;
  colorName: string;
  price: string;
  swatchImageId?: bigint;
  carImageId?: bigint;
}

interface VariantForm {
  tempId: string;
  name: string;
  isPremium: boolean;
  thumbnailId?: bigint;
  price: string;
  expanded: boolean;
  colors: ColorForm[];
}

interface FeatureImageForm {
  tempId: string;
  imageId?: bigint;
  title: string;
  description: string;
}

interface SpecRow {
  tempId: string;
  key: string;
  value: string;
}

interface ProductFormState {
  heroType: "image" | "video";
  heroMediaId?: bigint;
  titleImageId?: bigint;
  name: string;
  slug: string;
  category: MmksiCategory;
  description: string;
  brochureId?: bigint;
  afterSale1Id?: bigint;
  afterSale2Id?: bigint;
  isActive: boolean;
  variants: VariantForm[];
  featureImages: FeatureImageForm[];
  footnotes: string[];
  specs: SpecRow[];
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
  seoCanonical: string;
  seoOgImageId?: bigint;
}

const defaultForm = (): ProductFormState => ({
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
  seoCanonical: "",
});

const uid = () => Math.random().toString(36).slice(2);

export default function MmksiAdmin() {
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

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<bigint | null>(null);
  const [form, setForm] = useState<ProductFormState>(defaultForm());
  const [deleteId, setDeleteId] = useState<bigint | null>(null);

  const { data: variantsData } = useMmksiVariants(editingId ?? undefined);
  const { data: featureImagesData } = useMmksiFeatureImages(
    editingId ?? undefined,
  );
  const { data: footnotesData } = useMmksiFootnotes(editingId ?? undefined);
  const [saving, setSaving] = useState(false);
  const [catalogHeroId, setCatalogHeroId] = useState<bigint | undefined>(
    heroSettings?.mmksiCatalogHeroId
      ? BigInt(heroSettings.mmksiCatalogHeroId)
      : undefined,
  );

  function openAdd() {
    setEditingId(null);
    setForm(defaultForm());
    setDialogOpen(true);
  }

  function openEdit(id: bigint) {
    const p = products.find((x) => x.id === id);
    if (!p) return;
    setEditingId(id);
    setForm({
      heroType: p.heroType === HeroType.video ? "video" : "image",
      heroMediaId: p.heroMediaId ? BigInt(p.heroMediaId) : undefined,
      titleImageId: p.titleImageId ? BigInt(p.titleImageId) : undefined,
      name: p.name,
      slug: p.slug,
      category: p.category,
      description: p.description,
      brochureId: p.brochureId ? BigInt(p.brochureId) : undefined,
      isActive: p.isActive,
      variants: [],
      featureImages: [],
      footnotes: [],
      specs: [],
      seoTitle: "",
      seoDescription: "",
      seoKeywords: "",
      seoCanonical: "",
    });
    setDialogOpen(true);
  }

  useEffect(() => {
    if (saving) return;
    if (!editingId || !variantsData) return;
    if (variantsData) {
      setForm((f) => ({
        ...f,
        variants: variantsData.map((v) => ({
          tempId: uid(),
          name: v.name ?? "",
          isPremium: v.isPremium ?? false,
          thumbnailId: v.thumbnailId ? BigInt(v.thumbnailId) : undefined,
          price: v.price ? String(v.price) : "",
          expanded: false,
          colors: [],
        })),
      }));
    }
  }, [editingId, variantsData, saving]);

  useEffect(() => {
    if (saving) return;
    if (!editingId || !featureImagesData) return;
    if (featureImagesData) {
      setForm((f) => ({
        ...f,
        featureImages: featureImagesData.map((fi) => ({
          tempId: uid(),
          imageId: fi.imageId ? BigInt(fi.imageId) : undefined,
          title: fi.title ?? "",
          description: fi.description ?? "",
        })),
      }));
    }
  }, [editingId, featureImagesData, saving]);

  useEffect(() => {
    if (saving) return;
    if (!editingId || !footnotesData) return;
    if (footnotesData) {
      setForm((f) => ({
        ...f,
        footnotes: footnotesData.map((fn) => fn.note ?? ""),
      }));
    }
  }, [editingId, footnotesData, saving]);

  function handleNameChange(v: string) {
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
          colors: [],
        },
      ],
    }));
  }

  function updateVariant(tid: string, patch: Partial<VariantForm>) {
    setForm((f) => ({
      ...f,
      variants: f.variants.map((v) =>
        v.tempId === tid ? { ...v, ...patch } : v,
      ),
    }));
  }

  function removeVariant(tid: string) {
    setForm((f) => ({
      ...f,
      variants: f.variants.filter((v) => v.tempId !== tid),
    }));
  }

  function addColorRow(variantTid: string) {
    setForm((f) => ({
      ...f,
      variants: f.variants.map((v) =>
        v.tempId === variantTid
          ? {
              ...v,
              colors: [
                ...v.colors,
                { tempId: uid(), colorName: "", price: "" },
              ],
            }
          : v,
      ),
    }));
  }

  function updateColor(
    variantTid: string,
    colorTid: string,
    patch: Partial<ColorForm>,
  ) {
    setForm((f) => ({
      ...f,
      variants: f.variants.map((v) =>
        v.tempId === variantTid
          ? {
              ...v,
              colors: v.colors.map((c) =>
                c.tempId === colorTid ? { ...c, ...patch } : c,
              ),
            }
          : v,
      ),
    }));
  }

  function removeColor(variantTid: string, colorTid: string) {
    setForm((f) => ({
      ...f,
      variants: f.variants.map((v) =>
        v.tempId === variantTid
          ? { ...v, colors: v.colors.filter((c) => c.tempId !== colorTid) }
          : v,
      ),
    }));
  }

  function addFeatureRow() {
    setForm((f) => ({
      ...f,
      featureImages: [
        ...f.featureImages,
        { tempId: uid(), title: "", description: "" },
      ],
    }));
  }

  function updateFeatureRow(tid: string, patch: Partial<FeatureImageForm>) {
    setForm((f) => ({
      ...f,
      featureImages: f.featureImages.map((fi) =>
        fi.tempId === tid ? { ...fi, ...patch } : fi,
      ),
    }));
  }

  function removeFeatureRow(tid: string) {
    setForm((f) => ({
      ...f,
      featureImages: f.featureImages.filter((fi) => fi.tempId !== tid),
    }));
  }

  async function handleSave(isActive: boolean) {
    if (!form.name.trim()) {
      toast.error("Nama model wajib diisi");
      return;
    }
    setSaving(true);
    const currentVariants = form.variants;
    const currentFeatureImages = form.featureImages;
    const currentFootnotes = form.footnotes;
    const currentSpecs = form.specs;
    try {
      const nextOrder = BigInt(products.length);
      let productId: bigint;

      if (editingId !== null) {
        const res = await updateProduct.mutateAsync({
          id: editingId,
          name: form.name,
          slug: form.slug,
          category: form.category,
          description: form.description,
          heroType: form.heroType === "video" ? HeroType.video : HeroType.image,
          heroMediaId: form.heroMediaId?.toString() ?? null,
          titleImageId: form.titleImageId?.toString() ?? null,
          brochureId: form.brochureId?.toString() ?? null,
          isActive,
          displayOrder: nextOrder,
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
          heroMediaId: form.heroMediaId?.toString() ?? null,
          titleImageId: form.titleImageId?.toString() ?? null,
          brochureId: form.brochureId?.toString() ?? null,
          isActive,
          displayOrder: nextOrder,
        });
        productId = res.id;
      }

      if (form.afterSale1Id !== undefined) {
        await setAfterSale.mutateAsync({
          productId,
          imageId: form.afterSale1Id.toString(),
          slot: BigInt(1),
        });
      }
      if (form.afterSale2Id !== undefined) {
        await setAfterSale.mutateAsync({
          productId,
          imageId: form.afterSale2Id.toString(),
          slot: BigInt(2),
        });
      }

      for (let vi = 0; vi < currentVariants.length; vi++) {
        const vf = currentVariants[vi];
        const variant = await addVariant.mutateAsync({
          productId,
          name: vf.name,
          isPremium: vf.isPremium,
          thumbnailId: vf.thumbnailId?.toString() ?? null,
          price: BigInt(Math.round(Number(vf.price) || 0)),
          displayOrder: BigInt(vi),
        });
        for (let ci = 0; ci < vf.colors.length; ci++) {
          const cf = vf.colors[ci];
          await addColor.mutateAsync({
            variantId: variant.id,
            colorName: cf.colorName,
            price: BigInt(Math.round(Number(cf.price) || 0)),
            swatchImageId: cf.swatchImageId?.toString() ?? null,
            carImageId: cf.carImageId?.toString() ?? null,
          });
        }
      }

      for (let fi = 0; fi < currentFeatureImages.length; fi++) {
        const fimg = currentFeatureImages[fi];
        await addFeatureImage.mutateAsync({
          productId,
          imageId: fimg.imageId?.toString() ?? null,
          title: fimg.title,
          description: fimg.description,
          displayOrder: BigInt(fi),
        });
      }

      for (let i = 0; i < currentFootnotes.length; i++) {
        if (currentFootnotes[i].trim()) {
          await addFootnote.mutateAsync({
            productId,
            note: currentFootnotes[i],
            displayOrder: BigInt(i),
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
            displayOrder: BigInt(i),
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
          ogImageId: form.seoOgImageId?.toString() ?? null,
          canonicalUrl: form.seoCanonical,
        });
      }

      toast.success(
        isActive
          ? "Produk berhasil dipublish"
          : "Produk disimpan sebagai draft",
      );
      setDialogOpen(false);
      setForm(defaultForm());
    } catch (e) {
      toast.error(`Gagal menyimpan: ${e instanceof Error ? e.message : e}`);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!deleteId) return;
    try {
      await deleteProduct.mutateAsync(deleteId);
      toast.success("Produk berhasil dihapus");
    } catch {
      toast.error("Gagal menghapus produk");
    } finally {
      setDeleteId(null);
    }
  }

  async function handleSaveHero() {
    if (!heroSettings) return;
    try {
      await updateHero.mutateAsync({
        ...heroSettings,
        mmksiCatalogHeroId: catalogHeroId?.toString() ?? undefined,
      });
      toast.success("Hero katalog disimpan");
    } catch {
      toast.error("Gagal menyimpan hero");
    }
  }

  async function moveUp(idx: number) {
    const sorted = [...products].sort(
      (a, b) => Number(a.displayOrder) - Number(b.displayOrder),
    );
    if (idx === 0) return;
    const ids = sorted.map((p) => p.id);
    [ids[idx - 1], ids[idx]] = [ids[idx], ids[idx - 1]];
    await reorder.mutateAsync(ids);
  }

  async function moveDown(idx: number) {
    const sorted = [...products].sort(
      (a, b) => Number(a.displayOrder) - Number(b.displayOrder),
    );
    if (idx >= sorted.length - 1) return;
    const ids = sorted.map((p) => p.id);
    [ids[idx], ids[idx + 1]] = [ids[idx + 1], ids[idx]];
    await reorder.mutateAsync(ids);
  }

  const sorted = [...products].sort(
    (a, b) => Number(a.displayOrder) - Number(b.displayOrder),
  );

  return (
    <div className="container mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold font-display">
            Produk Mitsubishi MMKSI
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            Kelola katalog produk Mitsubishi
          </p>
        </div>
        <Button
          onClick={openAdd}
          className="bg-[#CC0000] hover:bg-[#aa0000] text-white"
          data-ocid="mmksi.add_button"
        >
          <Plus className="w-4 h-4 mr-2" /> Tambah Produk
        </Button>
      </div>

      {/* Hero Catalog Setting */}
      <div className="bg-card border border-border p-4 space-y-3">
        <h2 className="font-semibold text-sm uppercase tracking-wide text-muted-foreground">
          Hero Halaman Katalog /mmksi
        </h2>
        <MediaPicker
          value={catalogHeroId}
          onChange={(v) => setCatalogHeroId(v)}
          accept="image"
          label="Pilih Hero Image Katalog"
        />
        <Button
          type="button"
          size="sm"
          onClick={handleSaveHero}
          data-ocid="mmksi.save_hero_button"
        >
          Simpan Hero
        </Button>
      </div>

      {/* Products Table */}
      <div className="bg-card border border-border overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 border-b border-border">
            <tr>
              <th className="text-left px-4 py-3 font-medium">Urutan</th>
              <th className="text-left px-4 py-3 font-medium">Nama</th>
              <th className="text-left px-4 py-3 font-medium">Kategori</th>
              <th className="text-left px-4 py-3 font-medium">Status</th>
              <th className="text-left px-4 py-3 font-medium">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {isLoading && (
              <tr>
                <td
                  colSpan={5}
                  className="text-center py-12 text-muted-foreground"
                >
                  Memuat...
                </td>
              </tr>
            )}
            {!isLoading && sorted.length === 0 && (
              <tr>
                <td
                  colSpan={5}
                  className="text-center py-12 text-muted-foreground"
                  data-ocid="mmksi.empty_state"
                >
                  Belum ada produk. Klik Tambah Produk untuk memulai.
                </td>
              </tr>
            )}
            {sorted.map((p, idx) => (
              <tr
                key={p.id.toString()}
                className="border-b border-border hover:bg-muted/30 transition-colors"
                data-ocid={`mmksi.item.${idx + 1}`}
              >
                <td className="px-4 py-3">
                  <div className="flex gap-1">
                    <button
                      type="button"
                      onClick={() => moveUp(idx)}
                      disabled={idx === 0}
                      className="p-1 hover:bg-muted disabled:opacity-30"
                      data-ocid={`mmksi.move_up.${idx + 1}`}
                    >
                      <ArrowUp className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveDown(idx)}
                      disabled={idx === sorted.length - 1}
                      className="p-1 hover:bg-muted disabled:opacity-30"
                      data-ocid={`mmksi.move_down.${idx + 1}`}
                    >
                      <ArrowDown className="w-3 h-3" />
                    </button>
                  </div>
                </td>
                <td className="px-4 py-3 font-medium">{p.name}</td>
                <td className="px-4 py-3">
                  {p.category === MmksiCategory.passenger
                    ? "Passenger"
                    : "Commercial"}
                </td>
                <td className="px-4 py-3">
                  <Badge
                    variant={p.isActive ? "default" : "secondary"}
                    className={p.isActive ? "bg-green-600 text-white" : ""}
                  >
                    {p.isActive ? "Aktif" : "Draft"}
                  </Badge>
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-2 flex-wrap">
                    <Link
                      to="/admin/mmksi/specs/$vehicleId"
                      params={{ vehicleId: String(p.id) }}
                      className="text-xs bg-blue-50 text-blue-600 border border-blue-200 rounded px-2 py-1 hover:bg-blue-100"
                      data-ocid={`mmksi.spec_button.${idx + 1}`}
                    >
                      Spesifikasi
                    </Link>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => openEdit(p.id)}
                      data-ocid={`mmksi.edit_button.${idx + 1}`}
                    >
                      <Pencil className="w-3 h-3" />
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="destructive"
                      onClick={() => setDeleteId(p.id)}
                      data-ocid={`mmksi.delete_button.${idx + 1}`}
                    >
                      <Trash2 className="w-3 h-3" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add/Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent
          className="w-full md:max-w-5xl max-h-[90vh] overflow-y-auto"
          data-ocid="mmksi.dialog"
        >
          <DialogHeader>
            <DialogTitle>
              {editingId ? "Edit Produk MMKSI" : "Tambah Produk MMKSI"}
            </DialogTitle>
          </DialogHeader>

          <Tabs defaultValue="informasi" className="mt-2">
            <TabsList className="flex flex-wrap gap-1 h-auto">
              <TabsTrigger value="informasi">Informasi</TabsTrigger>
              <TabsTrigger value="varian">Varian &amp; Warna</TabsTrigger>
              <TabsTrigger value="gambar">Gambar Fitur</TabsTrigger>
              <TabsTrigger value="footnote">Footnote</TabsTrigger>
              <TabsTrigger value="spesifikasi">Tabel Spesifikasi</TabsTrigger>
              <TabsTrigger value="seo">SEO</TabsTrigger>
            </TabsList>

            {/* TAB INFORMASI */}
            <TabsContent value="informasi" className="space-y-5 mt-4">
              <div className="space-y-2">
                <Label>Tipe Hero</Label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      checked={form.heroType === "image"}
                      onChange={() =>
                        setForm((f) => ({ ...f, heroType: "image" }))
                      }
                    />
                    <span>Gambar</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      checked={form.heroType === "video"}
                      onChange={() =>
                        setForm((f) => ({ ...f, heroType: "video" }))
                      }
                    />
                    <span>Video</span>
                  </label>
                </div>
              </div>
              <div className="space-y-2">
                <Label>
                  Hero {form.heroType === "video" ? "Video" : "Image"}
                </Label>
                <MediaPicker
                  value={form.heroMediaId}
                  onChange={(v) => setForm((f) => ({ ...f, heroMediaId: v }))}
                  accept={form.heroType === "video" ? "video" : "image"}
                  label="Pilih Hero Media"
                />
              </div>
              <div className="space-y-2">
                <Label>Gambar Judul (putih, sebagai title)</Label>
                <MediaPicker
                  value={form.titleImageId}
                  onChange={(v) => setForm((f) => ({ ...f, titleImageId: v }))}
                  accept="image"
                  label="Pilih Gambar Judul"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="mmksi-nama">Nama Model</Label>
                  <Input
                    id="mmksi-nama"
                    value={form.name}
                    onChange={(e) => handleNameChange(e.target.value)}
                    placeholder="contoh: Xpander Cross"
                    data-ocid="mmksi.name_input"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="mmksi-slug">Slug</Label>
                  <Input
                    id="mmksi-slug"
                    value={form.slug}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, slug: e.target.value }))
                    }
                    placeholder="xpander-cross"
                    data-ocid="mmksi.slug_input"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Kategori</Label>
                <Select
                  value={form.category}
                  onValueChange={(v) =>
                    setForm((f) => ({ ...f, category: v as MmksiCategory }))
                  }
                >
                  <SelectTrigger data-ocid="mmksi.category_select">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value={MmksiCategory.passenger}>
                      Passenger
                    </SelectItem>
                    <SelectItem value={MmksiCategory.commercial}>
                      Commercial
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Deskripsi Produk</Label>
                <RichTextEditor
                  value={form.description}
                  onChange={(v) => setForm((f) => ({ ...f, description: v }))}
                  placeholder="Deskripsi lengkap produk..."
                />
              </div>
              <div className="space-y-2">
                <Label>Brosur PDF</Label>
                <MediaPicker
                  value={form.brochureId}
                  onChange={(v) => setForm((f) => ({ ...f, brochureId: v }))}
                  accept="pdf"
                  label="Pilih Brosur PDF"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Gambar Purna Jual 1</Label>
                  <MediaPicker
                    value={form.afterSale1Id}
                    onChange={(v) =>
                      setForm((f) => ({ ...f, afterSale1Id: v }))
                    }
                    accept="image"
                    label="Purna Jual 1"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Gambar Purna Jual 2</Label>
                  <MediaPicker
                    value={form.afterSale2Id}
                    onChange={(v) =>
                      setForm((f) => ({ ...f, afterSale2Id: v }))
                    }
                    accept="image"
                    label="Purna Jual 2"
                  />
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Switch
                  checked={form.isActive}
                  onCheckedChange={(v) =>
                    setForm((f) => ({ ...f, isActive: v }))
                  }
                  data-ocid="mmksi.active_switch"
                />
                <Label>Aktif / Tampilkan di website</Label>
              </div>
            </TabsContent>

            {/* TAB VARIAN & WARNA */}
            <TabsContent value="varian" className="space-y-4 mt-4">
              <div className="flex justify-between items-center">
                <h3 className="font-semibold">Varian Produk</h3>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={addVariantRow}
                  data-ocid="mmksi.add_variant_button"
                >
                  <Plus className="w-4 h-4 mr-1" /> Tambah Varian
                </Button>
              </div>
              {form.variants.length === 0 && (
                <p className="text-muted-foreground text-sm py-8 text-center">
                  Belum ada varian.
                </p>
              )}
              {form.variants.map((vf, vi) => (
                <div
                  key={vf.tempId}
                  className="border border-border bg-muted/20 p-4 space-y-4"
                  data-ocid={`mmksi.variant.${vi + 1}`}
                >
                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      className="flex items-center gap-2 font-medium text-sm"
                      onClick={() =>
                        updateVariant(vf.tempId, { expanded: !vf.expanded })
                      }
                    >
                      {vf.expanded ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                      Varian {vi + 1}: {vf.name || "(belum diberi nama)"}
                    </button>
                    <button
                      type="button"
                      onClick={() => removeVariant(vf.tempId)}
                      className="text-destructive hover:opacity-80"
                      data-ocid={`mmksi.delete_variant.${vi + 1}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  {vf.expanded && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label>Nama Varian</Label>
                          <Input
                            value={vf.name}
                            onChange={(e) =>
                              updateVariant(vf.tempId, { name: e.target.value })
                            }
                            placeholder="Ultimate"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Harga (Rp)</Label>
                          <Input
                            type="number"
                            value={vf.price}
                            onChange={(e) =>
                              updateVariant(vf.tempId, {
                                price: e.target.value,
                              })
                            }
                            placeholder="395000000"
                          />
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          id={`premium-${vf.tempId}`}
                          checked={vf.isPremium}
                          onChange={(e) => {
                            const checked = e.target.checked;
                            const patch: Partial<VariantForm> = {
                              isPremium: checked,
                            };
                            if (checked) {
                              const basePrice =
                                Number.parseFloat(vf.price) || 0;
                              patch.price = String(basePrice + 30000000);
                            }
                            updateVariant(vf.tempId, patch);
                          }}
                        />
                        <Label htmlFor={`premium-${vf.tempId}`}>
                          Opsi Premium (tampilkan toggle)
                        </Label>
                      </div>
                      <div className="space-y-2">
                        <Label>Thumbnail Varian</Label>
                        <MediaPicker
                          value={vf.thumbnailId}
                          onChange={(v) =>
                            updateVariant(vf.tempId, { thumbnailId: v })
                          }
                          accept="image"
                          label="Pilih Thumbnail"
                        />
                      </div>
                      {/* Colors */}
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <Label className="font-semibold">Pilihan Warna</Label>
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            onClick={() => addColorRow(vf.tempId)}
                            data-ocid={`mmksi.add_color.${vi + 1}`}
                          >
                            <Plus className="w-3 h-3 mr-1" /> Tambah Warna
                          </Button>
                        </div>
                        {vf.colors.length === 0 && (
                          <p className="text-xs text-muted-foreground">
                            Belum ada pilihan warna.
                          </p>
                        )}
                        {vf.colors.map((cf, ci) => (
                          <div
                            key={cf.tempId}
                            className="border border-border p-3 space-y-3 bg-background"
                            data-ocid={`mmksi.color.${vi + 1}.${ci + 1}`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-medium text-muted-foreground">
                                Warna {ci + 1}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  removeColor(vf.tempId, cf.tempId)
                                }
                                className="text-destructive hover:opacity-80"
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                              <div className="space-y-1">
                                <Label className="text-xs">Nama Warna</Label>
                                <Input
                                  value={cf.colorName}
                                  onChange={(e) =>
                                    updateColor(vf.tempId, cf.tempId, {
                                      colorName: e.target.value,
                                    })
                                  }
                                  placeholder="Quartz White Pearl"
                                />
                              </div>
                              <div className="space-y-1">
                                <Label className="text-xs">
                                  Harga Warna (Rp)
                                </Label>
                                <Input
                                  type="number"
                                  value={cf.price}
                                  onChange={(e) =>
                                    updateColor(vf.tempId, cf.tempId, {
                                      price: e.target.value,
                                    })
                                  }
                                  placeholder="0"
                                />
                              </div>
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                              <div className="space-y-1">
                                <Label className="text-xs">Swatch</Label>
                                <MediaPicker
                                  value={cf.swatchImageId}
                                  onChange={(v) =>
                                    updateColor(vf.tempId, cf.tempId, {
                                      swatchImageId: v,
                                    })
                                  }
                                  accept="image"
                                  label="Pilih Swatch"
                                />
                              </div>
                              <div className="space-y-1">
                                <Label className="text-xs">Gambar Mobil</Label>
                                <MediaPicker
                                  value={cf.carImageId}
                                  onChange={(v) =>
                                    updateColor(vf.tempId, cf.tempId, {
                                      carImageId: v,
                                    })
                                  }
                                  accept="image"
                                  label="Pilih Gambar"
                                />
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </TabsContent>

            {/* TAB GAMBAR FITUR */}
            <TabsContent value="gambar" className="space-y-4 mt-4">
              <div className="flex justify-between items-center">
                <h3 className="font-semibold">Gambar Fitur</h3>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={addFeatureRow}
                  data-ocid="mmksi.add_feature_image_button"
                >
                  <Plus className="w-4 h-4 mr-1" /> Tambah Gambar
                </Button>
              </div>
              {form.featureImages.length === 0 && (
                <p className="text-muted-foreground text-sm py-8 text-center">
                  Belum ada gambar fitur.
                </p>
              )}
              {form.featureImages.map((fi, idx) => (
                <div
                  key={fi.tempId}
                  className="border border-border p-4 space-y-3"
                  data-ocid={`mmksi.feature_image.${idx + 1}`}
                >
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">
                      Gambar {idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeFeatureRow(fi.tempId)}
                      className="text-destructive hover:opacity-80"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <MediaPicker
                    value={fi.imageId}
                    onChange={(v) =>
                      updateFeatureRow(fi.tempId, { imageId: v })
                    }
                    accept="image"
                    label="Pilih Gambar"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <Label className="text-xs">Judul</Label>
                      <Input
                        value={fi.title}
                        onChange={(e) =>
                          updateFeatureRow(fi.tempId, { title: e.target.value })
                        }
                        placeholder="Judul fitur"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-xs">Deskripsi</Label>
                      <Input
                        value={fi.description}
                        onChange={(e) =>
                          updateFeatureRow(fi.tempId, {
                            description: e.target.value,
                          })
                        }
                        placeholder="Deskripsi singkat"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </TabsContent>

            {/* TAB FOOTNOTE */}
            <TabsContent value="footnote" className="space-y-4 mt-4">
              <div className="flex justify-between items-center">
                <h3 className="font-semibold">Catatan Kaki (Footnote)</h3>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() =>
                    setForm((f) => ({ ...f, footnotes: [...f.footnotes, ""] }))
                  }
                  data-ocid="mmksi.add_footnote_button"
                >
                  <Plus className="w-4 h-4 mr-1" /> Tambah Catatan
                </Button>
              </div>
              {form.footnotes.length === 0 && (
                <p className="text-muted-foreground text-sm py-8 text-center">
                  Belum ada catatan kaki.
                </p>
              )}
              {form.footnotes.map((fn, idx) => (
                <div
                  key={`fn-${idx}-${fn.slice(0, 10)}`}
                  className="flex gap-2 items-center"
                  data-ocid={`mmksi.footnote.${idx + 1}`}
                >
                  <Input
                    value={fn}
                    onChange={(e) => {
                      const next = [...form.footnotes];
                      next[idx] = e.target.value;
                      setForm((f) => ({ ...f, footnotes: next }));
                    }}
                    placeholder={`* Catatan ${idx + 1}`}
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setForm((f) => ({
                        ...f,
                        footnotes: f.footnotes.filter((_, i) => i !== idx),
                      }))
                    }
                    className="text-destructive hover:opacity-80 shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </TabsContent>

            {/* TAB TABEL SPESIFIKASI */}
            <TabsContent value="spesifikasi" className="mt-4">
              {editingId ? (
                <div className="flex flex-col items-center justify-center gap-4 py-12 text-center">
                  <div className="text-muted-foreground text-sm">
                    Tabel spesifikasi dikelola di halaman terpisah agar lebih
                    mudah dan detail.
                  </div>
                  <Link
                    to="/admin/mmksi/specs/$vehicleId"
                    params={{ vehicleId: String(editingId) }}
                    className="inline-flex items-center gap-2 bg-[#CC0000] hover:bg-[#aa0000] text-white text-sm font-medium px-5 py-2.5 rounded transition-colors"
                    data-ocid="mmksi.spec_editor_link"
                  >
                    Klik untuk mengedit tabel spesifikasi kendaraan ini
                  </Link>
                  <p className="text-xs text-muted-foreground">
                    Halaman editor spesifikasi akan terbuka di tab yang sama.
                    Kembali ke halaman ini untuk lanjut mengedit produk.
                  </p>
                </div>
              ) : (
                <div className="flex items-center justify-center py-12">
                  <p className="text-muted-foreground text-sm text-center">
                    Simpan produk terlebih dahulu sebelum mengatur tabel
                    spesifikasi.
                  </p>
                </div>
              )}
            </TabsContent>

            {/* TAB SEO */}
            <TabsContent value="seo" className="space-y-4 mt-4">
              <h3 className="font-semibold">Pengaturan SEO</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Meta Title</Label>
                  <Input
                    value={form.seoTitle}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, seoTitle: e.target.value }))
                    }
                    placeholder="SEO title"
                    data-ocid="mmksi.seo_title_input"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Canonical URL</Label>
                  <Input
                    value={form.seoCanonical}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, seoCanonical: e.target.value }))
                    }
                    placeholder="https://"
                    data-ocid="mmksi.seo_canonical_input"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Meta Description</Label>
                <textarea
                  value={form.seoDescription}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, seoDescription: e.target.value }))
                  }
                  rows={3}
                  className="w-full border border-input bg-background px-3 py-2 text-sm"
                  placeholder="Deskripsi SEO"
                  data-ocid="mmksi.seo_description_input"
                />
              </div>
              <div className="space-y-2">
                <Label>Meta Keywords</Label>
                <Input
                  value={form.seoKeywords}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, seoKeywords: e.target.value }))
                  }
                  placeholder="keyword1, keyword2"
                  data-ocid="mmksi.seo_keywords_input"
                />
              </div>
              <div className="space-y-2">
                <Label>OG Image</Label>
                <MediaPicker
                  value={form.seoOgImageId}
                  onChange={(v) => setForm((f) => ({ ...f, seoOgImageId: v }))}
                  accept="image"
                  label="Pilih OG Image"
                />
              </div>
            </TabsContent>
          </Tabs>

          <DialogFooter className="gap-2 flex-wrap mt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setDialogOpen(false)}
              data-ocid="mmksi.cancel_button"
            >
              Batal
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={() => handleSave(false)}
              disabled={saving}
              data-ocid="mmksi.draft_button"
            >
              Simpan Draft
            </Button>
            <Button
              type="button"
              onClick={() => handleSave(true)}
              disabled={saving}
              className="bg-[#CC0000] hover:bg-[#aa0000] text-white"
              data-ocid="mmksi.publish_button"
            >
              {saving ? "Menyimpan..." : "Publish"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <Dialog open={deleteId !== null} onOpenChange={() => setDeleteId(null)}>
        <DialogContent data-ocid="mmksi.delete_dialog">
          <DialogHeader>
            <DialogTitle>Hapus Produk?</DialogTitle>
          </DialogHeader>
          <p className="text-muted-foreground text-sm">
            Produk ini akan dihapus secara permanen.
          </p>
          <DialogFooter className="gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setDeleteId(null)}
              data-ocid="mmksi.delete_cancel_button"
            >
              Batal
            </Button>
            <Button
              type="button"
              variant="destructive"
              onClick={handleDelete}
              data-ocid="mmksi.delete_confirm_button"
            >
              Hapus
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
