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
  FusoCategory,
  FusoImageType,
  useAddFusoImage,
  useAddFusoProduct,
  useAddFusoSpec,
  useDeleteFusoProduct,
  useFusoImages,
  useFusoProducts,
  useFusoSpecs,
  useHeroSettings,
  useReorderFusoProducts,
  useSetSeoMeta,
  useUpdateFusoProduct,
  useUpdateHeroSettings,
} from "@/hooks/useBackend";
import { slugify } from "@/utils/formatters";
import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowUp, Pencil, Plus, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

interface FusoImageForm {
  tempId: string;
  mediaId?: bigint;
  title: string;
  description: string;
  imageType: FusoImageType;
}

interface FusoSpecRow {
  tempId: string;
  key: string;
  value: string;
}

interface FusoProductFormState {
  heroImageId?: bigint;
  name: string;
  slug: string;
  category: FusoCategory;
  subcategory: string;
  priceChassisMin: string;
  mainImageId?: bigint;
  description: string;
  brochureId?: bigint;
  isActive: boolean;
  chassisCabinImages: FusoImageForm[];
  karoseriImages: FusoImageForm[];
  specs: FusoSpecRow[];
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
  seoCanonical: string;
  seoOgImageId?: bigint;
}

const defaultFusoForm = (): FusoProductFormState => ({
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
  seoCanonical: "",
});

const uid = () => Math.random().toString(36).slice(2);

const FUSO_CATEGORY_LABELS: Record<FusoCategory, string> = {
  [FusoCategory.light_duty]: "Light Duty",
  [FusoCategory.medium_duty]: "Medium Duty",
  [FusoCategory.tractor_head]: "Tractor Head",
};

