import {
  HeroType,
  type MmksiAfterSaleImage,
  type MmksiFeatureImage,
  type MmksiProduct,
  type MmksiVariant,
  type MmksiVariantColor,
} from "@/backend";
import { SEOHead } from "@/components/SEOHead";
import { SalesCard } from "@/components/SalesCard";
import {
  useMediaUrl,
  useMmksiAfterSaleImages,
  useMmksiFeatureImages,
  useMmksiFootnotes,
  useMmksiProduct,
  useMmksiProducts,
  useMmksiSpecs,
  useMmksiVariantColors,
  useMmksiVariants,
} from "@/hooks/useBackend";
import { downloadFile } from "@/utils/downloadFile";
import { formatRupiah } from "@/utils/formatters";
import { useParams } from "@tanstack/react-router";
import { Calculator, Download, MessageCircle, Share2 } from "lucide-react";
import React, { useState, useCallback } from "react";
import MmksiSpecTable from "../../components/MmksiSpecTable";

// ─── Sub-components (each calls useMediaUrl internally) ─────────────────────

function ColorSwatchItem({
  color,
  idx,
  selectedIdx,
  onSelect,
  size = "md",
}: {
  color: MmksiVariantColor;
  idx: number;
  selectedIdx: number;
  onSelect: (idx: number) => void;
  size?: "sm" | "md";
}) {
  const url = useMediaUrl(
    color.swatchImageId ? String(color.swatchImageId) : undefined,
  );
  const isSelected = selectedIdx === idx;
  const dim = size === "sm" ? "w-10 h-10" : "w-16 h-16";
  const ocid =
    size === "sm"
      ? `mmksi_detail.mobile_color_swatch.${idx + 1}`
      : `mmksi_detail.color_swatch.${idx + 1}`;
  return (
    <button
      type="button"
      title={color.colorName}
      onClick={() => onSelect(idx)}
      className={`${dim} overflow-hidden transition-all ${
        isSelected
          ? "ring-2 ring-offset-2 ring-gray-400"
          : "ring-1 ring-gray-200"
      }`}
      data-ocid={ocid}
    >
      {url?.startsWith("https://") ? (
        <img
          src={url}
          alt={color.colorName}
          className="w-full h-full object-cover"
        />
      ) : (
        <div className="w-full h-full bg-muted flex items-center justify-center text-xs text-muted-foreground">
          {color.colorName.slice(0, 2)}
        </div>
      )}
    </button>
  );
}

function VariantThumbItem({
  variant,
  idx,
  selectedIdx,
  onSelect,
}: {
  variant: MmksiVariant;
  idx: number;
  selectedIdx: number;
  onSelect: (idx: number) => void;
}) {
  const url = useMediaUrl(
    variant.thumbnailId ? String(variant.thumbnailId) : undefined,
  );
  const isSelected = selectedIdx === idx;
  return (
    <button
      type="button"
      onClick={() => onSelect(idx)}
      className={`flex flex-col items-center gap-1 flex-shrink-0 transition-opacity ${
        isSelected ? "opacity-100" : "opacity-50 hover:opacity-75"
      }`}
      data-ocid={`mmksi_detail.variant.${idx + 1}`}
    >
      <div className="w-10 h-10 overflow-hidden bg-gray-100">
        {url?.startsWith("https://") ? (
          <img
            src={url}
            alt={variant.name}
            className="w-full h-full object-contain"
          />
        ) : (
          <div className="w-full h-full bg-gray-200" />
        )}
      </div>
      <div className="relative">
        <p
          className={`text-[11px] font-medium leading-tight text-center ${
            isSelected ? "text-gray-900" : "text-gray-400"
          }`}
        >
          {variant.name}
        </p>
        <span
          className={`absolute bottom-0 left-0 h-0.5 bg-[#CC0000] transition-all duration-300 ${
            isSelected ? "w-full" : "w-0"
          }`}
        />
      </div>
    </button>
  );
}

