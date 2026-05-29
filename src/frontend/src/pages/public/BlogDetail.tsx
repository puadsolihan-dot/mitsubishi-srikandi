import { SEOHead } from "@/components/SEOHead";
import {
  useAddBlogComment,
  useBlogCategories,
  useBlogComments,
  useBlogPost,
  useBlogPosts,
  useLikeComment,
  useMediaUrl,
  useReportComment,
} from "@/hooks/useBackend";
import type { BlogCategory, BlogComment, BlogPost } from "@/hooks/useBackend";
import { formatDate, readingTime } from "@/utils/formatters";
import { Link, useParams } from "@tanstack/react-router";
import {
  BookOpen,
  ChevronDown,
  Clock,
  Copy,
  CornerDownRight,
  Flag,
  Share2,
  ThumbsUp,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { SiFacebook, SiWhatsapp, SiX } from "react-icons/si";
import { toast } from "sonner";

function getUserId(): string {
  let id = localStorage.getItem("__uid");
  if (!id) {
    id = Math.random().toString(36).slice(2) + Date.now().toString(36);
    localStorage.setItem("__uid", id);
  }
  return id;
}

function buildTOC(html: string): { id: string; text: string; level: number }[] {
  const div = document.createElement("div");
  div.innerHTML = html;
  const headings = div.querySelectorAll("h2, h3");
  return Array.from(headings).map((h) => ({
    id: h.id || h.textContent?.replace(/\s+/g, "-").toLowerCase() || "",
    text: h.textContent || "",
    level: h.tagName === "H2" ? 2 : 3,
  }));
}

interface CommentFormProps {
  postId: bigint;
  parentId?: bigint;
  onDone: () => void;
}
function CommentForm({ postId, parentId, onDone }: CommentFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [content, setContent] = useState("");
  const addComment = useAddBlogComment();
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !content) {
      toast.error("Lengkapi semua field");
      return;
    }
    await addComment.mutateAsync({ postId, parentId, name, email, content });
    toast.success("Komentar dikirim dan menunggu moderasi");
    setName("");
    setEmail("");
    setContent("");
    onDone();
  };
  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Nama *"
          className="border border-input bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-[#CC0000]"
          data-ocid="blog.comment.name_input"
        />
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email *"
          className="border border-input bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-[#CC0000]"
          data-ocid="blog.comment.email_input"
        />
      </div>
      <textarea
        required
        rows={3}
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Tulis komentar..."
        className="border border-input bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-[#CC0000] resize-none"
        data-ocid="blog.comment.textarea"
      />
      <div className="flex gap-2">
        <button
          type="submit"
          disabled={addComment.isPending}
          className="bg-[#CC0000] text-white px-5 py-2.5 text-sm font-semibold hover:bg-[#aa0000] disabled:opacity-50 transition-colors"
          data-ocid="blog.comment.submit_button"
        >
          {addComment.isPending ? "Mengirim..." : "Kirim Komentar"}
        </button>
        {parentId !== undefined && (
          <button
            type="button"
            onClick={onDone}
            className="border border-input px-4 py-2 text-sm hover:bg-muted transition-colors"
            data-ocid="blog.comment.cancel_button"
          >
            Batal
          </button>
        )}
      </div>
    </form>
  );
}

const REPORT_REASONS = ["Spam", "Ofensif", "Tidak relevan"];

