import { createActor } from "@/backend";
import type { Promo } from "@/backend";
import MediaPicker from "@/components/ui/MediaPicker";
import RichTextEditor from "@/components/ui/RichTextEditor";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  useHeroSettings,
  useMediaAssets,
  useUpdateHeroSettings,
} from "@/hooks/useBackend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  ChevronDown,
  ChevronUp,
  Pencil,
  Plus,
  Tag,
  Trash2,
} from "lucide-react";
import { useCallback, useState } from "react";
import { toast } from "sonner";

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function formatDate(ts: bigint | null | undefined | number | string): string {
  if (ts === null || ts === undefined || ts === "" || ts === 0n) return "-";
  try {
    const num =
      typeof ts === "bigint"
        ? Number(ts)
        : typeof ts === "string"
          ? Number(ts)
          : (ts as number);
    if (Number.isNaN(num) || num === 0) return "-";
    // ICP nanoseconds > 1e15, milliseconds ~1e12, seconds ~1e9
    const ms = num > 1e15 ? num / 1_000_000 : num > 1e12 ? num : num * 1000;
    const d = new Date(ms);
    if (Number.isNaN(d.getTime())) return "-";
    return d.toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  } catch {
    return "-";
  }
}

function msToInputDate(ms: bigint | null | undefined | number): string {
  if (!ms || ms === 0n) return "";
  const num = typeof ms === "bigint" ? Number(ms) : (ms as number);
  if (Number.isNaN(num) || num === 0) return "";
  const d = new Date(num < 1e12 ? num * 1000 : num);
  if (Number.isNaN(d.getTime())) return "";
  return d.toISOString().slice(0, 10);
}

function inputDateToMs(d: string): bigint {
  return BigInt(new Date(d).getTime());
}

interface PromoForm {
  title: string;
  slug: string;
  bannerId?: bigint;
  description: string;
  startDate: string;
  endDate: string;
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
  canonicalUrl: string;
  isActive: boolean;
}

const emptyForm = (): PromoForm => ({
  title: "",
  slug: "",
  bannerId: undefined,
  description: "",
  startDate: new Date().toISOString().slice(0, 10),
  endDate: "",
  metaTitle: "",
  metaDescription: "",
  metaKeywords: "",
  canonicalUrl: "",
  isActive: true,
});