function MobileVariantThumb({
  variant,
  idx,
  selectedIdx,
  onSelect,
}: {
  variant: MmksiVariant;
  idx: number;
  selectedIdx: number;
  onSelect: (idx: number) => void;
}) {
  const url = useMediaUrl(
    variant.thumbnailId ? String(variant.thumbnailId) : undefined,
  );
  const isSelected = selectedIdx === idx;
  return (
    <button
      type="button"
      onClick={() => onSelect(idx)}
      className={`flex flex-col items-center gap-1 flex-shrink-0 min-w-[4rem] transition-opacity ${
        isSelected ? "opacity-100" : "opacity-50 hover:opacity-75"
      }`}
      data-ocid={`mmksi_detail.mobile_variant.${idx + 1}`}
    >
      <div
        className={`w-16 h-12 overflow-hidden bg-gray-100 ${
          isSelected ? "ring-1 ring-[#CC0000]" : ""
        }`}
      >
        {url?.startsWith("https://") ? (
          <img
            src={url}
            alt={variant.name}
            className="w-full h-full object-contain"
          />
        ) : (
          <div className="w-full h-full bg-gray-200" />
        )}
      </div>
      <div className="relative pb-1">
        <p
          className={`text-[11px] font-medium text-center leading-tight ${
            isSelected ? "text-gray-900" : "text-gray-400"
          }`}
        >
          {variant.name}
        </p>
        <span
          className={`absolute bottom-0 left-0 h-0.5 bg-[#CC0000] transition-all duration-300 ${
            isSelected ? "w-full" : "w-0"
          }`}
        />
      </div>
    </button>
  );
}

