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
import { useMediaAssets } from "@/hooks/useBackend";
import { cn } from "@/lib/utils";
import {
  Check,
  FileIcon,
  ImageIcon,
  Link as LinkIcon,
  VideoIcon,
  X,
} from "lucide-react";
import { useState } from "react";

interface MediaPickerProps {
  value?: bigint;
  onChange: (assetId: bigint | undefined) => void;
  accept?: "image" | "video" | "pdf" | "all";
  label?: string;
  placeholder?: string;
}

export default function MediaPicker({
  value,
  onChange,
  accept = "all",
  label = "Pilih Media",
  placeholder = "https://...",
}: MediaPickerProps) {
  const [open, setOpen] = useState(false);
  const [urlInput, setUrlInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const { data: assets = [], isLoading } = useMediaAssets();

  const filtered = assets.filter((a) => {
    const matchesType =
      accept === "all" ||
      (accept === "image" && a.fileType.toString().includes("image")) ||
      (accept === "video" && a.fileType.toString().includes("video")) ||
      (accept === "pdf" && a.fileType.toString().includes("pdf"));
    const matchesSearch =
      !searchQuery ||
      a.fileName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesSearch;
  });

  const selectedAsset =
    value !== undefined
      ? assets.find((a) => BigInt(a.id) === value)
      : undefined;

  function handleSelect(assetId: bigint) {
    onChange(assetId);
    setOpen(false);
  }

  function handleUrlSubmit() {
    if (urlInput.trim()) {
      // URL mode: pass undefined for assetId but caller can handle URL separately
      onChange(undefined);
      setOpen(false);
    }
  }

  function handleClear(e: React.MouseEvent) {
    e.stopPropagation();
    onChange(undefined);
  }

  const isImage = (fileType: string) =>
    fileType.toString().toLowerCase().includes("image");

  return (
    <div className="space-y-2">
      {selectedAsset ? (
        <div className="relative inline-block group">
          {isImage(selectedAsset.fileType.toString()) ? (
            <img
              src={selectedAsset.fileUrl}
              alt={selectedAsset.fileName}
              className="h-24 w-40 object-cover border border-border"
            />
          ) : (
            <div className="flex items-center gap-2 p-3 border border-border bg-muted text-sm">
              <FileIcon className="w-4 h-4" />
              <span className="truncate max-w-[140px]">
                {selectedAsset.fileName}
              </span>
            </div>
          )}
          <button
            type="button"
            onClick={handleClear}
            className="absolute -top-2 -right-2 bg-destructive text-white rounded-full w-5 h-5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      ) : (
        <div className="text-sm text-muted-foreground">
          Belum ada media dipilih
        </div>
      )}

      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() => setOpen(true)}
        data-ocid="media_picker.open_modal_button"
      >
        <ImageIcon className="w-4 h-4 mr-2" />
        {label}
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          className="max-w-4xl w-full"
          data-ocid="media_picker.dialog"
        >
          <DialogHeader>
            <DialogTitle>Pilih Media</DialogTitle>
          </DialogHeader>

          <Tabs defaultValue="library">
            <TabsList className="mb-4">
              <TabsTrigger value="library">Library</TabsTrigger>
              <TabsTrigger value="url">
                <LinkIcon className="w-3 h-3 mr-1" />
                URL
              </TabsTrigger>
            </TabsList>

            <TabsContent value="library">
              <div className="mb-3">
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari berdasarkan nama file..."
                  className="w-full"
                  data-ocid="media_picker.search_input"
                />
              </div>
              {isLoading ? (
                <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 gap-2">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((n) => (
                    <Skeleton
                      key={`skeleton-${n}`}
                      className="aspect-square w-full"
                    />
                  ))}
                </div>
              ) : filtered.length === 0 ? (
                <div
                  className="flex flex-col items-center justify-center py-16 text-muted-foreground"
                  data-ocid="media_picker.empty_state"
                >
                  <ImageIcon className="w-10 h-10 mb-3 opacity-40" />
                  <p className="text-sm">
                    Belum ada media. Upload terlebih dahulu di Media Manager.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 gap-2 max-h-96 overflow-y-auto pr-1">
                  {filtered.map((asset) => {
                    const assetBig = BigInt(asset.id);
                    const isSelected =
                      value !== undefined && value === assetBig;
                    return (
                      <button
                        key={asset.id}
                        type="button"
                        onClick={() => handleSelect(assetBig)}
                        className={cn(
                          "relative aspect-square border-2 overflow-hidden transition-all hover:border-[#CC0000]",
                          isSelected
                            ? "border-[#CC0000]"
                            : "border-transparent",
                        )}
                        data-ocid={`media_picker.item.${asset.id}`}
                      >
                        {isImage(asset.fileType.toString()) ? (
                          <img
                            src={asset.fileUrl}
                            alt={asset.fileName}
                            className="w-full h-full object-cover"
                          />
                        ) : asset.fileType.toString().includes("video") ? (
                          <div className="w-full h-full bg-muted flex items-center justify-center">
                            <VideoIcon className="w-6 h-6 text-muted-foreground" />
                          </div>
                        ) : (
                          <div className="w-full h-full bg-muted flex items-center justify-center">
                            <FileIcon className="w-6 h-6 text-muted-foreground" />
                          </div>
                        )}
                        {isSelected && (
                          <div className="absolute inset-0 bg-[#CC0000]/20 flex items-center justify-center">
                            <Check className="w-6 h-6 text-[#CC0000]" />
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </TabsContent>

            <TabsContent value="url">
              <div className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  Masukkan URL langsung untuk media eksternal.
                </p>
                <div className="flex gap-2">
                  <Input
                    value={urlInput}
                    onChange={(e) => setUrlInput(e.target.value)}
                    placeholder={placeholder}
                    data-ocid="media_picker.input"
                  />
                  <Button
                    type="button"
                    onClick={handleUrlSubmit}
                    data-ocid="media_picker.submit_button"
                  >
                    Gunakan
                  </Button>
                </div>
              </div>
            </TabsContent>
          </Tabs>

          <div className="flex justify-end mt-2">
            <Button
              type="button"
              variant="ghost"
              onClick={() => setOpen(false)}
              data-ocid="media_picker.cancel_button"
            >
              Batal
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