export default function FusoAdmin() {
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

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<bigint | null>(null);
  const [form, setForm] = useState<FusoProductFormState>(defaultFusoForm());
  const [deleteId, setDeleteId] = useState<bigint | null>(null);
  const [saving, setSaving] = useState(false);

  const { data: fusoImagesData } = useFusoImages(editingId ?? undefined);
  const { data: fusoSpecsData } = useFusoSpecs(editingId ?? undefined);

  useEffect(() => {
    if (!editingId || !fusoImagesData) return;
    const chassisTypes = ["chassis", "cabin"];
    const chassisImgs = fusoImagesData
      .filter((img) => chassisTypes.includes(img.imageType as string))
      .map((img) => ({
        tempId: uid(),
        mediaId: img.mediaId ? BigInt(img.mediaId) : undefined,
        title: img.title ?? "",
        description: img.description ?? "",
        imageType: img.imageType,
      }));
    const karoseriImgs = fusoImagesData
      .filter((img) => (img.imageType as string) === "karoseri")
      .map((img) => ({
        tempId: uid(),
        mediaId: img.mediaId ? BigInt(img.mediaId) : undefined,
        title: img.title ?? "",
        description: img.description ?? "",
        imageType: img.imageType,
      }));
    setForm((f) => ({
      ...f,
      chassisCabinImages: chassisImgs,
      karoseriImages: karoseriImgs,
    }));
  }, [editingId, fusoImagesData]);

  useEffect(() => {
    if (!editingId || !fusoSpecsData) return;
    setForm((f) => ({
      ...f,
      specs: fusoSpecsData.map((s) => ({
        tempId: uid(),
        key: s.specKey ?? "",
        value: s.specValue ?? "",
      })),
    }));
  }, [editingId, fusoSpecsData]);

  // Hero state for all 4 hero images
  const [fusoHeroId, setFusoHeroId] = useState<bigint | undefined>(
    heroSettings?.fusoHeroId ? BigInt(heroSettings.fusoHeroId) : undefined,
  );
  const [lightDutyHeroId, setLightDutyHeroId] = useState<bigint | undefined>(
    heroSettings?.fusoLightDutyHeroId
      ? BigInt(heroSettings.fusoLightDutyHeroId)
      : undefined,
  );
  const [mediumDutyHeroId, setMediumDutyHeroId] = useState<bigint | undefined>(
    heroSettings?.fusoMediumDutyHeroId
      ? BigInt(heroSettings.fusoMediumDutyHeroId)
      : undefined,
  );
  const [tractorHeadHeroId, setTractorHeadHeroId] = useState<
    bigint | undefined
  >(
    heroSettings?.fusoTractorHeadHeroId
      ? BigInt(heroSettings.fusoTractorHeadHeroId)
      : undefined,
  );

  function openAdd() {
    setEditingId(null);
    setForm(defaultFusoForm());
    setDialogOpen(true);
  }

  function openEdit(id: bigint) {
    const p = products.find((x) => x.id === id);
    if (!p) return;
    setEditingId(id);
    setForm({
      heroImageId: p.heroImageId ? BigInt(p.heroImageId) : undefined,
      name: p.name,
      slug: p.slug,
      category: p.category,
      subcategory: p.subcategory,
      priceChassisMin: p.priceChassisMin ? p.priceChassisMin.toString() : "",
      mainImageId: p.mainImageId ? BigInt(p.mainImageId) : undefined,
      description: p.description,
      brochureId: p.brochureId ? BigInt(p.brochureId) : undefined,
      isActive: p.isActive,
      chassisCabinImages: [],
      karoseriImages: [],
      specs: [],
      seoTitle: "",
      seoDescription: "",
      seoKeywords: "",
      seoCanonical: "",
    });
    setDialogOpen(true);
  }

  function handleNameChange(v: string) {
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
          imageType: FusoImageType.chassis,
        },
      ],
    }));
  }

  function updateChassisRow(tid: string, patch: Partial<FusoImageForm>) {
    setForm((f) => ({
      ...f,
      chassisCabinImages: f.chassisCabinImages.map((r) =>
        r.tempId === tid ? { ...r, ...patch } : r,
      ),
    }));
  }

  function removeChassisRow(tid: string) {
    setForm((f) => ({
      ...f,
      chassisCabinImages: f.chassisCabinImages.filter((r) => r.tempId !== tid),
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
          imageType: FusoImageType.karoseri,
        },
      ],
    }));
  }

  function updateKaroseriRow(tid: string, patch: Partial<FusoImageForm>) {
    setForm((f) => ({
      ...f,
      karoseriImages: f.karoseriImages.map((r) =>
        r.tempId === tid ? { ...r, ...patch } : r,
      ),
    }));
  }

  function removeKaroseriRow(tid: string) {
    setForm((f) => ({
      ...f,
      karoseriImages: f.karoseriImages.filter((r) => r.tempId !== tid),
    }));
  }

  async function handleSave(isActive: boolean) {
    if (!form.name.trim()) {
      toast.error("Nama model wajib diisi");
      return;
    }
    setSaving(true);
    try {
      const nextOrder = BigInt(products.length);
      let productId: bigint;

      if (editingId !== null) {
        const res = await updateProduct.mutateAsync({
          id: editingId,
          name: form.name,
          slug: form.slug,
          category: form.category,
          subcategory: form.subcategory,
          priceChassisMin: form.priceChassisMin
            ? BigInt(Math.round(Number(form.priceChassisMin)))
            : null,
          description: form.description,
          heroImageId: form.heroImageId?.toString() ?? null,
          mainImageId: form.mainImageId?.toString() ?? null,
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
          subcategory: form.subcategory,
          priceChassisMin: form.priceChassisMin
            ? BigInt(Math.round(Number(form.priceChassisMin)))
            : null,
          description: form.description,
          heroImageId: form.heroImageId?.toString() ?? null,
          mainImageId: form.mainImageId?.toString() ?? null,
          brochureId: form.brochureId?.toString() ?? null,
          isActive,
          displayOrder: nextOrder,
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
          mediaId: r.mediaId?.toString() ?? null,
          displayOrder: BigInt(i),
        });
      }
      for (let i = 0; i < form.karoseriImages.length; i++) {
        const r = form.karoseriImages[i];
        await addImage.mutateAsync({
          productId,
          imageType: FusoImageType.karoseri,
          title: r.title,
          description: r.description,
          mediaId: r.mediaId?.toString() ?? null,
          displayOrder: BigInt(i),
        });
      }
      for (let i = 0; i < form.specs.length; i++) {
        const s = form.specs[i];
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
          entityType: "fuso",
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
          ? "Produk Fuso berhasil dipublish"
          : "Produk Fuso disimpan sebagai draft",
      );
      setDialogOpen(false);
      setForm(defaultFusoForm());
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

  async function handleSaveHeroes() {
    if (!heroSettings) return;
    try {
      await updateHero.mutateAsync({
        ...heroSettings,
        fusoHeroId: fusoHeroId?.toString() ?? undefined,
        fusoLightDutyHeroId: lightDutyHeroId?.toString() ?? undefined,
        fusoMediumDutyHeroId: mediumDutyHeroId?.toString() ?? undefined,
        fusoTractorHeadHeroId: tractorHeadHeroId?.toString() ?? undefined,
      });
      toast.success("Hero images disimpan");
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
            Produk Mitsubishi Fuso
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            Kelola katalog truk dan kendaraan komersial Fuso
          </p>
        </div>
        <Button
          onClick={openAdd}
          className="bg-[#FE5E00] hover:bg-[#d94f00] text-white"
          data-ocid="fuso.add_button"
        >
          <Plus className="w-4 h-4 mr-2" /> Tambah Produk
        </Button>
      </div>

      {/* Hero Settings */}
      <div className="bg-card border border-border p-4 space-y-4">
        <h2 className="font-semibold text-sm uppercase tracking-wide text-muted-foreground">
          Hero Images Halaman Fuso
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="space-y-2">
            <Label className="text-xs">Hero Halaman /fuso</Label>
            <MediaPicker
              value={fusoHeroId}
              onChange={(v) => setFusoHeroId(v)}
              accept="image"
              label="Hero Fuso"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-xs">Hero /fuso/light-duty</Label>
            <MediaPicker
              value={lightDutyHeroId}
              onChange={(v) => setLightDutyHeroId(v)}
              accept="image"
              label="Hero Light Duty"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-xs">Hero /fuso/medium-duty</Label>
            <MediaPicker
              value={mediumDutyHeroId}
              onChange={(v) => setMediumDutyHeroId(v)}
              accept="image"
              label="Hero Medium Duty"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-xs">Hero /fuso/tractor-head</Label>
            <MediaPicker
              value={tractorHeadHeroId}
              onChange={(v) => setTractorHeadHeroId(v)}
              accept="image"
              label="Hero Tractor Head"
            />
          </div>
        </div>
        <Button
          type="button"
          size="sm"
          onClick={handleSaveHeroes}
          data-ocid="fuso.save_hero_button"
        >
          Simpan Semua Hero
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
              <th className="text-left px-4 py-3 font-medium">Sub Kategori</th>
              <th className="text-right px-4 py-3 font-medium">
                Harga Chassis
              </th>
              <th className="text-left px-4 py-3 font-medium">Status</th>
              <th className="text-left px-4 py-3 font-medium">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {isLoading && (
              <tr>
                <td
                  colSpan={7}
                  className="text-center py-12 text-muted-foreground"
                >
                  Memuat...
                </td>
              </tr>
            )}
            {!isLoading && sorted.length === 0 && (
              <tr>
                <td
                  colSpan={7}
                  className="text-center py-12 text-muted-foreground"
                  data-ocid="fuso.empty_state"
                >
                  Belum ada produk. Klik Tambah Produk untuk memulai.
                </td>
              </tr>
            )}
            {sorted.map((p, idx) => (
              <tr
                key={p.id.toString()}
                className="border-b border-border hover:bg-muted/30 transition-colors"
                data-ocid={`fuso.item.${idx + 1}`}
              >
                <td className="px-4 py-3">
                  <div className="flex gap-1">
                    <button
                      type="button"
                      onClick={() => moveUp(idx)}
                      disabled={idx === 0}
                      className="p-1 hover:bg-muted disabled:opacity-30"
                      data-ocid={`fuso.move_up.${idx + 1}`}
                    >
                      <ArrowUp className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveDown(idx)}
                      disabled={idx === sorted.length - 1}
                      className="p-1 hover:bg-muted disabled:opacity-30"
                      data-ocid={`fuso.move_down.${idx + 1}`}
                    >
                      <ArrowDown className="w-3 h-3" />
                    </button>
                  </div>
                </td>
                <td className="px-4 py-3 font-medium">{p.name}</td>
                <td className="px-4 py-3">
                  {FUSO_CATEGORY_LABELS[p.category]}
                </td>
                <td className="px-4 py-3 text-muted-foreground">
                  {p.subcategory}
                </td>
                <td className="px-4 py-3 text-right tabular-nums">
                  {p.priceChassisMin
                    ? `Rp ${Number(p.priceChassisMin).toLocaleString("id-ID")}`
                    : "-"}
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
                      to="/admin/fuso/specs/$vehicleId"
                      params={{ vehicleId: String(p.id) }}
                      className="text-xs bg-blue-50 text-blue-600 border border-blue-200 rounded px-2 py-1 hover:bg-blue-100"
                      data-ocid={`fuso.spec_button.${idx + 1}`}
                    >
                      Spesifikasi
                    </Link>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => openEdit(p.id)}
                      data-ocid={`fuso.edit_button.${idx + 1}`}
                    >
                      <Pencil className="w-3 h-3" />
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="destructive"
                      onClick={() => setDeleteId(p.id)}
                      data-ocid={`fuso.delete_button.${idx + 1}`}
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
          data-ocid="fuso.dialog"
        >
          <DialogHeader>
            <DialogTitle>
              {editingId ? "Edit Produk Fuso" : "Tambah Produk Fuso"}
            </DialogTitle>
          </DialogHeader>

          <Tabs defaultValue="informasi" className="mt-2">
            <TabsList className="flex flex-wrap gap-1 h-auto">
              <TabsTrigger value="informasi">Informasi</TabsTrigger>
              <TabsTrigger value="chassis">Chassis &amp; Cabin</TabsTrigger>
              <TabsTrigger value="karoseri">Karoseri</TabsTrigger>
              <TabsTrigger value="spesifikasi">Spesifikasi</TabsTrigger>
              <TabsTrigger value="seo">SEO</TabsTrigger>
            </TabsList>

            {/* TAB INFORMASI */}
            <TabsContent value="informasi" className="space-y-5 mt-4">
              <div className="space-y-2">
                <Label>Hero Image</Label>
                <MediaPicker
                  value={form.heroImageId}
                  onChange={(v) => setForm((f) => ({ ...f, heroImageId: v }))}
                  accept="image"
                  label="Pilih Hero Image"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="fuso-nama">Nama Model</Label>
                  <Input
                    id="fuso-nama"
                    value={form.name}
                    onChange={(e) => handleNameChange(e.target.value)}
                    placeholder="contoh: Canter FE 71"
                    data-ocid="fuso.name_input"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="fuso-slug">Slug</Label>
                  <Input
                    id="fuso-slug"
                    value={form.slug}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, slug: e.target.value }))
                    }
                    placeholder="canter-fe-71"
                    data-ocid="fuso.slug_input"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Kategori</Label>
                  <Select
                    value={form.category}
                    onValueChange={(v) =>
                      setForm((f) => ({ ...f, category: v as FusoCategory }))
                    }
                  >
                    <SelectTrigger data-ocid="fuso.category_select">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value={FusoCategory.light_duty}>
                        Light Duty
                      </SelectItem>
                      <SelectItem value={FusoCategory.medium_duty}>
                        Medium Duty
                      </SelectItem>
                      <SelectItem value={FusoCategory.tractor_head}>
                        Tractor Head
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="fuso-subkat">Sub Kategori</Label>
                  <Input
                    id="fuso-subkat"
                    value={form.subcategory}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, subcategory: e.target.value }))
                    }
                    placeholder="Economical, Power, 4x2 .."
                    data-ocid="fuso.subcategory_input"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="fuso-price">Harga Chassis (Rp)</Label>
                <Input
                  id="fuso-price"
                  type="number"
                  value={form.priceChassisMin}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, priceChassisMin: e.target.value }))
                  }
                  placeholder="500000000"
                  data-ocid="fuso.price_input"
                />
              </div>
              <div className="space-y-2">
                <Label>Gambar Utama</Label>
                <MediaPicker
                  value={form.mainImageId}
                  onChange={(v) => setForm((f) => ({ ...f, mainImageId: v }))}
                  accept="image"
                  label="Pilih Gambar Utama"
                />
              </div>
              <div className="space-y-2">
                <Label>Deskripsi Produk</Label>
                <RichTextEditor
                  value={form.description}
                  onChange={(v) => setForm((f) => ({ ...f, description: v }))}
                  placeholder="Deskripsi lengkap produk Fuso..."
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
              <div className="flex items-center gap-3">
                <Switch
                  checked={form.isActive}
                  onCheckedChange={(v) =>
                    setForm((f) => ({ ...f, isActive: v }))
                  }
                  data-ocid="fuso.active_switch"
                />
                <Label>Aktif / Tampilkan di website</Label>
              </div>
            </TabsContent>

            {/* TAB CHASSIS & CABIN */}
            <TabsContent value="chassis" className="space-y-4 mt-4">
              <div className="flex justify-between items-center">
                <h3 className="font-semibold">Gambar Chassis &amp; Cabin</h3>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={addChassisRow}
                  data-ocid="fuso.add_chassis_button"
                >
                  <Plus className="w-4 h-4 mr-1" /> Tambah Gambar
                </Button>
              </div>
              {form.chassisCabinImages.length === 0 && (
                <p className="text-muted-foreground text-sm py-8 text-center">
                  Belum ada gambar chassis/cabin.
                </p>
              )}
              {form.chassisCabinImages.map((r, idx) => (
                <div
                  key={r.tempId}
                  className="border border-border p-4 space-y-3"
                  data-ocid={`fuso.chassis_image.${idx + 1}`}
                >
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">
                        Gambar {idx + 1}
                      </span>
                      <Select
                        value={r.imageType}
                        onValueChange={(v) =>
                          updateChassisRow(r.tempId, {
                            imageType: v as FusoImageType,
                          })
                        }
                      >
                        <SelectTrigger className="h-7 text-xs w-28">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value={FusoImageType.chassis}>
                            Chassis
                          </SelectItem>
                          <SelectItem value={FusoImageType.cabin}>
                            Cabin
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeChassisRow(r.tempId)}
                      className="text-destructive hover:opacity-80"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <MediaPicker
                    value={r.mediaId}
                    onChange={(v) => updateChassisRow(r.tempId, { mediaId: v })}
                    accept="image"
                    label="Pilih Gambar"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <Label className="text-xs">Judul</Label>
                      <Input
                        value={r.title}
                        onChange={(e) =>
                          updateChassisRow(r.tempId, { title: e.target.value })
                        }
                        placeholder="Judul gambar"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-xs">Deskripsi</Label>
                      <Input
                        value={r.description}
                        onChange={(e) =>
                          updateChassisRow(r.tempId, {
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

            {/* TAB KAROSERI */}
            <TabsContent value="karoseri" className="space-y-4 mt-4">
              <div className="flex justify-between items-center">
                <h3 className="font-semibold">Gambar Karoseri</h3>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={addKaroseriRow}
                  data-ocid="fuso.add_karoseri_button"
                >
                  <Plus className="w-4 h-4 mr-1" /> Tambah Gambar
                </Button>
              </div>
              {form.karoseriImages.length === 0 && (
                <p className="text-muted-foreground text-sm py-8 text-center">
                  Belum ada gambar karoseri.
                </p>
              )}
              {form.karoseriImages.map((r, idx) => (
                <div
                  key={r.tempId}
                  className="border border-border p-4 space-y-3"
                  data-ocid={`fuso.karoseri_image.${idx + 1}`}
                >
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">
                      Gambar {idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeKaroseriRow(r.tempId)}
                      className="text-destructive hover:opacity-80"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <MediaPicker
                    value={r.mediaId}
                    onChange={(v) =>
                      updateKaroseriRow(r.tempId, { mediaId: v })
                    }
                    accept="image"
                    label="Pilih Gambar"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <Label className="text-xs">Judul</Label>
                      <Input
                        value={r.title}
                        onChange={(e) =>
                          updateKaroseriRow(r.tempId, { title: e.target.value })
                        }
                        placeholder="Judul gambar"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-xs">Deskripsi</Label>
                      <Input
                        value={r.description}
                        onChange={(e) =>
                          updateKaroseriRow(r.tempId, {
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

            {/* TAB SPESIFIKASI */}
            <TabsContent value="spesifikasi" className="mt-4">
              {editingId ? (
                <div className="flex flex-col items-center justify-center gap-4 py-12 text-center">
                  <div className="text-muted-foreground text-sm">
                    Tabel spesifikasi Fuso dikelola di halaman editor khusus
                    yang lebih lengkap.
                  </div>
                  <Link
                    to="/admin/fuso/specs/$vehicleId"
                    params={{ vehicleId: String(editingId) }}
                    className="inline-flex items-center gap-2 bg-[#FE5E00] hover:bg-[#d94f00] text-white text-sm font-medium px-5 py-2.5 rounded transition-colors"
                    data-ocid="fuso.spec_editor_link"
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
                    data-ocid="fuso.seo_title_input"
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
                    data-ocid="fuso.seo_canonical_input"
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
                  data-ocid="fuso.seo_description_input"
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
                  data-ocid="fuso.seo_keywords_input"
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
              data-ocid="fuso.cancel_button"
            >
              Batal
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={() => handleSave(false)}
              disabled={saving}
              data-ocid="fuso.draft_button"
            >
              Simpan Draft
            </Button>
            <Button
              type="button"
              onClick={() => handleSave(true)}
              disabled={saving}
              className="bg-[#FE5E00] hover:bg-[#d94f00] text-white"
              data-ocid="fuso.publish_button"
            >
              {saving ? "Menyimpan..." : "Publish"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <Dialog open={deleteId !== null} onOpenChange={() => setDeleteId(null)}>
        <DialogContent data-ocid="fuso.delete_dialog">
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
              data-ocid="fuso.delete_cancel_button"
            >
              Batal
            </Button>
            <Button
              type="button"
              variant="destructive"
              onClick={handleDelete}
              data-ocid="fuso.delete_confirm_button"
            >
              Hapus
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
