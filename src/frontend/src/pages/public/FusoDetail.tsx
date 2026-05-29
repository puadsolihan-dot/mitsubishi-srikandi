import { FusoCategory, FusoImageType, LeadSource } from "@/backend";
import type { FusoImage, FusoProduct } from "@/backend";
import { SEOHead } from "@/components/SEOHead";
import { SalesCard } from "@/components/SalesCard";
import {
  useAddLead,
  useFusoImages,
  useFusoProduct,
  useFusoProducts,
  useFusoSpecs,
  useMediaUrl,
} from "@/hooks/useBackend";
import { downloadFile } from "@/utils/downloadFile";
import { formatRupiah } from "@/utils/formatters";
import { useParams } from "@tanstack/react-router";
import {
  Calculator,
  ChevronLeft,
  ChevronRight,
  Download,
  MessageCircle,
  Share2,
} from "lucide-react";
import React, { useState, useRef } from "react";
import FusoSpecCard from "../../components/FusoSpecCard";

// Sub-component for chassis main image (top-level hook call)
function ChassisMainImage({
  mediaId,
  title,
}: { mediaId: string | undefined; title?: string }) {
  const url = useMediaUrl(mediaId ?? null);
  const validUrl = url?.startsWith("https://") ? url : null;
  return (
    <div className="relative aspect-video overflow-hidden bg-gray-100">
      {validUrl && (
        <img
          src={validUrl}
          alt={title ?? ""}
          className="w-full h-full object-cover"
        />
      )}
    </div>
  );
}

// Sub-component for karoseri main image (top-level hook call)
function KaroseriMainImage({
  mediaId,
  title,
}: { mediaId: string | undefined; title?: string }) {
  const url = useMediaUrl(mediaId ?? null);
  const validUrl = url?.startsWith("https://") ? url : null;
  return (
    <div className="relative aspect-video overflow-hidden bg-gray-100">
      {validUrl && (
        <img
          src={validUrl}
          alt={title ?? ""}
          className="w-full h-full object-cover transition-opacity duration-700"
        />
      )}
    </div>
  );
}

// Sub-components to call hooks inside loops
function ChassisThumbItem({
  img,
  idx,
  selectedIdx,
  onSelect,
}: {
  img: FusoImage;
  idx: number;
  selectedIdx: number;
  onSelect: (idx: number) => void;
}) {
  const url = useMediaUrl(img.mediaId != null ? img.mediaId.toString() : null);
  const validUrl = url?.startsWith("https://") ? url : null;
  return (
    <button
      type="button"
      onClick={() => onSelect(idx)}
      className={`flex-shrink-0 w-14 h-10 overflow-hidden ${
        idx === selectedIdx ? "ring-2 ring-[#FE5E00]" : "ring-1 ring-gray-200"
      }`}
    >
      {validUrl && (
        <img
          src={validUrl}
          alt={img.title}
          className="w-full h-full object-cover"
        />
      )}
    </button>
  );
}

function KaroseriDotItem({
  img,
  idx,
  selectedIdx,
  onSelect,
}: {
  img: FusoImage;
  idx: number;
  selectedIdx: number;
  onSelect: (idx: number) => void;
}) {
  return (
    <button
      key={img.id ? img.id.toString() : `dot-${idx + 1}`}
      type="button"
      onClick={() => onSelect(idx)}
      className={`w-2 h-2 transition-all ${idx === selectedIdx ? "bg-[#F6C20B] w-4" : "bg-white/50"}`}
      aria-label={`Slide ${idx + 1}`}
    />
  );
}

