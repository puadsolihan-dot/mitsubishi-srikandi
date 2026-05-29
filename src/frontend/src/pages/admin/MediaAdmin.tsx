import { ExternalBlob, FileType, createActor } from "@/backend";
import type { MediaAsset } from "@/backend";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  useAddMediaAsset,
  useDeleteMediaAsset,
  useMediaAssets,
} from "@/hooks/useBackend";
import { cn } from "@/lib/utils";
import { useActor } from "@caffeineai/core-infrastructure";
import {
  Copy,
  FileIcon,
  ImageIcon,
  Trash2,
  Upload,
  VideoIcon,
  ZoomIn,
} from "lucide-react";
import { useCallback, useRef, useState } from "react";
import { toast } from "sonner";

const PAGE_SIZE = 24;
const MAX_SIZES: Record<string, number> = {
  image: 5 * 1024 * 1024,
  video: 50 * 1024 * 1024,
  pdf: 10 * 1024 * 1024,
};

function getFileTypeEnum(file: File): FileType | null {
  if (file.type.startsWith("image/")) return FileType.image;
  if (file.type.startsWith("video/")) return FileType.video;
  if (file.type === "application/pdf") return FileType.pdf;
  return null;
}

function formatBytes(bytes: bigint | number): string {
  const n = typeof bytes === "bigint" ? Number(bytes) : bytes;
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / 1024 / 1024).toFixed(1)} MB`;
}

export default function MediaAdmin() {
  const { data: allAssets = [], isLoading } = useMediaAssets();
  const addAsset = useAddMediaAsset();
  const deleteAsset = useDeleteMediaAsset();
  const { actor } = useActor(createActor);

  const [tab, setTab] = useState("all");
  const [page, setPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [preview, setPreview] = useState<MediaAsset | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<MediaAsset | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const sortedAssets = [...allAssets].sort(
    (a, b) => Number(b.createdAt) - Number(a.createdAt),
  );
  const images = sortedAssets.filter(
    (a) => a.fileType.toString() === FileType.image,
  );
  const videos = sortedAssets.filter(
    (a) => a.fileType.toString() === FileType.video,
  );
  const pdfs = sortedAssets.filter(
    (a) => a.fileType.toString() === FileType.pdf,
  );
  const baseTabAssets =
    tab === "image"
      ? images
      : tab === "video"
        ? videos
        : tab === "pdf"
          ? pdfs
          : sortedAssets;
  const tabAssets = searchQuery
    ? baseTabAssets.filter((a) =>
        a.fileName.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    : baseTabAssets;
  const totalPages = Math.max(1, Math.ceil(tabAssets.length / PAGE_SIZE));
  const paged = tabAssets.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  async function handleUpload(file: File) {
    const fileTypeEnum = getFileTypeEnum(file);
    if (!fileTypeEnum) {
      toast.error("Format file tidak didukung");
      return;
    }
    const category = file.type.startsWith("image/")
      ? "image"
      : file.type.startsWith("video/")
        ? "video"
        : "pdf";
    if (file.size > MAX_SIZES[category]) {
      toast.error(
        `File terlalu besar. Maks ${formatBytes(MAX_SIZES[category])} untuk ${category}`,
      );
      return;
    }
    if (!actor) {
      toast.error("Koneksi backend belum siap");
      return;
    }
    setUploading(true);
    setUploadProgress(0);
    try {
      const bytes = new Uint8Array(await file.arrayBuffer());
      const blob = ExternalBlob.fromBytes(bytes);
      blob.withUploadProgress((pct) => setUploadProgress(Math.round(pct)));
      const hashBytes = await (actor as any)._uploadFile(blob);
      const storedBlob = await (actor as any)._downloadFile(hashBytes);
      const fileUrl = storedBlob.getDirectURL();
      await addAsset.mutateAsync({
        fileName: file.name,
        fileUrl,
        fileType: fileTypeEnum,
        fileSize: BigInt(file.size),
      });
      toast.success(`${file.name} berhasil diunggah`);
    } catch {
      toast.error("Upload gagal. Coba lagi.");
    } finally {
      setUploading(false);
      setUploadProgress(0);
    }
  }

  // biome-ignore lint/correctness/useExhaustiveDependencies: handleUpload captured via closure
  const onFileChange = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) await handleUpload(file);
      if (fileInputRef.current) fileInputRef.current.value = "";
    },
    [actor],
  );

  // biome-ignore lint/correctness/useExhaustiveDependencies: handleUpload captured via closure
  const onDrop = useCallback(
    async (e: React.DragEvent) => {
      e.preventDefault();
      setDragging(false);
      const file = e.dataTransfer.files?.[0];
      if (file) await handleUpload(file);
    },
    [actor],
  );

  async function handleDelete() {
    if (!deleteConfirm) return;
    await deleteAsset.mutateAsync(deleteConfirm.id);
    toast.success("File berhasil dihapus");
    setDeleteConfirm(null);
    if (preview?.id === deleteConfirm.id) setPreview(null);
  }

  async function copyUrl(url: string) {
    await navigator.clipboard.writeText(url);
    toast.success("URL disalin ke clipboard");
  }

  const isListTab = tab === "video" || tab === "pdf";

  return (
    <div className="container mx-auto px-4 sm:px-6 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold font-display">Media Manager</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Kelola gambar, video, dan dokumen PDF
          </p>
        </div>
        <Button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={uploading}
          className="bg-[#CC0000] hover:bg-[#aa0000] text-white"
          data-ocid="media.upload_button"
        >
          <Upload className="w-4 h-4 mr-2" />
          {uploading ? `Uploading ${uploadProgress}%` : "Upload File"}
        </Button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        {[
          { label: "Total", value: allAssets.length },
          { label: "Gambar", value: images.length },
          { label: "Video", value: videos.length },
          { label: "PDF", value: pdfs.length },
        ].map((s) => (
          <div
            key={s.label}
            className="bg-card border border-border p-4 shadow-sm"
          >
            <p className="text-xs text-muted-foreground">{s.label}</p>
            <p className="text-2xl font-bold mt-1">{s.value}</p>
          </div>
        ))}
      </div>

      <button
        type="button"
        className={cn(
          "w-full border-2 border-dashed p-8 text-center mb-6 transition-colors cursor-pointer",
          dragging
            ? "border-[#CC0000] bg-[#CC0000]/5"
            : "border-border hover:border-[#CC0000]/50 bg-muted/20",
        )}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") fileInputRef.current?.click();
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        onClick={() => fileInputRef.current?.click()}
        data-ocid="media.dropzone"
      >
        <Upload className="w-8 h-8 mx-auto text-muted-foreground mb-3" />
        <p className="text-sm font-medium">
          Seret & lepas file di sini, atau klik untuk pilih
        </p>
        <p className="text-xs text-muted-foreground mt-1">
          JPG, PNG, WebP, SVG (maks 5MB) · MP4, WebM, MOV (maks 50MB) · PDF
          (maks 10MB)
        </p>
        {uploading && (
          <div className="mt-3">
            <div className="w-full bg-muted h-2 overflow-hidden">
              <div
                className="bg-[#CC0000] h-2 transition-all"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
            <p className="text-xs mt-1 text-muted-foreground">
              Mengunggah... {uploadProgress}%
            </p>
          </div>
        )}
      </button>

      <input
        ref={fileInputRef}
        type="file"
        className="hidden"
        accept="image/*,video/*,application/pdf"
        onChange={onFileChange}
        data-ocid="media.file_input"
      />

      <div className="mb-4">
        <Input
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setPage(1);
          }}
          placeholder="Cari berdasarkan nama file..."
          className="w-full"
          data-ocid="media.search_input"
        />
      </div>

      <Tabs
        value={tab}
        onValueChange={(v) => {
          setTab(v);
          setPage(1);
        }}
      >
        <TabsList className="mb-4">
          <TabsTrigger value="all" data-ocid="media.tab.all">
            Semua ({allAssets.length})
          </TabsTrigger>
          <TabsTrigger value="image" data-ocid="media.tab.image">
            Gambar ({images.length})
          </TabsTrigger>
          <TabsTrigger value="video" data-ocid="media.tab.video">
            Video ({videos.length})
          </TabsTrigger>
          <TabsTrigger value="pdf" data-ocid="media.tab.pdf">
            PDF ({pdfs.length})
          </TabsTrigger>
        </TabsList>

        {["all", "image", "video", "pdf"].map((t) => (
          <TabsContent key={t} value={t}>
            {isLoading ? (
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15].map(
                  (n) => (
                    <Skeleton key={n} className="aspect-square w-full" />
                  ),
                )}
              </div>
            ) : paged.length === 0 ? (
              <div
                className="py-16 text-center text-muted-foreground"
                data-ocid="media.empty_state"
              >
                <ImageIcon className="w-10 h-10 mx-auto opacity-30 mb-3" />
                <p>Belum ada file.</p>
              </div>
            ) : isListTab ? (
              <div className="space-y-2">
                {paged.map((asset, idx) => (
                  <div
                    key={asset.id.toString()}
                    className="flex items-center gap-3 p-3 bg-card border border-border hover:bg-muted/30 transition-colors"
                    data-ocid={`media.item.${idx + 1}`}
                  >
                    {asset.fileType.toString() === FileType.video ? (
                      <VideoIcon className="w-8 h-8 text-muted-foreground flex-shrink-0" />
                    ) : (
                      <FileIcon className="w-8 h-8 text-muted-foreground flex-shrink-0" />
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">
                        {asset.fileName}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {formatBytes(asset.fileSize)}
                      </p>
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => copyUrl(asset.fileUrl)}
                      data-ocid={`media.copy_button.${idx + 1}`}
                    >
                      <Copy className="w-4 h-4" />
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="text-destructive hover:text-destructive"
                      onClick={() => setDeleteConfirm(asset)}
                      data-ocid={`media.delete_button.${idx + 1}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                {paged.map((asset, idx) => (
                  <div key={asset.id.toString()} className="flex flex-col">
                    <button
                      type="button"
                      className="group relative aspect-square overflow-hidden bg-muted cursor-pointer"
                      onClick={() =>
                        asset.fileType.toString() === FileType.image
                          ? setPreview(asset)
                          : copyUrl(asset.fileUrl)
                      }
                      data-ocid={`media.item.${idx + 1}`}
                    >
                      {asset.fileType.toString() === FileType.image ? (
                        asset.fileUrl?.startsWith("https://") ? (
                          <img
                            src={asset.fileUrl}
                            alt={asset.fileName}
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-gray-100">
                            <ImageIcon className="w-8 h-8 text-muted-foreground opacity-40" />
                          </div>
                        )
                      ) : asset.fileType.toString() === FileType.video ? (
                        <div className="w-full h-full flex items-center justify-center">
                          <VideoIcon className="w-8 h-8 text-muted-foreground" />
                        </div>
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <FileIcon className="w-8 h-8 text-muted-foreground" />
                        </div>
                      )}
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                        <ZoomIn className="w-6 h-6 text-white" />
                      </div>
                    </button>
                    <p className="text-xs truncate w-full text-center mt-1 text-muted-foreground">
                      {asset.fileName}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {totalPages > 1 && (
              <div className="flex justify-center gap-2 mt-6">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={page <= 1}
                  onClick={() => setPage((p) => p - 1)}
                  data-ocid="media.pagination_prev"
                >
                  Sebelumnya
                </Button>
                <span className="flex items-center text-sm px-2">
                  {page} / {totalPages}
                </span>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={page >= totalPages}
                  onClick={() => setPage((p) => p + 1)}
                  data-ocid="media.pagination_next"
                >
                  Selanjutnya
                </Button>
              </div>
            )}
          </TabsContent>
        ))}
      </Tabs>

      <Dialog open={!!preview} onOpenChange={() => setPreview(null)}>
        <DialogContent
          className="max-w-3xl w-full"
          data-ocid="media.preview.dialog"
        >
          <DialogHeader>
            <DialogTitle className="truncate">{preview?.fileName}</DialogTitle>
          </DialogHeader>
          {preview && (
            <div className="space-y-4">
              {preview.fileUrl?.startsWith("https://") ? (
                <img
                  src={preview.fileUrl}
                  alt={preview.fileName}
                  className="w-full max-h-96 object-contain bg-muted"
                />
              ) : (
                <div
                  className="w-full max-h-96 bg-muted flex items-center justify-center"
                  style={{ minHeight: "200px" }}
                >
                  <ImageIcon className="w-12 h-12 text-muted-foreground opacity-30" />
                </div>
              )}
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">{preview.fileName}</p>
                  <p className="text-xs text-muted-foreground">
                    {formatBytes(preview.fileSize)}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => copyUrl(preview.fileUrl)}
                    data-ocid="media.preview.copy_button"
                  >
                    <Copy className="w-4 h-4 mr-2" /> Salin URL
                  </Button>
                  <Button
                    type="button"
                    variant="destructive"
                    size="sm"
                    onClick={() => {
                      setDeleteConfirm(preview);
                      setPreview(null);
                    }}
                    data-ocid="media.preview.delete_button"
                  >
                    <Trash2 className="w-4 h-4 mr-2" /> Hapus
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <Dialog
        open={!!deleteConfirm}
        onOpenChange={() => setDeleteConfirm(null)}
      >
        <DialogContent className="max-w-sm" data-ocid="media.delete.dialog">
          <DialogHeader>
            <DialogTitle>Hapus File?</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            File <strong>{deleteConfirm?.fileName}</strong> akan dihapus
            permanen.
          </p>
          <div className="flex justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setDeleteConfirm(null)}
              data-ocid="media.delete.cancel_button"
            >
              Batal
            </Button>
            <Button
              type="button"
              variant="destructive"
              onClick={handleDelete}
              disabled={deleteAsset.isPending}
              data-ocid="media.delete.confirm_button"
            >
              {deleteAsset.isPending ? "Menghapus..." : "Hapus"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