export default function PromoAdmin() {
  const { actor, isFetching } = useActor(createActor);
  const qc = useQueryClient();

  const { data: promos = [], isLoading } = useQuery<Promo[]>({
    queryKey: ["promos"],
    queryFn: async () => (actor ? actor.listPromos() : []),
    enabled: !!actor && !isFetching,
  });

  const [heroId, setHeroId] = useState<bigint | undefined>(undefined);
  const { data: heroSettings } = useHeroSettings();
  const { data: mediaAssets } = useMediaAssets();
  const updateSettings = useUpdateHeroSettings();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editId, setEditId] = useState<bigint | null>(null);
  const [form, setForm] = useState<PromoForm>(emptyForm());
  const [deleteId, setDeleteId] = useState<bigint | null>(null);

  const addMut = useMutation({
    mutationFn: async ({
      f,
      isActive,
    }: { f: PromoForm; isActive: boolean }) => {
      if (!actor) throw new Error("No actor");
      return actor.addPromo(
        f.title,
        f.slug,
        f.bannerId != null ? f.bannerId.toString() : null,
        f.description,
        inputDateToMs(f.startDate),
        f.endDate ? inputDateToMs(f.endDate) : BigInt(0),
        isActive,
        BigInt(promos.length),
      );
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["promos"] });
      toast.success("Promo berhasil disimpan");
      setDialogOpen(false);
    },
    onError: () => toast.error("Gagal menyimpan promo"),
  });

  const updateMut = useMutation({
    mutationFn: async ({
      id,
      f,
      isActive,
    }: { id: bigint; f: PromoForm; isActive: boolean }) => {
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
        BigInt(0),
      );
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["promos"] });
      toast.success("Promo diperbarui");
      setDialogOpen(false);
    },
    onError: () => toast.error("Gagal memperbarui promo"),
  });

  const deleteMut = useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("No actor");
      return actor.deletePromo(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["promos"] });
      toast.success("Promo dihapus");
      setDeleteId(null);
    },
    onError: () => toast.error("Gagal menghapus promo"),
  });

  const reorderMut = useMutation({
    mutationFn: async (ids: bigint[]) => {
      if (!actor) throw new Error("No actor");
      return actor.reorderPromos(ids);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["promos"] }),
  });

  const openAdd = useCallback(() => {
    setEditId(null);
    setForm(emptyForm());
    setDialogOpen(true);
  }, []);

  const openEdit = useCallback((p: Promo) => {
    setEditId(p.id);
    setForm({
      title: p.title,
      slug: p.slug,
      bannerId: p.bannerId ? BigInt(p.bannerId) : undefined,
      description: p.description,
      startDate: msToInputDate(p.startDate),
      endDate: p.endDate ? msToInputDate(p.endDate) : "",
      metaTitle: "",
      metaDescription: "",
      metaKeywords: "",
      canonicalUrl: "",
      isActive: p.isActive,
    });
    setDialogOpen(true);
  }, []);

  const handleTitleChange = (v: string) =>
    setForm((f) => ({ ...f, title: v, slug: slugify(v) }));

  const sorted = [...promos].sort(
    (a, b) => Number(a.displayOrder) - Number(b.displayOrder),
  );
  const total = promos.length;
  const aktif = promos.filter(
    (p) => p.isActive && p.endDate > BigInt(Date.now()),
  ).length;
  const draft = promos.filter((p) => !p.isActive).length;
  const berakhir = promos.filter(
    (p) => p.isActive && p.endDate > 0n && p.endDate < BigInt(Date.now()),
  ).length;

  const movePromo = (idx: number, dir: -1 | 1) => {
    const newList = [...sorted];
    const swap = idx + dir;
    if (swap < 0 || swap >= newList.length) return;
    [newList[idx], newList[swap]] = [newList[swap], newList[idx]];
    reorderMut.mutate(newList.map((p) => p.id));
  };

  const submit = (isActive: boolean) => {
    if (!form.title || !form.slug) {
      toast.error("Judul dan slug wajib diisi");
      return;
    }
    if (editId != null) updateMut.mutate({ id: editId, f: form, isActive });
    else addMut.mutate({ f: form, isActive });
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold font-display">Manajemen Promo</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Kelola promo dan penawaran spesial
          </p>
        </div>
        <Button
          onClick={openAdd}
          className="flex items-center gap-2"
          data-ocid="promo.add_button"
        >
          <Plus className="w-4 h-4" /> Tambah Promo
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Total", val: total },
          { label: "Aktif", val: aktif },
          { label: "Draft", val: draft },
          { label: "Berakhir", val: berakhir },
        ].map((s) => (
          <div key={s.label} className="bg-card border border-border p-4">
            <p className="text-xs text-muted-foreground">{s.label}</p>
            <p className="text-2xl font-bold mt-1">{s.val}</p>
          </div>
        ))}
      </div>

      {/* Hero Image Setting */}
      <div className="bg-card border border-border p-4 space-y-3">
        <p className="text-sm font-semibold">
          Hero Section Halaman Katalog Promo
        </p>
        <MediaPicker
          value={heroId}
          onChange={(v) => {
            setHeroId(v);
          }}
          accept="image"
          label="Pilih Gambar Hero"
        />
        <Button
          type="button"
          size="sm"
          disabled={!heroId || !heroSettings || updateSettings.isPending}
          onClick={async () => {
            if (!heroSettings || !heroId) return;
            try {
              const asset = mediaAssets?.find((a) => a.id === heroId);
              const heroUrl = asset?.fileUrl ?? "";
              await updateSettings.mutateAsync({
                ...heroSettings,
                promoHeroImageUrl: heroUrl,
              });
              toast.success("Hero promo tersimpan");
            } catch (e) {
              toast.error(
                `Gagal menyimpan hero: ${e instanceof Error ? e.message : "Error"}`,
              );
            }
          }}
          data-ocid="promo.save_hero_button"
        >
          Simpan Hero
        </Button>
      </div>

      {/* Table */}
      <div className="bg-card border border-border overflow-hidden">
        {isLoading ? (
          <div className="p-8 text-center text-muted-foreground">
            Memuat data...
          </div>
        ) : sorted.length === 0 ? (
          <div className="p-12 text-center" data-ocid="promo.empty_state">
            <Tag className="w-12 h-12 mx-auto text-muted-foreground mb-3" />
            <p className="text-muted-foreground">
              Belum ada promo. Tambah promo pertama.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 border-b border-border">
                <tr>
                  <th className="text-left px-4 py-3 font-medium">Urutan</th>
                  <th className="text-left px-4 py-3 font-medium">Banner</th>
                  <th className="text-left px-4 py-3 font-medium">Judul</th>
                  <th className="text-left px-4 py-3 font-medium">Status</th>
                  <th className="text-left px-4 py-3 font-medium">Mulai</th>
                  <th className="text-left px-4 py-3 font-medium">Berakhir</th>
                  <th className="text-right px-4 py-3 font-medium">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {sorted.map((p, idx) => (
                  <tr
                    key={String(p.id)}
                    className="border-b border-border hover:bg-muted/30 transition-colors"
                    data-ocid={`promo.item.${idx + 1}`}
                  >
                    <td className="px-4 py-3">
                      <div className="flex flex-col gap-1">
                        <button
                          type="button"
                          onClick={() => movePromo(idx, -1)}
                          disabled={idx === 0}
                          className="p-0.5 hover:text-primary disabled:opacity-30"
                        >
                          <ChevronUp className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => movePromo(idx, 1)}
                          disabled={idx === sorted.length - 1}
                          className="p-0.5 hover:text-primary disabled:opacity-30"
                        >
                          <ChevronDown className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      {p.bannerId?.startsWith?.("https://") ? (
                        <img
                          src={p.bannerId}
                          alt={p.title}
                          className="w-16 h-10 object-cover"
                        />
                      ) : (
                        <div className="w-16 h-10 bg-muted flex items-center justify-center">
                          <Tag className="w-4 h-4 text-muted-foreground" />
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-3 font-medium max-w-[180px] truncate">
                      {p.title}
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant={p.isActive ? "default" : "secondary"}>
                        {p.isActive ? "Aktif" : "Draft"}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {formatDate(p.startDate)}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {p.endDate ? formatDate(p.endDate) : "-"}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => openEdit(p)}
                          data-ocid={`promo.edit_button.${idx + 1}`}
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="text-destructive border-destructive/30 hover:bg-destructive/10"
                          onClick={() => setDeleteId(p.id)}
                          data-ocid={`promo.delete_button.${idx + 1}`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add/Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent
          className="w-full md:max-w-5xl max-h-[90vh] overflow-y-auto"
          data-ocid="promo.dialog"
        >
          <DialogHeader>
            <DialogTitle>{editId ? "Edit Promo" : "Tambah Promo"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-5 pt-2">
            <div>
              <Label>Banner Promo</Label>
              <div className="mt-1">
                <MediaPicker
                  value={form.bannerId}
                  onChange={(v) => setForm((f) => ({ ...f, bannerId: v }))}
                  accept="image"
                  label="Pilih Banner"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="promo-title">Judul Promo *</Label>
                <Input
                  id="promo-title"
                  value={form.title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  placeholder="Judul promo..."
                  className="mt-1"
                  data-ocid="promo.title_input"
                />
              </div>
              <div>
                <Label htmlFor="promo-slug">Slug *</Label>
                <Input
                  id="promo-slug"
                  value={form.slug}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, slug: slugify(e.target.value) }))
                  }
                  placeholder="slug-promo"
                  className="mt-1 font-mono text-sm"
                  data-ocid="promo.slug_input"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="promo-start">Tanggal Mulai</Label>
                <Input
                  id="promo-start"
                  type="date"
                  value={form.startDate}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, startDate: e.target.value }))
                  }
                  className="mt-1"
                  data-ocid="promo.start_date_input"
                />
              </div>
              <div>
                <Label htmlFor="promo-end">Tanggal Berakhir</Label>
                <Input
                  id="promo-end"
                  type="date"
                  value={form.endDate}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, endDate: e.target.value }))
                  }
                  className="mt-1"
                  data-ocid="promo.end_date_input"
                />
              </div>
            </div>
            <div>
              <Label>Deskripsi</Label>
              <div className="mt-1">
                <RichTextEditor
                  value={form.description}
                  onChange={(v) => setForm((f) => ({ ...f, description: v }))}
                  placeholder="Deskripsi promo..."
                />
              </div>
            </div>
            <div className="border-t border-border pt-4">
              <p className="text-sm font-semibold mb-3 text-muted-foreground">
                SEO
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label>Meta Title</Label>
                  <Input
                    value={form.metaTitle}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, metaTitle: e.target.value }))
                    }
                    placeholder="Meta title..."
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label>Canonical URL</Label>
                  <Input
                    value={form.canonicalUrl}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, canonicalUrl: e.target.value }))
                    }
                    placeholder="https://..."
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label>Meta Description</Label>
                  <Input
                    value={form.metaDescription}
                    onChange={(e) =>
                      setForm((f) => ({
                        ...f,
                        metaDescription: e.target.value,
                      }))
                    }
                    placeholder="Meta description..."
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label>Meta Keywords</Label>
                  <Input
                    value={form.metaKeywords}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, metaKeywords: e.target.value }))
                    }
                    placeholder="kata kunci, dipisah koma"
                    className="mt-1"
                  />
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Switch
                id="promo-active"
                checked={form.isActive}
                onCheckedChange={(v) => setForm((f) => ({ ...f, isActive: v }))}
                data-ocid="promo.active_switch"
              />
              <Label htmlFor="promo-active">Aktif</Label>
            </div>
            <div className="flex items-center gap-3 justify-end pt-2">
              <Button
                variant="outline"
                onClick={() => setDialogOpen(false)}
                data-ocid="promo.cancel_button"
              >
                Batal
              </Button>
              <Button
                variant="secondary"
                onClick={() => submit(false)}
                disabled={addMut.isPending || updateMut.isPending}
                data-ocid="promo.draft_button"
              >
                Simpan Draft
              </Button>
              <Button
                onClick={() => submit(true)}
                disabled={addMut.isPending || updateMut.isPending}
                data-ocid="promo.submit_button"
              >
                Publish
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete Dialog */}
      <AlertDialog
        open={deleteId !== null}
        onOpenChange={(o) => !o && setDeleteId(null)}
      >
        <AlertDialogContent data-ocid="promo.delete_dialog">
          <AlertDialogHeader>
            <AlertDialogTitle>Hapus Promo?</AlertDialogTitle>
            <AlertDialogDescription>
              Tindakan ini tidak dapat dibatalkan.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-ocid="promo.cancel_button">
              Batal
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deleteId && deleteMut.mutate(deleteId)}
              className="bg-destructive hover:bg-destructive/90"
              data-ocid="promo.confirm_button"
            >
              Hapus
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