function FeatureImageItem({ img }: { img: FusoImage }) {
  const url = useMediaUrl(img.mediaId != null ? img.mediaId.toString() : null);
  const validUrl = url?.startsWith("https://") ? url : null;
  return (
    <div className="overflow-hidden">
      <div className="aspect-video overflow-hidden bg-gray-100">
        {validUrl && (
          <img
            src={validUrl}
            alt={img.title}
            className="w-full h-full object-cover"
            loading="lazy"
          />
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

function RelatedFusoCard({
  product,
  catSlug,
  idx,
}: {
  product: FusoProduct;
  catSlug: string;
  idx: number;
}) {
  const heroUrl = useMediaUrl(
    product.heroImageId != null ? product.heroImageId.toString() : null,
  );
  const mainUrl = useMediaUrl(
    product.mainImageId != null ? product.mainImageId.toString() : null,
  );
  const validUrl =
    (heroUrl?.startsWith("https://") ? heroUrl : null) ??
    (mainUrl?.startsWith("https://") ? mainUrl : null);
  return (
    <a
      href={`/fuso/${catSlug}/${product.slug}`}
      className="group block border border-gray-100 hover:shadow-md transition-shadow"
      data-ocid={`fuso_detail.related.item.${idx + 1}`}
    >
      <div className="aspect-video overflow-hidden bg-gray-50">
        {validUrl ? (
          <img
            src={validUrl}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full bg-gray-800 flex items-center justify-center text-3xl">
            🚚
          </div>
        )}
      </div>
      <div className="p-2">
        <h3 className="font-semibold text-xs text-gray-900">{product.name}</h3>
        {product.priceChassisMin && (
          <p className="text-[#FE5E00] font-bold text-xs mt-0.5">
            {formatRupiah(Number(product.priceChassisMin))}
          </p>
        )}
      </div>
    </a>
  );
}

const CATEGORY_LABEL: Record<string, string> = {
  light_duty: "Light Duty",
  medium_duty: "Medium Duty",
  tractor_head: "Tractor Head",
};

const CATEGORY_SLUG: Record<string, string> = {
  light_duty: "light-duty",
  medium_duty: "medium-duty",
  tractor_head: "tractor-head",
};

export default function FusoDetail() {
  const { category = "light-duty", slug } = useParams({ strict: false }) as {
    category?: string;
    slug?: string;
  };
  const [chassisCabinIdx, setChassisCabinIdx] = useState(0);
  const [karoseriIdx, setKaroseriIdx] = useState(0);
  const [downloading, setDownloading] = useState(false);
  const [fleetName, setFleetName] = useState("");
  const [fleetPhone, setFleetPhone] = useState("");
  const [fleetLoading, setFleetLoading] = useState(false);
  const [fleetSuccess, setFleetSuccess] = useState(false);
  const karoseriInterval = useRef<ReturnType<typeof setInterval> | null>(null);

  const { data: product, isLoading } = useFusoProduct(slug ?? "");
  const { data: allImages = [] } = useFusoImages(product?.id);
  const { data: _specs = [] } = useFusoSpecs(product?.id);
  const { data: allProducts = [] } = useFusoProducts();
  const addLead = useAddLead();

  const chassisImages = allImages.filter(
    (img) =>
      img.imageType === FusoImageType.chassis ||
      img.imageType === FusoImageType.cabin,
  );
  const karoseriImages = allImages.filter(
    (img) => img.imageType === FusoImageType.karoseri,
  );
  const featureImages = allImages.slice(0, 3);

  const heroUrlRaw = useMediaUrl(
    product?.heroImageId != null ? product.heroImageId.toString() : null,
  );
  const mainImageUrlRaw = useMediaUrl(
    product?.mainImageId != null ? product.mainImageId.toString() : null,
  );
  const brochureUrlRaw = useMediaUrl(
    product?.brochureId != null ? product.brochureId.toString() : null,
  );
  const heroUrl = heroUrlRaw?.startsWith("https://") ? heroUrlRaw : null;
  const mainImageUrl = mainImageUrlRaw?.startsWith("https://")
    ? mainImageUrlRaw
    : null;
  const brochureUrl = brochureUrlRaw?.startsWith("https://")
    ? brochureUrlRaw
    : null;

  // Active chassis/karoseri image urls (resolved per slide)
  const activeChassisMediaId = chassisImages[chassisCabinIdx]?.mediaId;
  const activeKaroseriMediaId = karoseriImages[karoseriIdx]?.mediaId;

  const related = allProducts
    .filter(
      (p) =>
        p.isActive &&
        String(p.id) !== String(product?.id) &&
        p.category === product?.category,
    )
    .slice(0, 4);

  // Auto slideshow for karoseri
  React.useEffect(() => {
    if (karoseriImages.length > 1) {
      karoseriInterval.current = setInterval(() => {
        setKaroseriIdx((prev) => (prev + 1) % karoseriImages.length);
      }, 3500);
    }
    return () => {
      if (karoseriInterval.current) clearInterval(karoseriInterval.current);
    };
  }, [karoseriImages.length]);

  const waText = `Halo Fuad, saya tertarik dengan ${product?.name ?? "Mitsubishi Fuso"}. Mohon informasi lebih lanjut.`;
  const waUrl = `https://wa.me/6285212340778?text=${encodeURIComponent(waText)}`;
  const catKey =
    Object.entries(FusoCategory).find(
      ([, v]) => CATEGORY_SLUG[v] === category,
    )?.[1] ?? FusoCategory.light_duty;
  const catLabel = CATEGORY_LABEL[catKey] ?? "Light Duty";
  const catSlug = CATEGORY_SLUG[catKey] ?? "light-duty";

  const handleShare = () => {
    if (navigator.share)
      navigator.share({ title: product?.name, url: window.location.href });
    else navigator.clipboard.writeText(window.location.href);
  };

  const handleFleetSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFleetLoading(true);
    try {
      await addLead.mutateAsync({
        name: fleetName,
        phone: fleetPhone,
        address: "",
        email: "",
        vehicle: product?.name ?? "",
        source: LeadSource.cta,
        vehicleContext: JSON.stringify({
          page: "fuso-detail",
          productName: product?.name ?? "",
          basePrice: product?.priceChassisMin ?? 0,
          url: window.location.href,
        }),
      });
      setFleetSuccess(true);
      setFleetName("");
      setFleetPhone("");
    } catch (err) {
      console.error("Fleet lead error:", err);
    } finally {
      setFleetLoading(false);
    }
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

  if (isLoading) {
    return (
      <div>
        <div className="animate-pulse">
          <div className="w-full h-40 md:h-[30rem] bg-gray-200" />
          <div className="container mx-auto px-4 sm:px-6 py-8 space-y-4">
            <div className="h-8 bg-gray-100 w-1/2" />
            <div className="h-4 bg-gray-100 w-3/4" />
            <div className="h-64 bg-gray-100" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div>
        <div className="container mx-auto px-4 sm:px-6 py-20 text-center">
          <div className="text-6xl mb-4">🚚</div>
          <h1 className="text-xl font-bold text-gray-700">
            Produk tidak ditemukan
          </h1>
          <a
            href={`/fuso/${catSlug}`}
            className="mt-4 inline-block text-[#FE5E00] font-semibold hover:underline"
          >
            Lihat katalog {catLabel}
          </a>
        </div>
      </div>
    );
  }

  return (
    <>
      <SEOHead
        title={`${product.name} | Fuso ${catLabel} | Mitsubishi Srikandi Subang`}
        description={product.description.replace(/<[^>]*>/g, "").slice(0, 160)}
        ogImage={heroUrl || mainImageUrl || undefined}
      />
      <div>
        {/* Hero */}
        <section
          className="w-full h-[160px] md:h-[520px] relative overflow-hidden"
          style={{ background: "#1a1c1e" }}
          data-ocid="fuso_detail.hero"
        >
          {heroUrl && (
            <img
              src={heroUrl}
              alt={product.name}
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
        </section>

        {/* Breadcrumb */}
        <div className="border-b border-gray-100 bg-white">
          <div className="container mx-auto px-4 sm:px-6 py-3">
            <nav className="text-sm text-gray-500 flex items-center gap-1 flex-wrap">
              <a href="/" className="hover:text-gray-900">
                Beranda
              </a>
              <span>/</span>
              <a href="/fuso" className="hover:text-gray-900">
                Produk Fuso
              </a>
              <span>/</span>
              <a href={`/fuso/${catSlug}`} className="hover:text-gray-900">
                {catLabel}
              </a>
              <span>/</span>
              <span className="text-gray-900 font-medium truncate max-w-[160px] sm:max-w-none">
                {product.name}
              </span>
            </nav>
          </div>
        </div>

        {/* Product name + Share */}
        <div className="bg-white border-b border-gray-100">
          <div className="container mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
            <h1 className="text-xl md:text-2xl font-black text-gray-900 font-display leading-tight">
              {product.name}
            </h1>
            <button
              type="button"
              onClick={handleShare}
              className="flex-shrink-0 flex items-center gap-1.5 text-sm text-gray-600 hover:text-gray-900 border border-gray-200 px-3 py-1.5 hover:bg-gray-50 transition-colors"
              data-ocid="fuso_detail.share_button"
            >
              <Share2 className="w-4 h-4" /> Bagikan
            </button>
          </div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 py-6 space-y-8">
          {/* Product name + price */}
          <div>
            <h2 className="text-2xl md:text-3xl font-black text-gray-900 font-display">
              {product.name}
            </h2>
            {product.priceChassisMin && (
              <p className="text-xl font-bold text-[#FE5E00] mt-1">
                Harga Chassis: {formatRupiah(Number(product.priceChassisMin))}
              </p>
            )}
            <div
              className="text-gray-500 mt-3 text-sm leading-relaxed max-w-2xl prose prose-sm"
              // biome-ignore lint/security/noDangerouslySetInnerHtml: trusted HTML from admin CMS
              dangerouslySetInnerHTML={{ __html: product.description || "" }}
            />
          </div>

          {/* Main image + Chassis/Cabin slide + Sales Card */}
          <div className="grid grid-cols-1 md:grid-cols-[55%_45%] gap-6 items-start">
            <div>
              {mainImageUrl && (
                <div className="aspect-video overflow-hidden mb-4">
                  <img
                    src={mainImageUrl}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              {chassisImages.length > 0 && (
                <div>
                  <div className="relative overflow-hidden bg-gray-100">
                    <ChassisMainImage
                      mediaId={activeChassisMediaId}
                      title={chassisImages[chassisCabinIdx]?.title}
                    />
                    {chassisImages.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setChassisCabinIdx((i) => Math.max(0, i - 1))
                          }
                          className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 text-white p-1 hover:bg-black/70 transition-colors"
                          aria-label="Previous"
                          data-ocid="fuso_detail.chassis_prev"
                        >
                          <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setChassisCabinIdx((i) =>
                              Math.min(chassisImages.length - 1, i + 1),
                            )
                          }
                          className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 text-white p-1 hover:bg-black/70 transition-colors"
                          aria-label="Next"
                          data-ocid="fuso_detail.chassis_next"
                        >
                          <ChevronRight className="w-5 h-5" />
                        </button>
                      </>
                    )}
                    <div className="bg-gray-900 p-3">
                      <p className="text-white font-semibold text-sm">
                        {chassisImages[chassisCabinIdx]?.title}
                      </p>
                      {chassisImages[chassisCabinIdx]?.description && (
                        <p className="text-gray-300 text-xs mt-0.5">
                          {chassisImages[chassisCabinIdx].description}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex gap-1 mt-2 overflow-x-auto">
                    {chassisImages.map((img, i) => (
                      <ChassisThumbItem
                        key={String(img.id)}
                        img={img}
                        idx={i}
                        selectedIdx={chassisCabinIdx}
                        onSelect={setChassisCabinIdx}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
            {/* Sales card */}
            <div className="sticky top-4">
              <SalesCard variant="vertical" />
            </div>
          </div>

          {/* CTA Buttons */}
          <div
            className="flex flex-col sm:flex-row gap-3"
            data-ocid="fuso_detail.cta"
          >
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 bg-[#25D366] text-white py-3 font-bold hover:bg-[#1ebe57] transition-colors"
              data-ocid="fuso_detail.whatsapp_button"
            >
              <MessageCircle className="w-4 h-4" />
              <span className="hidden sm:inline">Konsultasi WhatsApp</span>
              <span className="sm:hidden">Konsultasi</span>
            </a>
            <a
              href="/simulasi-kredit"
              className="flex-1 flex items-center justify-center gap-2 bg-[#FEA500] text-white py-3 font-bold hover:bg-[#e69500] transition-colors"
              data-ocid="fuso_detail.simulasi_button"
            >
              <Calculator className="w-4 h-4" />
              <span className="hidden sm:inline">Simulasi Kredit</span>
              <span className="sm:hidden">Simulasi</span>
            </a>
            {brochureUrl && (
              <button
                type="button"
                onClick={handleDownload}
                disabled={downloading}
                className="flex-1 flex items-center justify-center gap-2 bg-gray-800 text-white py-3 font-bold hover:bg-gray-900 transition-colors disabled:opacity-60"
                data-ocid="fuso_detail.download_button"
              >
                <Download className="w-4 h-4" />
                <span>{downloading ? "Mengunduh..." : "Download Brosur"}</span>
              </button>
            )}
          </div>

          {/* Karoseri Auto Slideshow */}
          {karoseriImages.length > 0 && (
            <div data-ocid="fuso_detail.karoseri">
              <h2 className="text-xl font-bold text-gray-900 font-display mb-4">
                Pilihan Karoseri
              </h2>
              <div className="relative overflow-hidden bg-gray-100">
                <KaroseriMainImage
                  mediaId={activeKaroseriMediaId}
                  title={karoseriImages[karoseriIdx]?.title}
                />
                <div className="bg-gray-900 p-3">
                  <p className="text-white font-semibold text-sm">
                    {karoseriImages[karoseriIdx]?.title}
                  </p>
                  {karoseriImages[karoseriIdx]?.description && (
                    <p className="text-gray-300 text-xs mt-0.5">
                      {karoseriImages[karoseriIdx].description}
                    </p>
                  )}
                </div>
                {karoseriImages.length > 1 && (
                  <div className="absolute bottom-14 right-3 flex gap-1">
                    {karoseriImages.map((img, i) => (
                      <KaroseriDotItem
                        key={img.id ? img.id.toString() : `dot-${i + 1}`}
                        img={img}
                        idx={i}
                        selectedIdx={karoseriIdx}
                        onSelect={setKaroseriIdx}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Feature Images */}
          {featureImages.length > 0 && (
            <div data-ocid="fuso_detail.features">
              <h2 className="text-xl font-bold text-gray-900 font-display mb-4">
                Spesifikasi Unggulan
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {featureImages.slice(0, 3).map((img) => (
                  <FeatureImageItem key={String(img.id)} img={img} />
                ))}
              </div>
            </div>
          )}

          {/* Specs Table — Fuso Dynamic Spec */}
          <div data-ocid="fuso_detail.specs">
            <h2
              className="text-xl font-bold font-display mb-4"
              style={{ color: "#1a1a1a" }}
            >
              Tabel Spesifikasi
            </h2>
            <FusoSpecCard vehicleId={product.id} />
          </div>
        </div>

        {/* Fleet CTA Form */}
        <section
          className="bg-gray-900 py-12 px-4 mt-8"
          data-ocid="fuso_detail.fleet_cta"
        >
          <div className="max-w-xl mx-auto text-center">
            <h2 className="text-2xl font-bold text-white mb-2">
              Minta Penawaran Fleet
            </h2>
            <p className="text-gray-300 mb-6 text-sm">
              Isi form berikut untuk mendapatkan penawaran terbaik
            </p>
            <form onSubmit={handleFleetSubmit} className="space-y-3">
              <input
                value={fleetName}
                onChange={(e) => setFleetName(e.target.value)}
                placeholder="Nama Lengkap"
                required
                className="w-full px-4 py-3 bg-white text-gray-900 text-sm outline-none"
                data-ocid="fuso_detail.fleet_name_input"
              />
              <input
                value={fleetPhone}
                onChange={(e) => setFleetPhone(e.target.value)}
                placeholder="No. Telephone"
                required
                className="w-full px-4 py-3 bg-white text-gray-900 text-sm outline-none"
                data-ocid="fuso_detail.fleet_phone_input"
              />
              <button
                type="submit"
                disabled={fleetLoading}
                className="w-full bg-[#FE5E00] hover:bg-orange-600 text-white font-bold py-3 text-sm transition-colors disabled:opacity-50"
                data-ocid="fuso_detail.fleet_submit_button"
              >
                {fleetLoading ? "Mengirim..." : "Minta Penawaran"}
              </button>
            </form>
            {fleetSuccess && (
              <p
                className="text-green-400 mt-3 text-sm"
                data-ocid="fuso_detail.fleet_success_state"
              >
                Terima kasih! Tim kami akan menghubungi Anda segera.
              </p>
            )}
          </div>
        </section>

        {/* Related */}
        {related.length > 0 && (
          <section className="py-10" data-ocid="fuso_detail.related">
            <div className="container mx-auto px-4 sm:px-6">
              <h2 className="text-xl font-bold text-gray-900 font-display mb-6">
                Produk {catLabel} Lainnya
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {related.map((p, idx) => (
                  <RelatedFusoCard
                    key={String(p.id)}
                    product={p}
                    catSlug={catSlug}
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
