import { createActor } from "@/backend";
import type { BlogCategory, BlogComment, BlogPost } from "@/backend";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  Filter,
  MessageSquare,
  Pencil,
  Plus,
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

function fmtDate(ms: bigint | null | undefined | number | string): string {
  if (ms === null || ms === undefined || ms === "" || ms === 0n) return "-";
  try {
    const num =
      typeof ms === "bigint"
        ? Number(ms)
        : typeof ms === "string"
          ? Number(ms)
          : (ms as number);
    if (Number.isNaN(num) || num === 0) return "-";
    // ICP timestamps are in nanoseconds (> 1e15), convert to milliseconds
    const msNum = num > 1e15 ? num / 1_000_000 : num > 1e12 ? num : num * 1000;
    const d = new Date(msNum);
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

type CommentFilter = "all" | "pending" | "approved" | "reported";

interface PostForm {
  title: string;
  slug: string;
  categoryId: string;
  author: string;
  summary: string;
  content: string;
  coverId?: bigint;
  isActive: boolean;
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
  canonicalUrl: string;
  ogImageId?: bigint;
}

const emptyForm = (): PostForm => ({
  title: "",
  slug: "",
  categoryId: "",
  author: "",
  summary: "",
  content: "",
  coverId: undefined,
  isActive: true,
  metaTitle: "",
  metaDescription: "",
  metaKeywords: "",
  canonicalUrl: "",
  ogImageId: undefined,
});

export default function BlogAdmin() {
  const { actor, isFetching } = useActor(createActor);
  const qc = useQueryClient();

  const { data: posts = [], isLoading } = useQuery<BlogPost[]>({
    queryKey: ["blogPosts"],
    queryFn: async () => (actor ? actor.listBlogPosts() : []),
    enabled: !!actor && !isFetching,
  });

  const { data: categories = [] } = useQuery<BlogCategory[]>({
    queryKey: ["blogCategories"],
    queryFn: async () => (actor ? actor.listBlogCategories() : []),
    enabled: !!actor && !isFetching,
  });

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editId, setEditId] = useState<bigint | null>(null);
  const [form, setForm] = useState<PostForm>(emptyForm());
  const [deleteId, setDeleteId] = useState<bigint | null>(null);
  const [newCategoryName, setNewCategoryName] = useState("");
  const [addCatOpen, setAddCatOpen] = useState(false);

  const [commentDialogOpen, setCommentDialogOpen] = useState(false);
  const [selectedPostId, setSelectedPostId] = useState<bigint | null>(null);
  const [commentFilter, setCommentFilter] = useState<CommentFilter>("all");

  const { data: comments = [] } = useQuery<BlogComment[]>({
    queryKey: ["comments", selectedPostId?.toString()],
    queryFn: async () =>
      actor && selectedPostId ? actor.listCommentsByPost(selectedPostId) : [],
    enabled: !!actor && !isFetching && !!selectedPostId,
  });

  const addCategoryMut = useMutation({
    mutationFn: async (name: string) => {
      if (!actor) throw new Error("No actor");
      return actor.addBlogCategory(name, slugify(name));
    },
    onSuccess: (cat) => {
      qc.invalidateQueries({ queryKey: ["blogCategories"] });
      setForm((f) => ({ ...f, categoryId: cat.id.toString() }));
      setNewCategoryName("");
      setAddCatOpen(false);
      toast.success("Kategori ditambahkan");
    },
    onError: () => toast.error("Gagal menambah kategori"),
  });

  const addMut = useMutation({
    mutationFn: async ({ f, isActive }: { f: PostForm; isActive: boolean }) => {
      if (!actor) throw new Error("No actor");
      return actor.addBlogPost(
        f.title,
        f.slug,
        f.categoryId ? BigInt(f.categoryId) : BigInt(0),
        f.author,
        f.summary,
        f.content,
        f.coverId != null ? f.coverId.toString() : null,
        isActive,
        BigInt(posts.length),
      );
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["blogPosts"] });
      toast.success("Artikel berhasil disimpan");
      setDialogOpen(false);
    },
    onError: () => toast.error("Gagal menyimpan artikel"),
  });

  const updateMut = useMutation({
    mutationFn: async ({
      id,
      f,
      isActive,
    }: { id: bigint; f: PostForm; isActive: boolean }) => {
      if (!actor) throw new Error("No actor");
      return actor.updateBlogPost(
        id,
        f.title,
        f.slug,
        f.categoryId ? BigInt(f.categoryId) : BigInt(0),
        f.author,
        f.summary,
        f.content,
        f.coverId != null ? f.coverId.toString() : null,
        isActive,
        BigInt(0),
      );
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["blogPosts"] });
      toast.success("Artikel diperbarui");
      setDialogOpen(false);
    },
    onError: () => toast.error("Gagal memperbarui artikel"),
  });

  const deleteMut = useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("No actor");
      return actor.deleteBlogPost(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["blogPosts"] });
      toast.success("Artikel dihapus");
      setDeleteId(null);
    },
    onError: () => toast.error("Gagal menghapus artikel"),
  });

  const approveMut = useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("No actor");
      return actor.approveComment(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["comments"] });
      toast.success("Komentar disetujui");
    },
    onError: () => toast.error("Gagal menyetujui komentar"),
  });

  const deleteCommentMut = useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("No actor");
      return actor.deleteComment(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["comments"] });
      toast.success("Komentar dihapus");
    },
    onError: () => toast.error("Gagal menghapus komentar"),
  });

  const openAdd = useCallback(() => {
    setEditId(null);
    setForm(emptyForm());
    setDialogOpen(true);
  }, []);

  const openEdit = useCallback((p: BlogPost) => {
    setEditId(p.id);
    setForm({
      title: p.title,
      slug: p.slug,
      categoryId: p.categoryId.toString(),
      author: p.author,
      summary: p.summary,
      content: p.content,
      coverId: p.coverId ? BigInt(p.coverId) : undefined,
      isActive: p.isActive,
      metaTitle: "",
      metaDescription: "",
      metaKeywords: "",
      canonicalUrl: "",
      ogImageId: undefined,
    });
    setDialogOpen(true);
  }, []);

  const submit = (isActive: boolean) => {
    if (!form.title || !form.slug) {
      toast.error("Judul dan slug wajib diisi");
      return;
    }
    if (editId != null) updateMut.mutate({ id: editId, f: form, isActive });
    else addMut.mutate({ f: form, isActive });
  };

  const sorted = [...posts].sort(
    (a, b) => Number(b.createdAt) - Number(a.createdAt),
  );
  const published = posts.filter((p) => p.isActive).length;
  const draft = posts.filter((p) => !p.isActive).length;

  const getCategoryName = (id: bigint) =>
    categories.find((c) => c.id === id)?.name ?? "-";

  const filteredComments = comments.filter((c) => {
    if (commentFilter === "pending") return !c.isApproved && !c.isDeleted;
    if (commentFilter === "approved") return c.isApproved && !c.isDeleted;
    if (commentFilter === "reported") return false;
    return !c.isDeleted;
  });

  const sortedComments = [...filteredComments].sort(
    (a, b) => Number(b.createdAt) - Number(a.createdAt),
  );

  return (
    <div className="container mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold font-display">Blog & Artikel</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Kelola artikel dan moderasi komentar
          </p>
        </div>
        <Button
          onClick={openAdd}
          className="flex items-center gap-2"
          data-ocid="blog.add_button"
        >
          <Plus className="w-4 h-4" /> Tambah Artikel
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Total Post", val: posts.length },
          { label: "Published", val: published },
          { label: "Draft", val: draft },
        ].map((s) => (
          <div key={s.label} className="bg-card border border-border p-4">
            <p className="text-xs text-muted-foreground">{s.label}</p>
            <p className="text-2xl font-bold mt-1">{s.val}</p>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="bg-card border border-border overflow-hidden">
        {isLoading ? (
          <div className="p-8 text-center text-muted-foreground">
            Memuat data...
          </div>
        ) : sorted.length === 0 ? (
          <div className="p-12 text-center" data-ocid="blog.empty_state">
            <BookOpen className="w-12 h-12 mx-auto text-muted-foreground mb-3" />
            <p className="text-muted-foreground">
              Belum ada artikel. Tambah artikel pertama.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 border-b border-border">
                <tr>
                  <th className="text-left px-4 py-3 font-medium">Cover</th>
                  <th className="text-left px-4 py-3 font-medium">Judul</th>
                  <th className="text-left px-4 py-3 font-medium hidden md:table-cell">
                    Kategori
                  </th>
                  <th className="text-left px-4 py-3 font-medium hidden md:table-cell">
                    Penulis
                  </th>
                  <th className="text-left px-4 py-3 font-medium">Status</th>
                  <th className="text-left px-4 py-3 font-medium hidden sm:table-cell">
                    Tanggal
                  </th>
                  <th className="text-right px-4 py-3 font-medium">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {sorted.map((p, idx) => (
                  <tr
                    key={String(p.id)}
                    className="border-b border-border hover:bg-muted/30 transition-colors"
                    data-ocid={`blog.item.${idx + 1}`}
                  >
                    <td className="px-4 py-3">
                      {p.coverId?.startsWith?.("https://") ? (
                        <img
                          src={p.coverId}
                          alt={p.title}
                          className="w-14 h-10 object-cover"
                        />
                      ) : (
                        <div className="w-14 h-10 bg-muted flex items-center justify-center">
                          <BookOpen className="w-4 h-4 text-muted-foreground" />
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-3 font-medium max-w-[180px] truncate">
                      {p.title}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground hidden md:table-cell">
                      {getCategoryName(p.categoryId)}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground hidden md:table-cell">
                      {p.author}
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant={p.isActive ? "default" : "secondary"}>
                        {p.isActive ? "Published" : "Draft"}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground hidden sm:table-cell">
                      {fmtDate(p.createdAt)}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            setSelectedPostId(p.id);
                            setCommentDialogOpen(true);
                          }}
                          title="Moderasi komentar"
                          data-ocid={`blog.comment_button.${idx + 1}`}
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => openEdit(p)}
                          data-ocid={`blog.edit_button.${idx + 1}`}
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="text-destructive border-destructive/30 hover:bg-destructive/10"
                          onClick={() => setDeleteId(p.id)}
                          data-ocid={`blog.delete_button.${idx + 1}`}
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
          data-ocid="blog.dialog"
        >
          <DialogHeader>
            <DialogTitle>
              {editId ? "Edit Artikel" : "Tambah Artikel"}
            </DialogTitle>
          </DialogHeader>
          <Tabs defaultValue="artikel" className="pt-2">
            <TabsList className="mb-4">
              <TabsTrigger value="artikel" data-ocid="blog.artikel_tab">
                Artikel
              </TabsTrigger>
              <TabsTrigger value="seo" data-ocid="blog.seo_tab">
                SEO
              </TabsTrigger>
            </TabsList>
            <TabsContent value="artikel" className="space-y-5">
              <div>
                <Label>Cover Artikel</Label>
                <div className="mt-1">
                  <MediaPicker
                    value={form.coverId}
                    onChange={(v) => setForm((f) => ({ ...f, coverId: v }))}
                    accept="image"
                    label="Pilih Cover"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="blog-title">Judul *</Label>
                  <Input
                    id="blog-title"
                    value={form.title}
                    onChange={(e) =>
                      setForm((f) => ({
                        ...f,
                        title: e.target.value,
                        slug: slugify(e.target.value),
                      }))
                    }
                    placeholder="Judul artikel..."
                    className="mt-1"
                    data-ocid="blog.title_input"
                  />
                </div>
                <div>
                  <Label htmlFor="blog-slug">Slug *</Label>
                  <Input
                    id="blog-slug"
                    value={form.slug}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, slug: slugify(e.target.value) }))
                    }
                    placeholder="slug-artikel"
                    className="mt-1 font-mono text-sm"
                    data-ocid="blog.slug_input"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label>Kategori</Label>
                  <div className="flex gap-2 mt-1">
                    <Select
                      value={form.categoryId}
                      onValueChange={(v) =>
                        setForm((f) => ({ ...f, categoryId: v }))
                      }
                    >
                      <SelectTrigger data-ocid="blog.category_select">
                        <SelectValue placeholder="Pilih kategori" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map((c) => (
                          <SelectItem
                            key={String(c.id)}
                            value={c.id.toString()}
                          >
                            {c.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setAddCatOpen((v) => !v)}
                      title="Tambah kategori baru"
                    >
                      {addCatOpen ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </Button>
                  </div>
                  {addCatOpen && (
                    <div className="flex gap-2 mt-2">
                      <Input
                        value={newCategoryName}
                        onChange={(e) => setNewCategoryName(e.target.value)}
                        placeholder="Nama kategori baru"
                        className="text-sm"
                        data-ocid="blog.new_category_input"
                      />
                      <Button
                        type="button"
                        size="sm"
                        onClick={() =>
                          newCategoryName.trim() &&
                          addCategoryMut.mutate(newCategoryName.trim())
                        }
                        disabled={addCategoryMut.isPending}
                      >
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
                  )}
                </div>
                <div>
                  <Label htmlFor="blog-author">Penulis</Label>
                  <Input
                    id="blog-author"
                    value={form.author}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, author: e.target.value }))
                    }
                    placeholder="Nama penulis"
                    className="mt-1"
                    data-ocid="blog.author_input"
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="blog-summary">Ringkasan Artikel</Label>
                <Textarea
                  id="blog-summary"
                  value={form.summary}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, summary: e.target.value }))
                  }
                  placeholder="Ringkasan singkat artikel..."
                  rows={3}
                  className="mt-1 resize-none"
                  data-ocid="blog.summary_input"
                />
              </div>
              <div>
                <Label>Isi Artikel</Label>
                <div className="mt-1">
                  <RichTextEditor
                    value={form.content}
                    onChange={(v) => setForm((f) => ({ ...f, content: v }))}
                    placeholder="Tulis isi artikel di sini..."
                    minHeight={400}
                  />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Switch
                  id="blog-active"
                  checked={form.isActive}
                  onCheckedChange={(v) =>
                    setForm((f) => ({ ...f, isActive: v }))
                  }
                  data-ocid="blog.active_switch"
                />
                <Label htmlFor="blog-active">Aktif / Published</Label>
              </div>
            </TabsContent>
            <TabsContent value="seo" className="space-y-4">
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
              <div>
                <Label>OG Image</Label>
                <div className="mt-1">
                  <MediaPicker
                    value={form.ogImageId}
                    onChange={(v) => setForm((f) => ({ ...f, ogImageId: v }))}
                    accept="image"
                    label="Pilih OG Image"
                  />
                </div>
              </div>
            </TabsContent>
          </Tabs>
          <div className="flex items-center gap-3 justify-end pt-4 border-t border-border">
            <Button
              variant="outline"
              onClick={() => setDialogOpen(false)}
              data-ocid="blog.cancel_button"
            >
              Batal
            </Button>
            <Button
              variant="secondary"
              onClick={() => submit(false)}
              disabled={addMut.isPending || updateMut.isPending}
              data-ocid="blog.draft_button"
            >
              Simpan Draft
            </Button>
            <Button
              onClick={() => submit(true)}
              disabled={addMut.isPending || updateMut.isPending}
              data-ocid="blog.submit_button"
            >
              Publish
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Comment Moderation Dialog */}
      <Dialog
        open={commentDialogOpen}
        onOpenChange={(o) => {
          setCommentDialogOpen(o);
          if (!o) setSelectedPostId(null);
        }}
      >
        <DialogContent
          className="max-w-3xl max-h-[85vh] overflow-y-auto"
          data-ocid="blog.comment_dialog"
        >
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <MessageSquare className="w-5 h-5" /> Moderasi Komentar
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 pt-2">
            <div>
              <Label>Pilih Artikel</Label>
              <Select
                value={selectedPostId?.toString() ?? ""}
                onValueChange={(v) => setSelectedPostId(BigInt(v))}
              >
                <SelectTrigger
                  className="mt-1"
                  data-ocid="blog.comment_post_select"
                >
                  <SelectValue placeholder="Pilih artikel..." />
                </SelectTrigger>
                <SelectContent>
                  {posts.map((p) => (
                    <SelectItem key={String(p.id)} value={p.id.toString()}>
                      {p.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <Filter className="w-4 h-4 text-muted-foreground" />
              {(
                ["all", "pending", "approved", "reported"] as CommentFilter[]
              ).map((f) => (
                <Button
                  key={f}
                  size="sm"
                  variant={commentFilter === f ? "default" : "outline"}
                  onClick={() => setCommentFilter(f)}
                  data-ocid={`blog.comment_filter.${f}`}
                >
                  {f === "all"
                    ? "Semua"
                    : f === "pending"
                      ? "Menunggu"
                      : f === "approved"
                        ? "Disetujui"
                        : "Dilaporkan"}
                </Button>
              ))}
            </div>
            {!selectedPostId ? (
              <div className="text-center py-8 text-muted-foreground">
                Pilih artikel untuk melihat komentar.
              </div>
            ) : sortedComments.length === 0 ? (
              <div
                className="text-center py-8 text-muted-foreground"
                data-ocid="blog.comment_empty_state"
              >
                Tidak ada komentar untuk filter ini.
              </div>
            ) : (
              <div className="space-y-3">
                {sortedComments.map((c, idx) => (
                  <div
                    key={String(c.id)}
                    className={`border border-border p-4 bg-card ${c.level > 0n ? "ml-6 border-l-4 border-l-primary/30" : ""}`}
                    data-ocid={`blog.comment.${idx + 1}`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-semibold text-sm">
                            {c.name}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {c.email}
                          </span>
                          <Badge
                            variant={c.isApproved ? "default" : "secondary"}
                            className="text-xs"
                          >
                            {c.isApproved ? "Disetujui" : "Menunggu"}
                          </Badge>
                          {c.level > 0n && (
                            <Badge variant="outline" className="text-xs">
                              Balasan
                            </Badge>
                          )}
                          <span className="text-xs text-muted-foreground">
                            {fmtDate(c.createdAt)}
                          </span>
                        </div>
                        <p className="text-sm mt-2 line-clamp-3 text-foreground/80">
                          {c.content}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {!c.isApproved && (
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-green-600 border-green-300 hover:bg-green-50"
                            onClick={() => approveMut.mutate(c.id)}
                            disabled={approveMut.isPending}
                            data-ocid={`blog.approve_button.${idx + 1}`}
                          >
                            <Check className="w-3.5 h-3.5" />
                          </Button>
                        )}
                        <Button
                          size="sm"
                          variant="outline"
                          className="text-destructive border-destructive/30 hover:bg-destructive/10"
                          onClick={() => deleteCommentMut.mutate(c.id)}
                          disabled={deleteCommentMut.isPending}
                          data-ocid={`blog.delete_comment_button.${idx + 1}`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete Dialog */}
      <AlertDialog
        open={deleteId !== null}
        onOpenChange={(o) => !o && setDeleteId(null)}
      >
        <AlertDialogContent data-ocid="blog.delete_dialog">
          <AlertDialogHeader>
            <AlertDialogTitle>Hapus Artikel?</AlertDialogTitle>
            <AlertDialogDescription>
              Tindakan ini tidak dapat dibatalkan. Semua komentar terkait juga
              akan dihapus.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-ocid="blog.cancel_button">
              Batal
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deleteId && deleteMut.mutate(deleteId)}
              className="bg-destructive hover:bg-destructive/90"
              data-ocid="blog.confirm_button"
            >
              Hapus
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
