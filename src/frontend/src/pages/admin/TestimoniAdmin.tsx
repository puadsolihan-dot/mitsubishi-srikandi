import type { Testimonial } from "@/backend";
import MediaPicker from "@/components/ui/MediaPicker";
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
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import {
  useAddTestimonial,
  useDeleteTestimonial,
  useMediaUrl,
  useReorderTestimonials,
  useTestimonials,
  useUpdateTestimonial,
} from "@/hooks/useBackend";
import {
  ChevronDown,
  ChevronUp,
  MessageSquare,
  Pencil,
  Plus,
  Star,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface TestimoniForm {
  name: string;
  city: string;
  vehicle: string;
  purchaseDate: string;
  rating: number;
  content: string;
  photoId: bigint | undefined;
  isActive: boolean;
}

const emptyForm = (): TestimoniForm => ({
  name: "",
  city: "",
  vehicle: "",
  purchaseDate: "",
  rating: 5,
  content: "",
  photoId: undefined,
  isActive: true,
});

function StarRating({
  value,
  onChange,
}: { value: number; onChange: (v: number) => void }) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          onClick={() => onChange(n)}
          className="transition-transform hover:scale-110"
          aria-label={`Rating ${n}`}
        >
          <Star
            className={`w-7 h-7 ${n <= value ? "fill-amber-400 text-amber-400" : "text-muted-foreground/30"}`}
          />
        </button>
      ))}
    </div>
  );
}

function TestimoniPhotoCell({ photoId }: { photoId?: string }) {
  const url = useMediaUrl(photoId);
  if (!url)
    return (
      <div className="w-10 h-10 bg-muted flex items-center justify-center">
        <MessageSquare className="w-4 h-4 text-muted-foreground" />
      </div>
    );
  return <img src={url} alt="foto" className="w-10 h-10 object-cover" />;
}

