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
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-Dm2qZcaE.js";
import { S as Switch } from "./switch-JaxpeNy8.js";
import { T as Tabs, a as TabsList, b as TabsTrigger, c as TabsContent } from "./tabs-D-BFWUu7.js";
import { T as Textarea } from "./textarea-DNxmBAsk.js";
import { u as ue } from "./index-p-DJzLLc.js";
import { P as Plus } from "./plus-25Jw_v0P.js";
import { B as BookOpen } from "./book-open-BIThnwoo.js";
import { M as MessageSquare } from "./message-square-wzpa0VF6.js";
import { P as Pencil } from "./pencil-CmGDymy5.js";
import { T as Trash2 } from "./trash-2-b0KBPQuY.js";
import { C as ChevronUp } from "./chevron-up-Cp7J4rVk.js";
import { C as ChevronDown } from "./chevron-down-C9uTp7BJ.js";
import { c as createLucideIcon } from "./createLucideIcon-DNEW2LbA.js";
import { C as Check } from "./check-Dn-kuPRO.js";
import "./skeleton-DJWuaT-d.js";
import "./utils-2v2HxlWs.js";
import "./useBackend-iwgN5fY8.js";
import "./x-DbQKukdp.js";
import "./image-Kz2tds3X.js";
import "./index-BZtuJiVm.js";
import "./index-tug3g4qO.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z",
      key: "sc7q7i"
    }
  ]
];
const Funnel = createLucideIcon("funnel", __iconNode);
function slugify(text) {
  return text.toLowerCase().replace(/[^a-z0-9\s-]/g, "").trim().replace(/\s+/g, "-").replace(/-+/g, "-");
}
function fmtDate(ms) {
  if (ms === null || ms === void 0 || ms === "" || ms === 0n) return "-";
  try {
    const num = typeof ms === "bigint" ? Number(ms) : typeof ms === "string" ? Number(ms) : ms;
    if (Number.isNaN(num) || num === 0) return "-";
    const msNum = num > 1e15 ? num / 1e6 : num > 1e12 ? num : num * 1e3;
    const d = new Date(msNum);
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
const emptyForm = () => ({
  title: "",
  slug: "",
  categoryId: "",
  author: "",
  summary: "",
  content: "",
  coverId: void 0,
  isActive: true,
  metaTitle: "",
  metaDescription: "",
  metaKeywords: "",
  canonicalUrl: "",
  ogImageId: void 0
});
function BlogAdmin() {
  const { actor, isFetching } = useActor(createActor);
  const qc = useQueryClient();
  const { data: posts = [], isLoading } = useQuery({
    queryKey: ["blogPosts"],
    queryFn: async () => actor ? actor.listBlogPosts() : [],
    enabled: !!actor && !isFetching
  });
  const { data: categories = [] } = useQuery({
    queryKey: ["blogCategories"],
    queryFn: async () => actor ? actor.listBlogCategories() : [],
    enabled: !!actor && !isFetching
  });
  const [dialogOpen, setDialogOpen] = reactExports.useState(false);
  const [editId, setEditId] = reactExports.useState(null);
  const [form, setForm] = reactExports.useState(emptyForm());
  const [deleteId, setDeleteId] = reactExports.useState(null);
  const [newCategoryName, setNewCategoryName] = reactExports.useState("");
  const [addCatOpen, setAddCatOpen] = reactExports.useState(false);
  const [commentDialogOpen, setCommentDialogOpen] = reactExports.useState(false);
  const [selectedPostId, setSelectedPostId] = reactExports.useState(null);
  const [commentFilter, setCommentFilter] = reactExports.useState("all");
  const { data: comments = [] } = useQuery({
    queryKey: ["comments", selectedPostId == null ? void 0 : selectedPostId.toString()],
    queryFn: async () => actor && selectedPostId ? actor.listCommentsByPost(selectedPostId) : [],
    enabled: !!actor && !isFetching && !!selectedPostId
  });
  const addCategoryMut = useMutation({
    mutationFn: async (name) => {
      if (!actor) throw new Error("No actor");
      return actor.addBlogCategory(name, slugify(name));
    },
    onSuccess: (cat) => {
      qc.invalidateQueries({ queryKey: ["blogCategories"] });
      setForm((f) => ({ ...f, categoryId: cat.id.toString() }));
      setNewCategoryName("");
      setAddCatOpen(false);
      ue.success("Kategori ditambahkan");
    },
    onError: () => ue.error("Gagal menambah kategori")
  });
  const addMut = useMutation({
    mutationFn: async ({ f, isActive }) => {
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
        BigInt(posts.length)
      );
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["blogPosts"] });
      ue.success("Artikel berhasil disimpan");
      setDialogOpen(false);
    },
    onError: () => ue.error("Gagal menyimpan artikel")
  });
  const updateMut = useMutation({
    mutationFn: async ({
      id,
      f,
      isActive
    }) => {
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
        BigInt(0)
      );
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["blogPosts"] });
      ue.success("Artikel diperbarui");
      setDialogOpen(false);
    },
    onError: () => ue.error("Gagal memperbarui artikel")
  });
  const deleteMut = useMutation({
    mutationFn: async (id) => {
      if (!actor) throw new Error("No actor");
      return actor.deleteBlogPost(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["blogPosts"] });
      ue.success("Artikel dihapus");
      setDeleteId(null);
    },
    onError: () => ue.error("Gagal menghapus artikel")
  });
  const approveMut = useMutation({
    mutationFn: async (id) => {
      if (!actor) throw new Error("No actor");
      return actor.approveComment(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["comments"] });
      ue.success("Komentar disetujui");
    },
    onError: () => ue.error("Gagal menyetujui komentar")
  });
  const deleteCommentMut = useMutation({
    mutationFn: async (id) => {
      if (!actor) throw new Error("No actor");
      return actor.deleteComment(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["comments"] });
      ue.success("Komentar dihapus");
    },
    onError: () => ue.error("Gagal menghapus komentar")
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
      categoryId: p.categoryId.toString(),
      author: p.author,
      summary: p.summary,
      content: p.content,
      coverId: p.coverId ? BigInt(p.coverId) : void 0,
      isActive: p.isActive,
      metaTitle: "",
      metaDescription: "",
      metaKeywords: "",
      canonicalUrl: "",
      ogImageId: void 0
    });
    setDialogOpen(true);
  }, []);
  const submit = (isActive) => {
    if (!form.title || !form.slug) {
      ue.error("Judul dan slug wajib diisi");
      return;
    }
    if (editId != null) updateMut.mutate({ id: editId, f: form, isActive });
    else addMut.mutate({ f: form, isActive });
  };
  const sorted = [...posts].sort(
    (a, b) => Number(b.createdAt) - Number(a.createdAt)
  );
  const published = posts.filter((p) => p.isActive).length;
  const draft = posts.filter((p) => !p.isActive).length;
  const getCategoryName = (id) => {
    var _a;
    return ((_a = categories.find((c) => c.id === id)) == null ? void 0 : _a.name) ?? "-";
  };
  const filteredComments = comments.filter((c) => {
    if (commentFilter === "pending") return !c.isApproved && !c.isDeleted;
    if (commentFilter === "approved") return c.isApproved && !c.isDeleted;
    if (commentFilter === "reported") return false;
    return !c.isDeleted;
  });
  const sortedComments = [...filteredComments].sort(
    (a, b) => Number(b.createdAt) - Number(a.createdAt)
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 sm:px-6 py-8 space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold font-display", children: "Blog & Artikel" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "Kelola artikel dan moderasi komentar" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          onClick: openAdd,
          className: "flex items-center gap-2",
          "data-ocid": "blog.add_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
            " Tambah Artikel"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-4", children: [
      { label: "Total Post", val: posts.length },
      { label: "Published", val: published },
      { label: "Draft", val: draft }
    ].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border p-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: s.label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold mt-1", children: s.val })
    ] }, s.label)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border overflow-hidden", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-8 text-center text-muted-foreground", children: "Memuat data..." }) : sorted.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-12 text-center", "data-ocid": "blog.empty_state", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-12 h-12 mx-auto text-muted-foreground mb-3" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Belum ada artikel. Tambah artikel pertama." })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-muted/50 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium", children: "Cover" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium", children: "Judul" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium hidden md:table-cell", children: "Kategori" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium hidden md:table-cell", children: "Penulis" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium", children: "Status" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium hidden sm:table-cell", children: "Tanggal" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-3 font-medium", children: "Aksi" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: sorted.map((p, idx) => {
        var _a, _b;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "tr",
          {
            className: "border-b border-border hover:bg-muted/30 transition-colors",
            "data-ocid": `blog.item.${idx + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: ((_b = (_a = p.coverId) == null ? void 0 : _a.startsWith) == null ? void 0 : _b.call(_a, "https://")) ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: p.coverId,
                  alt: p.title,
                  className: "w-14 h-10 object-cover"
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-10 bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-4 h-4 text-muted-foreground" }) }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-medium max-w-[180px] truncate", children: p.title }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground hidden md:table-cell", children: getCategoryName(p.categoryId) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground hidden md:table-cell", children: p.author }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: p.isActive ? "default" : "secondary", children: p.isActive ? "Published" : "Draft" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground hidden sm:table-cell", children: fmtDate(p.createdAt) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-end gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    size: "sm",
                    variant: "outline",
                    onClick: () => {
                      setSelectedPostId(p.id);
                      setCommentDialogOpen(true);
                    },
                    title: "Moderasi komentar",
                    "data-ocid": `blog.comment_button.${idx + 1}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSquare, { className: "w-3.5 h-3.5" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    size: "sm",
                    variant: "outline",
                    onClick: () => openEdit(p),
                    "data-ocid": `blog.edit_button.${idx + 1}`,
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
                    "data-ocid": `blog.delete_button.${idx + 1}`,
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
        "data-ocid": "blog.dialog",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: editId ? "Edit Artikel" : "Tambah Artikel" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Tabs, { defaultValue: "artikel", className: "pt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsList, { className: "mb-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(TabsTrigger, { value: "artikel", "data-ocid": "blog.artikel_tab", children: "Artikel" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TabsTrigger, { value: "seo", "data-ocid": "blog.seo_tab", children: "SEO" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsContent, { value: "artikel", className: "space-y-5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Cover Artikel" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  MediaPicker,
                  {
                    value: form.coverId,
                    onChange: (v) => setForm((f) => ({ ...f, coverId: v })),
                    accept: "image",
                    label: "Pilih Cover"
                  }
                ) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "blog-title", children: "Judul *" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "blog-title",
                      value: form.title,
                      onChange: (e) => setForm((f) => ({
                        ...f,
                        title: e.target.value,
                        slug: slugify(e.target.value)
                      })),
                      placeholder: "Judul artikel...",
                      className: "mt-1",
                      "data-ocid": "blog.title_input"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "blog-slug", children: "Slug *" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "blog-slug",
                      value: form.slug,
                      onChange: (e) => setForm((f) => ({ ...f, slug: slugify(e.target.value) })),
                      placeholder: "slug-artikel",
                      className: "mt-1 font-mono text-sm",
                      "data-ocid": "blog.slug_input"
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Kategori" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 mt-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Select,
                      {
                        value: form.categoryId,
                        onValueChange: (v) => setForm((f) => ({ ...f, categoryId: v })),
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "blog.category_select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Pilih kategori" }) }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: categories.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                            SelectItem,
                            {
                              value: c.id.toString(),
                              children: c.name
                            },
                            String(c.id)
                          )) })
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        type: "button",
                        variant: "outline",
                        size: "sm",
                        onClick: () => setAddCatOpen((v) => !v),
                        title: "Tambah kategori baru",
                        children: addCatOpen ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "w-4 h-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-4 h-4" })
                      }
                    )
                  ] }),
                  addCatOpen && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 mt-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        value: newCategoryName,
                        onChange: (e) => setNewCategoryName(e.target.value),
                        placeholder: "Nama kategori baru",
                        className: "text-sm",
                        "data-ocid": "blog.new_category_input"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        type: "button",
                        size: "sm",
                        onClick: () => newCategoryName.trim() && addCategoryMut.mutate(newCategoryName.trim()),
                        disabled: addCategoryMut.isPending,
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" })
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "blog-author", children: "Penulis" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "blog-author",
                      value: form.author,
                      onChange: (e) => setForm((f) => ({ ...f, author: e.target.value })),
                      placeholder: "Nama penulis",
                      className: "mt-1",
                      "data-ocid": "blog.author_input"
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "blog-summary", children: "Ringkasan Artikel" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Textarea,
                  {
                    id: "blog-summary",
                    value: form.summary,
                    onChange: (e) => setForm((f) => ({ ...f, summary: e.target.value })),
                    placeholder: "Ringkasan singkat artikel...",
                    rows: 3,
                    className: "mt-1 resize-none",
                    "data-ocid": "blog.summary_input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Isi Artikel" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  RichTextEditor,
                  {
                    value: form.content,
                    onChange: (v) => setForm((f) => ({ ...f, content: v })),
                    placeholder: "Tulis isi artikel di sini...",
                    minHeight: 400
                  }
                ) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Switch,
                  {
                    id: "blog-active",
                    checked: form.isActive,
                    onCheckedChange: (v) => setForm((f) => ({ ...f, isActive: v })),
                    "data-ocid": "blog.active_switch"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "blog-active", children: "Aktif / Published" })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsContent, { value: "seo", className: "space-y-4", children: [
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
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "OG Image" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  MediaPicker,
                  {
                    value: form.ogImageId,
                    onChange: (v) => setForm((f) => ({ ...f, ogImageId: v })),
                    accept: "image",
                    label: "Pilih OG Image"
                  }
                ) })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 justify-end pt-4 border-t border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                onClick: () => setDialogOpen(false),
                "data-ocid": "blog.cancel_button",
                children: "Batal"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "secondary",
                onClick: () => submit(false),
                disabled: addMut.isPending || updateMut.isPending,
                "data-ocid": "blog.draft_button",
                children: "Simpan Draft"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                onClick: () => submit(true),
                disabled: addMut.isPending || updateMut.isPending,
                "data-ocid": "blog.submit_button",
                children: "Publish"
              }
            )
          ] })
        ]
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Dialog,
      {
        open: commentDialogOpen,
        onOpenChange: (o) => {
          setCommentDialogOpen(o);
          if (!o) setSelectedPostId(null);
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          DialogContent,
          {
            className: "max-w-3xl max-h-[85vh] overflow-y-auto",
            "data-ocid": "blog.comment_dialog",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSquare, { className: "w-5 h-5" }),
                " Moderasi Komentar"
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 pt-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Pilih Artikel" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Select,
                    {
                      value: (selectedPostId == null ? void 0 : selectedPostId.toString()) ?? "",
                      onValueChange: (v) => setSelectedPostId(BigInt(v)),
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          SelectTrigger,
                          {
                            className: "mt-1",
                            "data-ocid": "blog.comment_post_select",
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Pilih artikel..." })
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: posts.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: p.id.toString(), children: p.title }, String(p.id))) })
                      ]
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Funnel, { className: "w-4 h-4 text-muted-foreground" }),
                  ["all", "pending", "approved", "reported"].map((f) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      size: "sm",
                      variant: commentFilter === f ? "default" : "outline",
                      onClick: () => setCommentFilter(f),
                      "data-ocid": `blog.comment_filter.${f}`,
                      children: f === "all" ? "Semua" : f === "pending" ? "Menunggu" : f === "approved" ? "Disetujui" : "Dilaporkan"
                    },
                    f
                  ))
                ] }),
                !selectedPostId ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center py-8 text-muted-foreground", children: "Pilih artikel untuk melihat komentar." }) : sortedComments.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "text-center py-8 text-muted-foreground",
                    "data-ocid": "blog.comment_empty_state",
                    children: "Tidak ada komentar untuk filter ini."
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: sortedComments.map((c, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: `border border-border p-4 bg-card ${c.level > 0n ? "ml-6 border-l-4 border-l-primary/30" : ""}`,
                    "data-ocid": `blog.comment.${idx + 1}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-sm", children: c.name }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: c.email }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            Badge,
                            {
                              variant: c.isApproved ? "default" : "secondary",
                              className: "text-xs",
                              children: c.isApproved ? "Disetujui" : "Menunggu"
                            }
                          ),
                          c.level > 0n && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", className: "text-xs", children: "Balasan" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: fmtDate(c.createdAt) })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm mt-2 line-clamp-3 text-foreground/80", children: c.content })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 shrink-0", children: [
                        !c.isApproved && /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Button,
                          {
                            size: "sm",
                            variant: "outline",
                            className: "text-green-600 border-green-300 hover:bg-green-50",
                            onClick: () => approveMut.mutate(c.id),
                            disabled: approveMut.isPending,
                            "data-ocid": `blog.approve_button.${idx + 1}`,
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-3.5 h-3.5" })
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Button,
                          {
                            size: "sm",
                            variant: "outline",
                            className: "text-destructive border-destructive/30 hover:bg-destructive/10",
                            onClick: () => deleteCommentMut.mutate(c.id),
                            disabled: deleteCommentMut.isPending,
                            "data-ocid": `blog.delete_comment_button.${idx + 1}`,
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5" })
                          }
                        )
                      ] })
                    ] })
                  },
                  String(c.id)
                )) })
              ] })
            ]
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      AlertDialog,
      {
        open: deleteId !== null,
        onOpenChange: (o) => !o && setDeleteId(null),
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogContent, { "data-ocid": "blog.delete_dialog", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogHeader, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTitle, { children: "Hapus Artikel?" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogDescription, { children: "Tindakan ini tidak dapat dibatalkan. Semua komentar terkait juga akan dihapus." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogFooter, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogCancel, { "data-ocid": "blog.cancel_button", children: "Batal" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              AlertDialogAction,
              {
                onClick: () => deleteId && deleteMut.mutate(deleteId),
                className: "bg-destructive hover:bg-destructive/90",
                "data-ocid": "blog.confirm_button",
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
  BlogAdmin as default
};
