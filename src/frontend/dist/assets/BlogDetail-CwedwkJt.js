import { b as useParams, r as reactExports, j as jsxRuntimeExports, L as Link } from "./index-CCHKn2xg.js";
import { S as SEOHead } from "./SEOHead-CaUrdzOp.js";
import { B as useBlogPost, g as useBlogPosts, A as useBlogCategories, C as useBlogComments, h as useMediaUrl, D as useAddBlogComment, E as useLikeComment, F as useReportComment } from "./useBackend-iwgN5fY8.js";
import { r as readingTime, a as formatDate } from "./formatters-DeOyLkql.js";
import { e as SiWhatsapp, d as SiFacebook, S as SiX } from "./index-8qYZp9nX.js";
import { u as ue } from "./index-p-DJzLLc.js";
import { C as Clock } from "./clock-DjkDoMnN.js";
import { S as Share2 } from "./share-2-CpgWE6gH.js";
import { C as Copy } from "./copy-C5JFC6ck.js";
import { c as createLucideIcon } from "./createLucideIcon-DNEW2LbA.js";
import { C as ChevronDown } from "./chevron-down-C9uTp7BJ.js";
import { B as BookOpen } from "./book-open-BIThnwoo.js";
import "./backend-CjLMck42.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "m15 10 5 5-5 5", key: "qqa56n" }],
  ["path", { d: "M4 4v7a4 4 0 0 0 4 4h12", key: "z08zvw" }]
];
const CornerDownRight = createLucideIcon("corner-down-right", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z", key: "i9b6wo" }],
  ["line", { x1: "4", x2: "4", y1: "22", y2: "15", key: "1cm3nv" }]
];
const Flag = createLucideIcon("flag", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M7 10v12", key: "1qc93n" }],
  [
    "path",
    {
      d: "M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z",
      key: "emmmcr"
    }
  ]
];
const ThumbsUp = createLucideIcon("thumbs-up", __iconNode);
function getUserId() {
  let id = localStorage.getItem("__uid");
  if (!id) {
    id = Math.random().toString(36).slice(2) + Date.now().toString(36);
    localStorage.setItem("__uid", id);
  }
  return id;
}
function buildTOC(html) {
  const div = document.createElement("div");
  div.innerHTML = html;
  const headings = div.querySelectorAll("h2, h3");
  return Array.from(headings).map((h) => {
    var _a;
    return {
      id: h.id || ((_a = h.textContent) == null ? void 0 : _a.replace(/\s+/g, "-").toLowerCase()) || "",
      text: h.textContent || "",
      level: h.tagName === "H2" ? 2 : 3
    };
  });
}
function CommentForm({ postId, parentId, onDone }) {
  const [name, setName] = reactExports.useState("");
  const [email, setEmail] = reactExports.useState("");
  const [content, setContent] = reactExports.useState("");
  const addComment = useAddBlogComment();
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !content) {
      ue.error("Lengkapi semua field");
      return;
    }
    await addComment.mutateAsync({ postId, parentId, name, email, content });
    ue.success("Komentar dikirim dan menunggu moderasi");
    setName("");
    setEmail("");
    setContent("");
    onDone();
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "flex flex-col gap-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          required: true,
          value: name,
          onChange: (e) => setName(e.target.value),
          placeholder: "Nama *",
          className: "border border-input bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-[#CC0000]",
          "data-ocid": "blog.comment.name_input"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          type: "email",
          required: true,
          value: email,
          onChange: (e) => setEmail(e.target.value),
          placeholder: "Email *",
          className: "border border-input bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-[#CC0000]",
          "data-ocid": "blog.comment.email_input"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "textarea",
      {
        required: true,
        rows: 3,
        value: content,
        onChange: (e) => setContent(e.target.value),
        placeholder: "Tulis komentar...",
        className: "border border-input bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-[#CC0000] resize-none",
        "data-ocid": "blog.comment.textarea"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "submit",
          disabled: addComment.isPending,
          className: "bg-[#CC0000] text-white px-5 py-2.5 text-sm font-semibold hover:bg-[#aa0000] disabled:opacity-50 transition-colors",
          "data-ocid": "blog.comment.submit_button",
          children: addComment.isPending ? "Mengirim..." : "Kirim Komentar"
        }
      ),
      parentId !== void 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: onDone,
          className: "border border-input px-4 py-2 text-sm hover:bg-muted transition-colors",
          "data-ocid": "blog.comment.cancel_button",
          children: "Batal"
        }
      )
    ] })
  ] });
}
const REPORT_REASONS = ["Spam", "Ofensif", "Tidak relevan"];
function CommentItem({ comment, all, depth, postId }) {
  const [showReply, setShowReply] = reactExports.useState(false);
  const [showReport, setShowReport] = reactExports.useState(false);
  const [expanded, setExpanded] = reactExports.useState(false);
  const likeComment = useLikeComment();
  const reportComment = useReportComment();
  const userId = getUserId();
  const replies = all.filter(
    (c) => c.parentId !== void 0 && c.parentId === comment.id && c.isApproved
  );
  const initials = comment.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: `${depth > 0 ? "ml-6 border-l-2 border-border pl-4" : ""} flex flex-col gap-3`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 flex-shrink-0 bg-[#CC0000] flex items-center justify-center text-white text-sm font-bold", children: initials }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-sm text-foreground", children: comment.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: formatDate(comment.createdAt) }),
              !comment.isApproved && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs bg-amber-100 text-amber-700 px-1.5 py-0.5", children: "Menunggu moderasi" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground mt-1 leading-relaxed", children: comment.content }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mt-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => likeComment.mutate({
                    commentId: comment.id,
                    userIdentifier: userId
                  }),
                  className: "flex items-center gap-1 text-xs text-muted-foreground hover:text-[#CC0000] transition-colors",
                  "data-ocid": "blog.comment.like_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ThumbsUp, { className: "w-3.5 h-3.5" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: Number(comment.likeCount) })
                  ]
                }
              ),
              depth < 2 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => setShowReply(!showReply),
                  className: "flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors",
                  "data-ocid": "blog.comment.reply_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CornerDownRight, { className: "w-3.5 h-3.5" }),
                    "Balas"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => setShowReport(!showReport),
                    className: "flex items-center gap-1 text-xs text-muted-foreground hover:text-red-500 transition-colors",
                    "data-ocid": "blog.comment.report_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Flag, { className: "w-3.5 h-3.5" }),
                      "Laporkan"
                    ]
                  }
                ),
                showReport && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-full left-0 mt-1 bg-card border border-border shadow-lg z-20 min-w-[160px]", children: REPORT_REASONS.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => {
                      reportComment.mutate({
                        commentId: comment.id,
                        reason: r
                      });
                      ue.success("Laporan terkirim");
                      setShowReport(false);
                    },
                    className: "block w-full text-left px-4 py-2 text-sm hover:bg-muted",
                    children: r
                  },
                  r
                )) })
              ] })
            ] }),
            showReply && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              CommentForm,
              {
                postId,
                parentId: comment.id,
                onDone: () => setShowReply(false)
              }
            ) })
          ] })
        ] }),
        replies.length > 0 && depth < 2 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3", children: [
          (expanded ? replies : replies.slice(0, 2)).map((r) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            CommentItem,
            {
              comment: r,
              all,
              depth: depth + 1,
              postId
            },
            r.id.toString()
          )),
          replies.length > 2 && !expanded && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => setExpanded(true),
              className: "flex items-center gap-1 ml-6 text-xs text-[#CC0000] hover:underline",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-3.5 h-3.5" }),
                "Tampilkan ",
                replies.length - 2,
                " balasan lainnya"
              ]
            }
          )
        ] })
      ]
    }
  );
}
function RelatedCard({
  post,
  categories
}) {
  const coverUrl = useMediaUrl(post.coverId);
  const cat = categories.find((c) => c.id === post.categoryId);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Link,
    {
      to: "/blog/$slug",
      params: { slug: post.slug },
      className: "group flex gap-3 items-start hover:bg-muted/50 p-2 transition-colors",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-16 flex-shrink-0 bg-muted overflow-hidden", children: coverUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: coverUrl,
            alt: post.title,
            className: "w-full h-full object-cover group-hover:scale-105 transition-transform"
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-5 h-5 text-muted-foreground" }) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          cat && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-[#CC0000] font-semibold", children: cat.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground line-clamp-2", children: post.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: formatDate(post.createdAt) })
        ] })
      ]
    }
  );
}
function BlogDetail() {
  const { slug } = useParams({ strict: false });
  const { data: post, isLoading } = useBlogPost(slug);
  const { data: allPosts } = useBlogPosts();
  const { data: categories } = useBlogCategories();
  const { data: comments } = useBlogComments(post == null ? void 0 : post.id);
  const [showCommentForm, setShowCommentForm] = reactExports.useState(false);
  const coverUrl = useMediaUrl(post == null ? void 0 : post.coverId);
  const toc = reactExports.useMemo(() => {
    if (!(post == null ? void 0 : post.content)) return [];
    return buildTOC(post.content);
  }, [post == null ? void 0 : post.content]);
  const relatedPosts = reactExports.useMemo(() => {
    if (!post || !allPosts) return [];
    return allPosts.filter(
      (p) => p.isActive && p.categoryId === post.categoryId && p.id !== post.id
    ).slice(0, 4);
  }, [post, allPosts]);
  const topLevelComments = (comments ?? []).filter(
    (c) => c.isApproved && (c.parentId === void 0 || c.parentId === null)
  );
  const pageUrl = typeof window !== "undefined" ? window.location.href : "";
  reactExports.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 sm:px-6 py-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "animate-pulse space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-8 bg-muted w-3/4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-video bg-muted" }),
      [1, 2, 3, 4, 5, 6].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4 bg-muted" }, `skel-${n}`))
    ] }) });
  }
  if (!post) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 sm:px-6 py-20 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg text-muted-foreground", children: "Artikel tidak ditemukan." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/blog", className: "text-[#CC0000] underline mt-4 inline-block", children: "← Kembali ke Blog" })
    ] });
  }
  const category = (categories ?? []).find((c) => c.id === post.categoryId);
  const mins = readingTime(post.content);
  const shareLinks = [
    {
      icon: SiWhatsapp,
      href: `https://wa.me/?text=${encodeURIComponent(`${post.title} ${pageUrl}`)}`,
      label: "WhatsApp",
      color: "bg-[#398E3D]"
    },
    {
      icon: SiFacebook,
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(pageUrl)}`,
      label: "Facebook",
      color: "bg-[#1877F2]"
    },
    {
      icon: SiX,
      href: `https://x.com/intent/tweet?url=${encodeURIComponent(pageUrl)}&text=${encodeURIComponent(post.title)}`,
      label: "X (Twitter)",
      color: "bg-[#262729]"
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SEOHead,
      {
        title: `${post.title} – Mitsubishi Srikandi Subang`,
        description: post.summary
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 sm:px-6 py-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-xs text-muted-foreground mb-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "hover:text-foreground", children: "Beranda" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "/" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/blog", className: "hover:text-foreground", children: "Blog" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "/" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground truncate max-w-[200px]", children: post.title })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-4 flex items-center gap-2 flex-wrap", children: category && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-[#CC0000] uppercase tracking-wide bg-[#CC0000]/10 px-2 py-0.5", children: category.name }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl md:text-3xl font-bold text-foreground font-display leading-tight mb-4", children: post.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 text-sm text-muted-foreground mb-6 flex-wrap", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: post.author }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "·" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: formatDate(post.createdAt) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "·" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3.5 h-3.5" }),
              mins,
              " mnt baca"
            ] })
          ] }),
          coverUrl && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-video overflow-hidden mb-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: coverUrl,
              alt: post.title,
              className: "w-full h-full object-cover"
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-8 flex-wrap", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Share2, { className: "w-4 h-4 text-muted-foreground" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: "Bagikan:" }),
            shareLinks.map(({ icon: Icon, href, label, color }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "a",
              {
                href,
                target: "_blank",
                rel: "noopener noreferrer",
                className: `${color} text-white px-3 py-1.5 text-xs font-semibold flex items-center gap-1.5 hover:opacity-80 transition-opacity`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-3.5 h-3.5" }),
                  label
                ]
              },
              label
            )),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => {
                  navigator.clipboard.writeText(pageUrl);
                  ue.success("Link disalin!");
                },
                className: "border border-input px-3 py-1.5 text-xs font-semibold flex items-center gap-1.5 hover:bg-muted transition-colors",
                "data-ocid": "blog.copy_link_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "w-3.5 h-3.5" }),
                  "Salin Link"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "prose prose-sm md:prose-base max-w-none text-foreground",
              dangerouslySetInnerHTML: { __html: post.content }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-12", id: "komentar", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-xl font-bold text-foreground mb-6", children: [
              "Komentar (",
              topLevelComments.length,
              ")"
            ] }),
            !showCommentForm ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setShowCommentForm(true),
                className: "mb-6 border border-[#CC0000] text-[#CC0000] px-5 py-2.5 text-sm font-semibold hover:bg-[#CC0000] hover:text-white transition-colors",
                "data-ocid": "blog.add_comment_button",
                children: "+ Tulis Komentar"
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6 bg-muted/40 p-5 border border-border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-foreground mb-4", children: "Tulis Komentar" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                CommentForm,
                {
                  postId: post.id,
                  onDone: () => setShowCommentForm(false)
                }
              )
            ] }),
            topLevelComments.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "text-center py-10 text-muted-foreground",
                "data-ocid": "blog.comments.empty_state",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Belum ada komentar. Jadilah yang pertama!" })
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-6", children: topLevelComments.sort((a, b) => Number(b.createdAt - a.createdAt)).map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              CommentItem,
              {
                comment: c,
                all: comments ?? [],
                depth: 0,
                postId: post.id
              },
              c.id.toString()
            )) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "flex flex-col gap-6", children: [
          toc.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border p-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-bold text-foreground text-sm mb-3", children: "Daftar Isi" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-1.5", children: toc.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "li",
              {
                className: item.level === 3 ? "ml-4" : "",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "a",
                  {
                    href: `#${item.id}`,
                    className: "text-sm text-muted-foreground hover:text-[#CC0000] transition-colors",
                    children: item.text
                  }
                )
              },
              item.id
            )) })
          ] }),
          relatedPosts.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border p-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-bold text-foreground text-sm mb-3", children: "Artikel Terkait" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-1", children: relatedPosts.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              RelatedCard,
              {
                post: p,
                categories: categories ?? []
              },
              p.id.toString()
            )) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border p-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-bold text-foreground text-sm mb-3", children: "Penulis" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 bg-[#CC0000] flex items-center justify-center text-white font-bold flex-shrink-0", children: post.author.charAt(0).toUpperCase() }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm text-foreground", children: post.author }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Mitsubishi Srikandi Subang" })
              ] })
            ] })
          ] })
        ] })
      ] })
    ] }) })
  ] });
}
export {
  BlogDetail as default
};