interface CommentItemProps {
  comment: BlogComment;
  all: BlogComment[];
  depth: number;
  postId: bigint;
}
function CommentItem({ comment, all, depth, postId }: CommentItemProps) {
  const [showReply, setShowReply] = useState(false);
  const [showReport, setShowReport] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const likeComment = useLikeComment();
  const reportComment = useReportComment();
  const userId = getUserId();
  const replies = all.filter(
    (c) =>
      c.parentId !== undefined && c.parentId === comment.id && c.isApproved,
  );
  const initials = comment.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return (
    <div
      className={`${depth > 0 ? "ml-6 border-l-2 border-border pl-4" : ""} flex flex-col gap-3`}
    >
      <div className="flex items-start gap-3">
        <div className="w-9 h-9 flex-shrink-0 bg-[#CC0000] flex items-center justify-center text-white text-sm font-bold">
          {initials}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-semibold text-sm text-foreground">
              {comment.name}
            </span>
            <span className="text-xs text-muted-foreground">
              {formatDate(comment.createdAt)}
            </span>
            {!comment.isApproved && (
              <span className="text-xs bg-amber-100 text-amber-700 px-1.5 py-0.5">
                Menunggu moderasi
              </span>
            )}
          </div>
          <p className="text-sm text-foreground mt-1 leading-relaxed">
            {comment.content}
          </p>
          <div className="flex items-center gap-3 mt-2">
            <button
              type="button"
              onClick={() =>
                likeComment.mutate({
                  commentId: comment.id,
                  userIdentifier: userId,
                })
              }
              className="flex items-center gap-1 text-xs text-muted-foreground hover:text-[#CC0000] transition-colors"
              data-ocid="blog.comment.like_button"
            >
              <ThumbsUp className="w-3.5 h-3.5" />
              <span>{Number(comment.likeCount)}</span>
            </button>
            {depth < 2 && (
              <button
                type="button"
                onClick={() => setShowReply(!showReply)}
                className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
                data-ocid="blog.comment.reply_button"
              >
                <CornerDownRight className="w-3.5 h-3.5" />
                Balas
              </button>
            )}
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowReport(!showReport)}
                className="flex items-center gap-1 text-xs text-muted-foreground hover:text-red-500 transition-colors"
                data-ocid="blog.comment.report_button"
              >
                <Flag className="w-3.5 h-3.5" />
                Laporkan
              </button>
              {showReport && (
                <div className="absolute top-full left-0 mt-1 bg-card border border-border shadow-lg z-20 min-w-[160px]">
                  {REPORT_REASONS.map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => {
                        reportComment.mutate({
                          commentId: comment.id,
                          reason: r,
                        });
                        toast.success("Laporan terkirim");
                        setShowReport(false);
                      }}
                      className="block w-full text-left px-4 py-2 text-sm hover:bg-muted"
                    >
                      {r}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
          {showReply && (
            <div className="mt-3">
              <CommentForm
                postId={postId}
                parentId={comment.id}
                onDone={() => setShowReply(false)}
              />
            </div>
          )}
        </div>
      </div>
      {replies.length > 0 && depth < 2 && (
        <div className="flex flex-col gap-3">
          {(expanded ? replies : replies.slice(0, 2)).map((r) => (
            <CommentItem
              key={r.id.toString()}
              comment={r}
              all={all}
              depth={depth + 1}
              postId={postId}
            />
          ))}
          {replies.length > 2 && !expanded && (
            <button
              type="button"
              onClick={() => setExpanded(true)}
              className="flex items-center gap-1 ml-6 text-xs text-[#CC0000] hover:underline"
            >
              <ChevronDown className="w-3.5 h-3.5" />
              Tampilkan {replies.length - 2} balasan lainnya
            </button>
          )}
        </div>
      )}
    </div>
  );
}

function RelatedCard({
  post,
  categories,
}: { post: BlogPost; categories: BlogCategory[] }) {
  const coverUrl = useMediaUrl(post.coverId);
  const cat = categories.find((c) => c.id === post.categoryId);
  return (
    <Link
      to="/blog/$slug"
      params={{ slug: post.slug }}
      className="group flex gap-3 items-start hover:bg-muted/50 p-2 transition-colors"
    >
      <div className="w-20 h-16 flex-shrink-0 bg-muted overflow-hidden">
        {coverUrl ? (
          <img
            src={coverUrl}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <BookOpen className="w-5 h-5 text-muted-foreground" />
          </div>
        )}
      </div>
      <div className="flex-1 min-w-0">
        {cat && (
          <p className="text-xs text-[#CC0000] font-semibold">{cat.name}</p>
        )}
        <p className="text-sm font-medium text-foreground line-clamp-2">
          {post.title}
        </p>
        <p className="text-xs text-muted-foreground mt-0.5">
          {formatDate(post.createdAt)}
        </p>
      </div>
    </Link>
  );
}

export default function BlogDetail() {
  const { slug } = useParams({ strict: false }) as { slug: string };
  const { data: post, isLoading } = useBlogPost(slug);
  const { data: allPosts } = useBlogPosts();
  const { data: categories } = useBlogCategories();
  const { data: comments } = useBlogComments(post?.id);
  const [showCommentForm, setShowCommentForm] = useState(false);
  const coverUrl = useMediaUrl(post?.coverId);

  const toc = useMemo(() => {
    if (!post?.content) return [];
    return buildTOC(post.content);
  }, [post?.content]);
  const relatedPosts = useMemo(() => {
    if (!post || !allPosts) return [];
    return allPosts
      .filter(
        (p) =>
          p.isActive && p.categoryId === post.categoryId && p.id !== post.id,
      )
      .slice(0, 4);
  }, [post, allPosts]);

  const topLevelComments = (comments ?? []).filter(
    (c) => c.isApproved && (c.parentId === undefined || c.parentId === null),
  );
  const pageUrl = typeof window !== "undefined" ? window.location.href : "";

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 sm:px-6 py-10">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-muted w-3/4" />
          <div className="aspect-video bg-muted" />
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={`skel-${n}`} className="h-4 bg-muted" />
          ))}
        </div>
      </div>
    );
  }
  if (!post) {
    return (
      <div className="container mx-auto px-4 sm:px-6 py-20 text-center">
        <p className="text-lg text-muted-foreground">
          Artikel tidak ditemukan.
        </p>
        <Link to="/blog" className="text-[#CC0000] underline mt-4 inline-block">
          ← Kembali ke Blog
        </Link>
      </div>
    );
  }

  const category = (categories ?? []).find((c) => c.id === post.categoryId);
  const mins = readingTime(post.content);
  const shareLinks = [
    {
      icon: SiWhatsapp,
      href: `https://wa.me/?text=${encodeURIComponent(`${post.title} ${pageUrl}`)}`,
      label: "WhatsApp",
      color: "bg-[#398E3D]",
    },
    {
      icon: SiFacebook,
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(pageUrl)}`,
      label: "Facebook",
      color: "bg-[#1877F2]",
    },
    {
      icon: SiX,
      href: `https://x.com/intent/tweet?url=${encodeURIComponent(pageUrl)}&text=${encodeURIComponent(post.title)}`,
      label: "X (Twitter)",
      color: "bg-[#262729]",
    },
  ];

  return (
    <>
      <SEOHead
        title={`${post.title} – Mitsubishi Srikandi Subang`}
        description={post.summary}
      />
      <div>
        <div className="container mx-auto px-4 sm:px-6 py-8">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-4">
            <Link to="/" className="hover:text-foreground">
              Beranda
            </Link>
            <span>/</span>
            <Link to="/blog" className="hover:text-foreground">
              Blog
            </Link>
            <span>/</span>
            <span className="text-foreground truncate max-w-[200px]">
              {post.title}
            </span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-10">
            <article>
              <div className="mb-4 flex items-center gap-2 flex-wrap">
                {category && (
                  <span className="text-xs font-semibold text-[#CC0000] uppercase tracking-wide bg-[#CC0000]/10 px-2 py-0.5">
                    {category.name}
                  </span>
                )}
              </div>
              <h1 className="text-2xl md:text-3xl font-bold text-foreground font-display leading-tight mb-4">
                {post.title}
              </h1>
              <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6 flex-wrap">
                <span>{post.author}</span>
                <span>·</span>
                <span>{formatDate(post.createdAt)}</span>
                <span>·</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {mins} mnt baca
                </span>
              </div>
              {coverUrl && (
                <div className="aspect-video overflow-hidden mb-8">
                  <img
                    src={coverUrl}
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <div className="flex items-center gap-2 mb-8 flex-wrap">
                <Share2 className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">Bagikan:</span>
                {shareLinks.map(({ icon: Icon, href, label, color }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${color} text-white px-3 py-1.5 text-xs font-semibold flex items-center gap-1.5 hover:opacity-80 transition-opacity`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {label}
                  </a>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText(pageUrl);
                    toast.success("Link disalin!");
                  }}
                  className="border border-input px-3 py-1.5 text-xs font-semibold flex items-center gap-1.5 hover:bg-muted transition-colors"
                  data-ocid="blog.copy_link_button"
                >
                  <Copy className="w-3.5 h-3.5" />
                  Salin Link
                </button>
              </div>
              <div
                className="prose prose-sm md:prose-base max-w-none text-foreground"
                // biome-ignore lint/security/noDangerouslySetInnerHtml: rich text content from admin
                dangerouslySetInnerHTML={{ __html: post.content }}
              />
              <div className="mt-12" id="komentar">
                <h2 className="text-xl font-bold text-foreground mb-6">
                  Komentar ({topLevelComments.length})
                </h2>
                {!showCommentForm ? (
                  <button
                    type="button"
                    onClick={() => setShowCommentForm(true)}
                    className="mb-6 border border-[#CC0000] text-[#CC0000] px-5 py-2.5 text-sm font-semibold hover:bg-[#CC0000] hover:text-white transition-colors"
                    data-ocid="blog.add_comment_button"
                  >
                    + Tulis Komentar
                  </button>
                ) : (
                  <div className="mb-6 bg-muted/40 p-5 border border-border">
                    <h3 className="font-semibold text-foreground mb-4">
                      Tulis Komentar
                    </h3>
                    <CommentForm
                      postId={post.id}
                      onDone={() => setShowCommentForm(false)}
                    />
                  </div>
                )}
                {topLevelComments.length === 0 ? (
                  <div
                    className="text-center py-10 text-muted-foreground"
                    data-ocid="blog.comments.empty_state"
                  >
                    <p>Belum ada komentar. Jadilah yang pertama!</p>
                  </div>
                ) : (
                  <div className="flex flex-col gap-6">
                    {topLevelComments
                      .sort((a, b) => Number(b.createdAt - a.createdAt))
                      .map((c) => (
                        <CommentItem
                          key={c.id.toString()}
                          comment={c}
                          all={comments ?? []}
                          depth={0}
                          postId={post.id}
                        />
                      ))}
                  </div>
                )}
              </div>
            </article>
            <aside className="flex flex-col gap-6">
              {toc.length > 0 && (
                <div className="bg-card border border-border p-5">
                  <h3 className="font-bold text-foreground text-sm mb-3">
                    Daftar Isi
                  </h3>
                  <ul className="space-y-1.5">
                    {toc.map((item) => (
                      <li
                        key={item.id}
                        className={item.level === 3 ? "ml-4" : ""}
                      >
                        <a
                          href={`#${item.id}`}
                          className="text-sm text-muted-foreground hover:text-[#CC0000] transition-colors"
                        >
                          {item.text}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {relatedPosts.length > 0 && (
                <div className="bg-card border border-border p-5">
                  <h3 className="font-bold text-foreground text-sm mb-3">
                    Artikel Terkait
                  </h3>
                  <div className="flex flex-col gap-1">
                    {relatedPosts.map((p) => (
                      <RelatedCard
                        key={p.id.toString()}
                        post={p}
                        categories={categories ?? []}
                      />
                    ))}
                  </div>
                </div>
              )}
              <div className="bg-card border border-border p-5">
                <h3 className="font-bold text-foreground text-sm mb-3">
                  Penulis
                </h3>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#CC0000] flex items-center justify-center text-white font-bold flex-shrink-0">
                    {post.author.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-foreground">
                      {post.author}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Mitsubishi Srikandi Subang
                    </p>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </>
  );
}