export default function TestimoniAdmin() {
  const { data: testimonials = [], isLoading } = useTestimonials();
  const addTestimoni = useAddTestimonial();
  const updateTestimoni = useUpdateTestimonial();
  const deleteTestimoni = useDeleteTestimonial();
  const reorderTestimonials = useReorderTestimonials();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<Testimonial | null>(null);
  const [form, setForm] = useState<TestimoniForm>(emptyForm());
  const [deleteConfirm, setDeleteConfirm] = useState<Testimonial | null>(null);
  const [saving, setSaving] = useState(false);

  const sorted = [...testimonials].sort(
    (a, b) => Number(a.displayOrder) - Number(b.displayOrder),
  );
  const totalActive = testimonials.filter((t) => t.isActive).length;
  const totalDraft = testimonials.filter((t) => !t.isActive).length;

  function openAdd() {
    setEditTarget(null);
    setForm(emptyForm());
    setDialogOpen(true);
  }
  function openEdit(t: Testimonial) {
    setEditTarget(t);
    setForm({
      name: t.name,
      city: t.city,
      vehicle: t.vehicle,
      purchaseDate: t.purchaseDate,
      rating: Number(t.rating),
      content: t.content,
      photoId: t.photoId ? BigInt(t.photoId) : undefined,
      isActive: t.isActive,
    });
    setDialogOpen(true);
  }

  async function handleSave() {
    if (!form.name.trim() || !form.content.trim()) {
      toast.error("Nama dan testimoni wajib diisi");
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
          displayOrder: editTarget.displayOrder,
        });
        toast.success("Testimoni berhasil diperbarui");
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
          displayOrder: BigInt(testimonials.length),
        });
        toast.success("Testimoni berhasil ditambahkan");
      }
      setDialogOpen(false);
    } catch {
      toast.error("Gagal menyimpan testimoni");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!deleteConfirm) return;
    await deleteTestimoni.mutateAsync(deleteConfirm.id);
    toast.success("Testimoni berhasil dihapus");
    setDeleteConfirm(null);
  }

  async function moveUp(idx: number) {
    if (idx === 0) return;
    const newOrder = [...sorted];
    [newOrder[idx - 1], newOrder[idx]] = [newOrder[idx], newOrder[idx - 1]];
    await reorderTestimonials.mutateAsync(newOrder.map((t) => t.id));
  }

  async function moveDown(idx: number) {
    if (idx === sorted.length - 1) return;
    const newOrder = [...sorted];
    [newOrder[idx], newOrder[idx + 1]] = [newOrder[idx + 1], newOrder[idx]];
    await reorderTestimonials.mutateAsync(newOrder.map((t) => t.id));
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold font-display">
            Manajemen Testimoni
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            Kelola ulasan pelanggan
          </p>
        </div>
        <Button
          type="button"
          onClick={openAdd}
          className="bg-[#CC0000] hover:bg-[#aa0000] text-white"
          data-ocid="testimoni.add_button"
        >
          <Plus className="w-4 h-4 mr-2" /> Tambah Testimoni
        </Button>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: "Total", value: testimonials.length, color: "" },
          { label: "Aktif", value: totalActive, color: "text-green-600" },
          { label: "Draft", value: totalDraft, color: "text-muted-foreground" },
        ].map((s) => (
          <div
            key={s.label}
            className="bg-card border border-border p-4 shadow-sm"
          >
            <p className="text-xs text-muted-foreground">{s.label}</p>
            <p className={`text-2xl font-bold mt-1 ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-card border border-border shadow-sm overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12">Foto</TableHead>
              <TableHead>Nama</TableHead>
              <TableHead>Kendaraan</TableHead>
              <TableHead>Rating</TableHead>
              <TableHead>Tanggal</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              [1, 2, 3, 4].map((ri) => (
                <TableRow key={ri}>
                  {[1, 2, 3, 4, 5, 6, 7].map((ci) => (
                    <TableCell key={ci}>
                      <Skeleton className="h-4 w-full" />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : sorted.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={7}
                  className="text-center py-16"
                  data-ocid="testimoni.empty_state"
                >
                  <MessageSquare className="w-10 h-10 mx-auto text-muted-foreground/40 mb-3" />
                  <p className="text-muted-foreground">Belum ada testimoni</p>
                </TableCell>
              </TableRow>
            ) : (
              sorted.map((t, idx) => (
                <TableRow
                  key={t.id.toString()}
                  data-ocid={`testimoni.item.${idx + 1}`}
                >
                  <TableCell>
                    <TestimoniPhotoCell photoId={t.photoId} />
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="font-medium">{t.name}</p>
                      <p className="text-xs text-muted-foreground">{t.city}</p>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm">{t.vehicle}</TableCell>
                  <TableCell>
                    <div className="flex gap-0.5">
                      {[1, 2, 3, 4, 5].map((si) => (
                        <Star
                          key={si}
                          className={`w-3 h-3 ${si <= Number(t.rating) ? "fill-amber-400 text-amber-400" : "text-muted-foreground/20"}`}
                        />
                      ))}
                    </div>
                  </TableCell>
                  <TableCell className="text-sm">{t.purchaseDate}</TableCell>
                  <TableCell>
                    <Badge variant={t.isActive ? "default" : "outline"}>
                      {t.isActive ? "Aktif" : "Draft"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => moveUp(idx)}
                        disabled={idx === 0}
                        aria-label="Naik"
                      >
                        <ChevronUp className="w-4 h-4" />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => moveDown(idx)}
                        disabled={idx === sorted.length - 1}
                        aria-label="Turun"
                      >
                        <ChevronDown className="w-4 h-4" />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => openEdit(t)}
                        data-ocid={`testimoni.edit_button.${idx + 1}`}
                      >
                        <Pencil className="w-4 h-4" />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="text-destructive hover:text-destructive"
                        onClick={() => setDeleteConfirm(t)}
                        data-ocid={`testimoni.delete_button.${idx + 1}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent
          className="w-full md:max-w-5xl max-h-[90vh] overflow-y-auto"
          data-ocid="testimoni.dialog"
        >
          <DialogHeader>
            <DialogTitle>
              {editTarget ? "Edit Testimoni" : "Tambah Testimoni"}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2 max-h-[70vh] overflow-y-auto pr-1">
            <div className="space-y-1">
              <Label>Foto Pelanggan</Label>
              <MediaPicker
                value={form.photoId}
                onChange={(v) => setForm((p) => ({ ...p, photoId: v }))}
                accept="image"
                label="Pilih Foto"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label htmlFor="t-name">Nama Pelanggan *</Label>
                <Input
                  id="t-name"
                  value={form.name}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, name: e.target.value }))
                  }
                  placeholder="Budi Santoso"
                  data-ocid="testimoni.name.input"
                />
              </div>
              <div className="space-y-1">
                <Label htmlFor="t-city">Kota Asal</Label>
                <Input
                  id="t-city"
                  value={form.city}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, city: e.target.value }))
                  }
                  placeholder="Subang"
                  data-ocid="testimoni.city.input"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label htmlFor="t-vehicle">Kendaraan yang Dibeli</Label>
                <Input
                  id="t-vehicle"
                  value={form.vehicle}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, vehicle: e.target.value }))
                  }
                  placeholder="Mitsubishi Xpander"
                  data-ocid="testimoni.vehicle.input"
                />
              </div>
              <div className="space-y-1">
                <Label htmlFor="t-date">Tanggal Pembelian</Label>
                <Input
                  id="t-date"
                  type="date"
                  value={form.purchaseDate}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, purchaseDate: e.target.value }))
                  }
                  data-ocid="testimoni.date.input"
                />
              </div>
            </div>
            <div className="space-y-1">
              <Label>Rating</Label>
              <StarRating
                value={form.rating}
                onChange={(v) => setForm((p) => ({ ...p, rating: v }))}
              />
            </div>
            <div className="space-y-1">
              <Label htmlFor="t-content">Testimoni *</Label>
              <Textarea
                id="t-content"
                value={form.content}
                onChange={(e) =>
                  setForm((p) => ({ ...p, content: e.target.value }))
                }
                rows={4}
                placeholder="Pelayanan sangat memuaskan..."
                data-ocid="testimoni.content.textarea"
              />
            </div>
            <div className="flex items-center gap-3">
              <Switch
                checked={form.isActive}
                onCheckedChange={(v) => setForm((p) => ({ ...p, isActive: v }))}
                id="t-active"
                data-ocid="testimoni.active.switch"
              />
              <Label htmlFor="t-active">Tampilkan di website</Label>
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2 border-t border-border">
            <Button
              type="button"
              variant="outline"
              onClick={() => setDialogOpen(false)}
              data-ocid="testimoni.dialog.cancel_button"
            >
              Batal
            </Button>
            <Button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className="bg-[#CC0000] hover:bg-[#aa0000] text-white"
              data-ocid="testimoni.dialog.save_button"
            >
              {saving
                ? "Menyimpan..."
                : editTarget
                  ? "Simpan Perubahan"
                  : "Tambah Testimoni"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog
        open={!!deleteConfirm}
        onOpenChange={() => setDeleteConfirm(null)}
      >
        <DialogContent className="max-w-sm" data-ocid="testimoni.delete.dialog">
          <DialogHeader>
            <DialogTitle>Hapus Testimoni?</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            Testimoni dari <strong>{deleteConfirm?.name}</strong> akan dihapus
            permanen.
          </p>
          <div className="flex justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setDeleteConfirm(null)}
              data-ocid="testimoni.delete.cancel_button"
            >
              Batal
            </Button>
            <Button
              type="button"
              variant="destructive"
              onClick={handleDelete}
              disabled={deleteTestimoni.isPending}
              data-ocid="testimoni.delete.confirm_button"
            >
              {deleteTestimoni.isPending ? "Menghapus..." : "Hapus"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