function FeatureImageItem({ img }: { img: MmksiFeatureImage }) {
  const url = useMediaUrl(img.imageId ? String(img.imageId) : undefined);
  return (
    <div className="relative overflow-hidden group">
      <div className="aspect-video overflow-hidden bg-gray-100">
        {url?.startsWith("https://") ? (
          <img
            src={url}
            alt={img.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full bg-gray-200" />
        )}
      </div>
      <div className="bg-gray-900 p-3">
        <p className="text-white font-semibold text-sm">{img.title}</p>
        {img.description && (
          <p className="text-gray-400 text-xs mt-0.5">{img.description}</p>
        )}
      </div>
    </div>
  );
}

function AfterSaleImageItem({
  img,
  index,
}: { img: MmksiAfterSaleImage; index: number }) {
  const url = useMediaUrl(img.imageId ? String(img.imageId) : undefined);
  return (
    <div
      className="overflow-hidden bg-gray-200"
      style={{ aspectRatio: "10/4.5" }}
    >
      {url?.startsWith("https://") ? (
        <img
          src={url}
          alt={`Purna Jual ${index + 1}`}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      ) : null}
    </div>
  );
}

function RelatedVehicleCard({
  product,
  idx,
}: { product: MmksiProduct; idx: number }) {
  const url = useMediaUrl(
    product.heroMediaId ? String(product.heroMediaId) : undefined,
  );
  return (
    <a
      href={`/mmksi/${product.slug}`}
      className="group block border border-gray-100 hover:shadow-md transition-shadow"
      data-ocid={`mmksi_detail.related.item.${idx + 1}`}
    >
      <div className="aspect-video overflow-hidden bg-gray-50">
        {url?.startsWith("https://") ? (
          <img
            src={url}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full bg-gray-100 flex items-center justify-center text-3xl">
            🚗
          </div>
        )}
      </div>
      <div className="p-2">
        <h3 className="font-semibold text-xs text-gray-900">{product.name}</h3>
      </div>
    </a>
  );
}

function CarMainImage({
  colorImageId,
  variantThumbId,
  heroMediaId,
  name,
}: {
  colorImageId?: string | null;
  variantThumbId?: string | null;
  heroMediaId?: string | null;
  name: string;
}) {
  const colorUrl = useMediaUrl(colorImageId ?? undefined);
  const variantUrl = useMediaUrl(variantThumbId ?? undefined);
  const heroUrl = useMediaUrl(heroMediaId ?? undefined);
  const url =
    (colorUrl?.startsWith("https://") ? colorUrl : undefined) ??
    (variantUrl?.startsWith("https://") ? variantUrl : undefined) ??
    (heroUrl?.startsWith("https://") ? heroUrl : undefined);
  return url ? (
    <img src={url} alt={name} className="w-full h-full object-contain" />
  ) : (
    <div className="w-full h-full bg-gray-50 flex items-center justify-center text-6xl">
      🚗
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function MmksiDetail() {
  const { slug } = useParams({ strict: false }) as { slug: string };
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [isPremium, setIsPremium] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const { data: product, isLoading } = useMmksiProduct(slug ?? "");
  const { data: variants = [] } = useMmksiVariants(product?.id);
  const { data: allProducts = [] } = useMmksiProducts();

  const selectedVariant = variants[selectedVariantIdx];
  const { data: colors = [] } = useMmksiVariantColors(selectedVariant?.id);
  const { data: _specs = [] } = useMmksiSpecs(product?.id);
  const { data: footnotes = [] } = useMmksiFootnotes(product?.id);
  const { data: featureImages = [] } = useMmksiFeatureImages(product?.id);
  const { data: afterSaleImages = [] } = useMmksiAfterSaleImages(product?.id);

  const selectedColor = colors[selectedColorIdx];
  const activePrice = selectedColor
    ? Number(selectedColor.price)
    : selectedVariant
      ? Number(selectedVariant.price)
      : 0;

  // Top-level media hooks
  const heroUrl = useMediaUrl(
    product?.heroMediaId ? String(product.heroMediaId) : undefined,
  );
  const titleImgUrl = useMediaUrl(
    product?.titleImageId ? String(product.titleImageId) : undefined,
  );
  const brochureUrl = useMediaUrl(
    product?.brochureId ? String(product.brochureId) : undefined,
  );

  const handleVariantChange = useCallback((idx: number) => {
    setSelectedVariantIdx(idx);
    setSelectedColorIdx(0);
    setIsPremium(false);
  }, []);

  const handleShare = () => {
    if (navigator.share)
      navigator.share({ title: product?.name, url: window.location.href });
    else navigator.clipboard.writeText(window.location.href);
  };

  const handleDownload = async () => {
    if (!brochureUrl || !product) return;
    setDownloading(true);
    try {
      await downloadFile(brochureUrl, `Brosur-${product.name}.pdf`);
    } finally {
      setDownloading(false);
    }
  };

  const related = allProducts
    .filter((p) => p.isActive && String(p.id) !== String(product?.id))
    .slice(0, 4);
  const waText = `Halo Fuad, saya tertarik dengan ${product?.name ?? "Mitsubishi"}. Mohon informasi lebih lanjut.`;
  const waUrl = `https://wa.me/6285212340778?text=${encodeURIComponent(waText)}`;

  if (isLoading) {
    return (
      <div>
        <div className="animate-pulse">
          <div className="w-full h-40 md:h-[30rem] bg-muted" />
          <div className="container mx-auto px-4 sm:px-6 py-8 space-y-4">
            <div className="h-8 bg-muted w-1/2" />
            <div className="h-4 bg-muted w-3/4" />
            <div className="h-64 bg-muted" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div>
        <div className="container mx-auto px-4 sm:px-6 py-20 text-center">
          <div className="text-6xl mb-4">🚗</div>
          <h1 className="text-xl font-bold text-foreground">
            Produk tidak ditemukan
          </h1>
          <a
            href="/mmksi"
            className="mt-4 inline-block text-[#CC0000] font-semibold hover:underline"
          >
            Lihat katalog
          </a>
        </div>
      </div>
    );
  }

  return (
    <>
      <SEOHead
        title={`${product.name} | Mitsubishi Srikandi Subang`}
        description={product.description.slice(0, 160)}
        ogImage={heroUrl?.startsWith("https://") ? heroUrl : undefined}
      />
      <div>
        {/* Hero */}
        <section
          className="w-full h-[160px] md:h-[520px] relative overflow-hidden"
          style={{ background: "#1a1c1e" }}
          data-ocid="mmksi_detail.hero"
        >
          {product.heroType === HeroType.video &&
          heroUrl?.startsWith("https://") ? (
            <video
              src={heroUrl}
              autoPlay
              muted
              loop
              playsInline
              className="absolute inset-0 w-full h-full object-cover"
            />
          ) : heroUrl?.startsWith("https://") ? (
            <img
              src={heroUrl}
              alt={product.name}
              className="absolute inset-0 w-full h-full object-cover"
            />
          ) : null}
          <div className="absolute inset-0 bg-black/20" />
        </section>

        {/* Breadcrumb */}
        <div className="border-b border-border bg-card">
          <div className="container mx-auto px-4 sm:px-6 py-3">
            <nav className="text-sm text-muted-foreground flex items-center gap-1">
              <a href="/" className="hover:text-foreground">
                Beranda
              </a>
              <span>/</span>
              <a href="/mmksi" className="hover:text-foreground">
                Produk Mitsubishi
              </a>
              <span>/</span>
              <span className="text-foreground font-medium">
                {product.name}
              </span>
            </nav>
          </div>
        </div>

        {/* Product Name + Share button */}
        <div className="container mx-auto px-4 sm:px-6 pt-6 pb-2">
          <div className="flex items-center justify-between">
            <div>
              {titleImgUrl?.startsWith("https://") ? (
                <img
                  src={titleImgUrl}
                  alt={product.name}
                  className="h-10 md:h-14 object-contain"
                />
              ) : (
                <h1 className="text-2xl md:text-3xl font-black text-foreground font-display">
                  {product.name}
                </h1>
              )}
            </div>
            <button
              type="button"
              onClick={handleShare}
              className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors ml-4 flex-shrink-0"
              data-ocid="mmksi_detail.share_button"
            >
              <Share2 className="w-4 h-4" /> Bagikan
            </button>
          </div>
          {/* Rich text description */}
          <div
            className="text-muted-foreground mt-3 text-sm leading-relaxed max-w-2xl prose prose-sm"
            // biome-ignore lint/security/noDangerouslySetInnerHtml: rich text from CMS
            dangerouslySetInnerHTML={{ __html: product.description || "" }}
          />
        </div>

        {/* Interactive Variant / Color Selector */}
        <div className="container mx-auto px-4 sm:px-6 py-6">
          {/* ── DESKTOP LAYOUT ── */}
          <div className="hidden md:grid md:grid-cols-[20%_50%_30%] gap-6">
            {/* Left: Color Swatches */}
            <div>
              <p className="text-xs font-semibold text-muted-foreground uppercase mb-3">
                Pilih Warna
              </p>
              {colors.length > 0 ? (
                <>
                  <div className="flex flex-wrap gap-4">
                    {colors.map((c, ci) => (
                      <ColorSwatchItem
                        key={String(c.id)}
                        color={c}
                        idx={ci}
                        selectedIdx={selectedColorIdx}
                        onSelect={setSelectedColorIdx}
                        size="md"
                      />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground mt-3 font-medium">
                    {selectedColor?.colorName}
                  </p>
                </>
              ) : (
                <p className="text-sm text-muted-foreground">
                  Tidak ada pilihan warna
                </p>
              )}
            </div>

            {/* Center: Main Car Image */}
            <div className="flex flex-col items-center">
              <div className="w-full aspect-video overflow-hidden">
                <CarMainImage
                  colorImageId={
                    selectedColor?.carImageId
                      ? String(selectedColor.carImageId)
                      : null
                  }
                  variantThumbId={
                    selectedVariant?.thumbnailId
                      ? String(selectedVariant.thumbnailId)
                      : null
                  }
                  heroMediaId={
                    product.heroMediaId ? String(product.heroMediaId) : null
                  }
                  name={product.name}
                />
              </div>
              {/* Premium toggle */}
              {selectedVariant?.isPremium && (
                <div
                  className="flex mt-3 border border-border"
                  data-ocid="mmksi_detail.premium_toggle"
                >
                  <button
                    type="button"
                    onClick={() => setIsPremium(false)}
                    className={`px-6 py-2 text-sm font-semibold transition-colors ${!isPremium ? "bg-gray-900 text-white" : "bg-card text-foreground border-r border-border"}`}
                  >
                    Ultimate
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsPremium(true)}
                    className={`px-6 py-2 text-sm font-semibold transition-colors ${isPremium ? "bg-gray-900 text-white" : "bg-card text-foreground"}`}
                  >
                    Ultimate Premium
                  </button>
                </div>
              )}
              {/* Price */}
              <p className="text-2xl font-black text-foreground mt-3 text-center">
                {activePrice > 0 ? formatRupiah(activePrice) : "Hubungi Kami"}
              </p>
            </div>

            {/* Right: Variant selector — thumbnails with animated underline */}
            <div>
              <p className="text-xs font-semibold text-muted-foreground uppercase mb-3">
                Pilih Varian
              </p>
              <div className="flex flex-wrap justify-start gap-3">
                {variants.map((v, vi) => (
                  <VariantThumbItem
                    key={String(v.id)}
                    variant={v}
                    idx={vi}
                    selectedIdx={selectedVariantIdx}
                    onSelect={handleVariantChange}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* ── MOBILE LAYOUT ── */}
          <div className="md:hidden space-y-4">
            {/* Main image */}
            <div className="aspect-video w-full overflow-hidden">
              <CarMainImage
                colorImageId={
                  selectedColor?.carImageId
                    ? String(selectedColor.carImageId)
                    : null
                }
                variantThumbId={
                  selectedVariant?.thumbnailId
                    ? String(selectedVariant.thumbnailId)
                    : null
                }
                heroMediaId={
                  product.heroMediaId ? String(product.heroMediaId) : null
                }
                name={product.name}
              />
            </div>
            {/* Selected variant name */}
            <p className="text-center font-bold text-foreground">
              {selectedVariant?.name}
            </p>
            {/* Premium toggle mobile */}
            {selectedVariant?.isPremium && (
              <div
                className="flex justify-center"
                data-ocid="mmksi_detail.mobile_premium_toggle"
              >
                <div className="grid grid-cols-2 border border-border">
                  <button
                    type="button"
                    onClick={() => setIsPremium(false)}
                    className={`px-4 py-2 text-sm font-semibold text-center ${!isPremium ? "bg-gray-900 text-white" : "bg-card text-foreground"}`}
                  >
                    Ultimate
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsPremium(true)}
                    className={`px-4 py-2 text-sm font-semibold text-center border-l border-border ${isPremium ? "bg-gray-900 text-white" : "bg-card text-foreground"}`}
                  >
                    Ultimate Premium
                  </button>
                </div>
              </div>
            )}
            {/* Price */}
            <p className="text-2xl font-black text-foreground text-center">
              {activePrice > 0 ? formatRupiah(activePrice) : "Hubungi Kami"}
            </p>
            {/* Color swatches below price */}
            {colors.length > 0 && (
              <div className="flex flex-wrap justify-center gap-1.5">
                {colors.slice(0, 7).map((c, ci) => (
                  <ColorSwatchItem
                    key={String(c.id)}
                    color={c}
                    idx={ci}
                    selectedIdx={selectedColorIdx}
                    onSelect={setSelectedColorIdx}
                    size="sm"
                  />
                ))}
              </div>
            )}
            {/* Variant list mobile — thumbnails + animated underline */}
            <div className="flex flex-wrap justify-start gap-3 pt-1">
              {variants.map((v, vi) => (
                <MobileVariantThumb
                  key={String(v.id)}
                  variant={v}
                  idx={vi}
                  selectedIdx={selectedVariantIdx}
                  onSelect={handleVariantChange}
                />
              ))}
            </div>
          </div>

          {/* Footnotes + Sales Card row */}
          {(footnotes.length > 0 || true) && (
            <div className="mt-6 grid grid-cols-1 md:grid-cols-[70%_30%] gap-6 items-start">
              <div>
                {footnotes.map((fn) => (
                  <p
                    key={String(fn.id)}
                    className="text-xs text-muted-foreground leading-relaxed"
                  >
                    * {fn.note}
                  </p>
                ))}
              </div>
              <SalesCard variant="vertical" />
            </div>
          )}
        </div>

        {/* CTA Buttons */}
        <div
          className="sticky bottom-0 z-10 bg-card border-t border-border py-3 shadow-md"
          data-ocid="mmksi_detail.cta"
        >
          <div className="container mx-auto px-4 sm:px-6 flex gap-2">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 bg-[#25D366] text-white py-3 text-sm font-bold hover:bg-[#1ebe57] transition-colors"
              data-ocid="mmksi_detail.whatsapp_button"
            >
              <MessageCircle className="w-4 h-4" />
              <span className="hidden sm:inline">WhatsApp</span>
              <span className="sm:hidden">WA</span>
            </a>
            <a
              href="/simulasi-kredit"
              className="flex-1 flex items-center justify-center gap-2 bg-[#FEA500] text-white py-3 text-sm font-bold hover:bg-[#e69500] transition-colors"
              data-ocid="mmksi_detail.simulasi_button"
            >
              <Calculator className="w-4 h-4" />
              <span className="hidden sm:inline">Simulasi Kredit</span>
              <span className="sm:hidden">Simulasi</span>
            </a>
            {brochureUrl?.startsWith("https://") && (
              <button
                type="button"
                onClick={handleDownload}
                disabled={downloading}
                className="flex-1 flex items-center justify-center gap-2 bg-gray-800 text-white py-3 text-sm font-bold hover:bg-gray-900 transition-colors disabled:opacity-60"
                data-ocid="mmksi_detail.download_button"
              >
                <Download className="w-4 h-4" />
                <span className="hidden sm:inline">
                  {downloading ? "Mengunduh..." : "Download Brosur"}
                </span>
                <span className="sm:hidden">Brosur</span>
              </button>
            )}
          </div>
        </div>

        {/* After Sale Images */}
        {afterSaleImages.length > 0 && (
          <section
            className="bg-muted/40 py-10"
            data-ocid="mmksi_detail.after_sale"
          >
            <div className="container mx-auto px-4 sm:px-6">
              <div className="grid grid-cols-1 md:grid-cols-[60%_40%] gap-8 items-center">
                <div>
                  <span className="text-xs text-[#CC0000] font-black uppercase tracking-widest">
                    Layanan Purna Jual
                  </span>
                  <h2 className="text-2xl font-bold text-foreground font-display mt-1">
                    Keunggulan Layanan Kami
                  </h2>
                  <p className="text-muted-foreground text-sm mt-2">
                    Mitsubishi Motors berkomitmen memberikan pelayanan purna
                    jual terbaik untuk Anda.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {afterSaleImages.slice(0, 2).map((img, i) => (
                    <AfterSaleImageItem
                      key={String(img.id)}
                      img={img}
                      index={i}
                    />
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Feature Images */}
        {featureImages.length > 0 && (
          <section className="py-10" data-ocid="mmksi_detail.features">
            <div className="container mx-auto px-4 sm:px-6">
              <h2 className="text-xl font-bold text-foreground font-display mb-6">
                Fitur Unggulan
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {featureImages.slice(0, 3).map((img) => (
                  <FeatureImageItem key={String(img.id)} img={img} />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Specs Table — MMKSI Dynamic Spec */}
        <section className="py-10" data-ocid="mmksi_detail.specs">
          <div className="container mx-auto px-4 sm:px-6">
            <h2
              className="text-xl font-bold font-display mb-6"
              style={{ color: "#1a1a1a" }}
            >
              Spesifikasi Kendaraan
            </h2>
            <MmksiSpecTable vehicleId={String(product.id)} />
          </div>
        </section>

        {/* CTA Banner */}
        <section
          className="bg-[#CC0000] py-10"
          data-ocid="mmksi_detail.cta_bottom"
        >
          <div className="container mx-auto px-4 sm:px-6 text-center">
            <h2 className="text-2xl font-bold text-white font-display">
              Tertarik dengan {product.name}?
            </h2>
            <p className="text-white/80 mt-2 text-sm">
              Hubungi sales consultant kami untuk penawaran terbaik
            </p>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-4 bg-white text-[#CC0000] px-8 py-3 font-bold hover:bg-gray-100 transition-colors"
              data-ocid="mmksi_detail.cta_whatsapp_button"
            >
              Konsultasi Sekarang
            </a>
          </div>
        </section>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="py-10" data-ocid="mmksi_detail.related">
            <div className="container mx-auto px-4 sm:px-6">
              <h2 className="text-xl font-bold text-foreground font-display mb-6">
                Produk Lainnya
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {related.map((p, idx) => (
                  <RelatedVehicleCard
                    key={String(p.id)}
                    product={p}
                    idx={idx}
                  />
                ))}
              </div>
            </div>
          </section>
        )}
      </div>
    </>
  );
}
