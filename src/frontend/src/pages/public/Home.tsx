import { SalesCard } from "@/components/SalesCard";
import { Badge } from "@/components/ui/badge";
import {
  FusoCategory,
  type FusoProduct,
  type MmksiProduct,
  useBlogPosts,
  useFusoProducts,
  useHomepageSliders,
  useMediaUrl,
  useMmksiProducts,
  useSiteSettings,
} from "@/hooks/useBackend";
import { formatDate, formatRupiah } from "@/utils/formatters";
import { Link } from "@tanstack/react-router";
import {
  Calendar,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  HandshakeIcon,
  MessageCircle,
  Percent,
  Search,
} from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

// ─ Hero Slider ─────────────────────────────────────────────────────────────────

const _FALLBACK_SLIDES = [
  {
    id: 1n,
    title: "Mitsubishi MMKSI",
    subtitle: "Kendaraan premium untuk Anda dan keluarga",
    mediaId: undefined,
  },
  {
    id: 2n,
    title: "Mitsubishi Fuso",
    subtitle: "Solusi armada niaga terpercaya",
    mediaId: undefined,
  },
  {
    id: 3n,
    title: "Promo Spesial",
    subtitle: "Dapatkan penawaran terbaik hari ini",
    mediaId: undefined,
  },
];

function SlideImage({ mediaId }: { mediaId?: string }) {
  const url = useMediaUrl(mediaId);
  return (
    <div
      className="absolute inset-0 bg-gradient-to-br from-[#1a1c1e] to-[#262729]"
      style={
        url
          ? {
              backgroundImage: `url(${url})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }
          : {}
      }
    />
  );
}

function HeroSlider() {
  const { data: sliders } = useHomepageSliders();
  // Only show slides that have a mediaId set (admin-uploaded image)
  const validSlides = (sliders ?? []).filter((s) => !!s.mediaId);
  const slides = validSlides.length > 0 ? validSlides : [];
  const [current, setCurrent] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const next = useCallback(
    () => setCurrent((c) => (slides.length > 0 ? (c + 1) % slides.length : 0)),
    [slides.length],
  );
  const prev = useCallback(
    () =>
      setCurrent((c) =>
        slides.length > 0 ? (c - 1 + slides.length) % slides.length : 0,
      ),
    [slides.length],
  );

  useEffect(() => {
    if (slides.length <= 1) return;
    timerRef.current = setInterval(next, 5000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [next, slides.length]);

  if (slides.length === 0) {
    return (
      <div
        className="relative w-full h-40 md:h-[30rem] overflow-hidden bg-gradient-to-br from-[#1a1c1e] to-[#262729]"
        data-ocid="hero.slider"
      >
        <div className="absolute inset-0 bg-[#1a1c1e]/50" />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
          <h1 className="text-2xl md:text-5xl font-bold text-white font-display mb-2 md:mb-4">
            Mitsubishi Srikandi Subang
          </h1>
          <p className="text-sm md:text-xl text-white/80 max-w-2xl">
            Dealer resmi Mitsubishi terpercaya di Subang
          </p>
        </div>
      </div>
    );
  }

  const slide = slides[current];

  return (
    <div
      className="relative w-full h-40 md:h-[30rem] overflow-hidden"
      data-ocid="hero.slider"
    >
      <SlideImage mediaId={slide.mediaId} />
      {/* Overlay */}
      <div className="absolute inset-0 bg-[#1a1c1e]/50" />
      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
        <motion.h1
          key={`title-${current}`}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-2xl md:text-5xl font-bold text-white font-display mb-2 md:mb-4"
        >
          {slide.title}
        </motion.h1>
        <motion.p
          key={`sub-${current}`}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.08 }}
          className="text-sm md:text-xl text-white/80 max-w-2xl"
        >
          {slide.subtitle}
        </motion.p>
      </div>
      {/* Arrows */}
      {slides.length > 1 && (
        <>
          <button
            type="button"
            onClick={prev}
            className="absolute left-3 top-1/2 -translate-y-1/2 z-20 bg-black/30 hover:bg-black/60 text-white p-2 transition-colors"
            aria-label="Sebelumnya"
            data-ocid="hero.prev_button"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={next}
            className="absolute right-3 top-1/2 -translate-y-1/2 z-20 bg-black/30 hover:bg-black/60 text-white p-2 transition-colors"
            aria-label="Berikutnya"
            data-ocid="hero.next_button"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </>
      )}
      {/* Dots */}
      {slides.length > 1 && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-20">
          {slides.map((s, slideIdx) => (
            <button
              key={s.id ? `slide-${s.id}` : `slide-${slideIdx}`}
              type="button"
              onClick={() => setCurrent(slideIdx)}
              className={`h-1.5 transition-all ${slideIdx === current ? "w-6 bg-[#CC0000]" : "w-1.5 bg-white/50"}`}
              aria-label={`Slide ${slideIdx + 1}`}
              data-ocid={`hero.dot.${slideIdx + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// ─ Running Text + Search ──────────────────────────────────────────────────────

function RunningTextBar() {
  const { data: settings } = useSiteSettings();
  const text =
    settings?.runningText ??
    "Promo spesial Mitsubishi Srikandi Subang — Hubungi kami sekarang! ★ DP ringan dan angsuran terjangkau ★ Proses cepat, syarat mudah";
  const [query, setQuery] = useState("");

  // Single text with separator (render twice for seamless marquee — translateX(-50%))
  const item = `${text}\u00a0\u00a0\u00a0★\u00a0\u00a0\u00a0`;

  return (
    <div
      className="h-12 bg-[#F6C20B] flex items-center overflow-hidden"
      data-ocid="running_text.bar"
    >
      <div className="container mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
        {/* Marquee — exactly 2 copies for seamless -50% loop */}
        <div className="flex-1 overflow-hidden">
          <div className="animate-marquee whitespace-nowrap text-[#262729] text-sm font-medium inline-block">
            {item}
            {item}
          </div>
        </div>
        {/* Search desktop */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (query.trim())
              window.location.href = `/search?q=${encodeURIComponent(query)}`;
          }}
          className="hidden md:flex items-center bg-white/80 border border-[#E5E7EB] h-8"
        >
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            type="search"
            placeholder="Cari kendaraan..."
            className="px-3 text-sm text-[#262729] bg-transparent outline-none w-44"
            data-ocid="running_text.search_input"
          />
          <button
            type="submit"
            className="px-3 text-[#262729] hover:text-[#CC0000] transition-colors"
            aria-label="Cari"
            data-ocid="running_text.search_button"
          >
            <Search className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}

// ─ Product Card ─────────────────────────────────────────────────────────────────

interface _ProductCardProps {
  name: string;
  slug: string;
  category: string;
  imageId?: string;
  price?: bigint | null;
  linkPrefix: string;
  showWA?: boolean;
  waNumber?: string;
  accent?: "red" | "yellow";
}

function _ProductCard({
  name,
  slug,
  category,
  imageId,
  price,
  linkPrefix,
  showWA,
  waNumber,
  accent = "red",
}: _ProductCardProps) {
  const imgUrl = useMediaUrl(imageId);
  const accentColor = accent === "yellow" ? "#F6C20B" : "#CC0000";

  return (
    <div
      className="bg-card border border-border group overflow-hidden shadow-sm hover:shadow-md transition-shadow"
      data-ocid="product.card"
    >
      <Link to={`${linkPrefix}/${slug}` as any}>
        <div className="aspect-[4/3] overflow-hidden bg-muted relative">
          {imgUrl ? (
            <img
              src={imgUrl}
              alt={name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <div className="w-16 h-16 bg-border flex items-center justify-center">
                <span className="text-muted-foreground text-2xl font-bold">
                  {name[0]}
                </span>
              </div>
            </div>
          )}
          <Badge
            className="absolute top-2 left-2 text-xs"
            style={{ background: accentColor, color: "#fff", border: "none" }}
          >
            {category}
          </Badge>
        </div>
        <div className="p-3">
          <h3 className="font-semibold text-foreground text-sm truncate mb-0.5">
            {name}
          </h3>
          {price ? (
            <p className="text-xs text-muted-foreground">
              Mulai {formatRupiah(price)}
            </p>
          ) : (
            <p className="text-xs text-muted-foreground">Hubungi untuk harga</p>
          )}
        </div>
      </Link>
      {showWA && (
        <div className="px-3 pb-3">
          <a
            href={`https://wa.me/${waNumber ?? "6285212340778"}?text=Halo%2C%20saya%20tertarik%20dengan%20${encodeURIComponent(name)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 bg-[#398E3D] text-white text-xs font-semibold py-1.5 hover:bg-[#2d7531] transition-colors w-full"
            data-ocid="product.wa_button"
          >
            <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
          </a>
        </div>
      )}
    </div>
  );
}

// ─ MMKSI Carousel ───────────────────────────────────────────────────────────────

// Individual MMKSI card that resolves its own image URL
function MmksiProductCard({ p }: { p: MmksiProduct }) {
  const imgUrl = useMediaUrl(p.heroMediaId);
  const isValidImg = imgUrl?.startsWith("https://");

  return (
    <Link to={`/mmksi/${p.slug}` as any} className="block">
      <div className="rounded-none overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 bg-white border border-gray-100 h-full flex flex-col">
        <div className="overflow-hidden">
          {isValidImg ? (
            <img
              src={imgUrl}
              alt={p.name}
              className="aspect-video object-cover w-full hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
          ) : (
            <div className="aspect-video bg-gray-100 flex items-center justify-center">
              <span className="text-gray-300 text-4xl font-bold">
                {p.name[0]}
              </span>
            </div>
          )}
        </div>
        <div className="p-2 md:p-4 bg-[#F9FAFB] flex flex-col flex-1">
          <h3 className="text-base font-bold text-gray-900 mt-2 hover:text-[#CC0000] transition-colors">
            {p.name}
          </h3>
          <p className="text-sm text-gray-500 mt-2 line-clamp-2 leading-relaxed hidden md:block">
            {p.description
              ? p.description.replace(/<[^>]*>/g, "").slice(0, 120)
              : "Kendaraan pilihan keluarga Indonesia."}
          </p>
          <div className="flex items-center justify-between mt-2">
            <span className="text-sm text-gray-700">
              Harga mulai: Hubungi Kami
            </span>
          </div>
          <div className="mt-auto pt-2">
            <div className="w-full text-xs font-bold text-white bg-[#CC0000] px-3 py-2 text-center">
              Lihat Detail
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

function MmksiCarouselSection() {
  const { data: products = [], isLoading } = useMmksiProducts();
  const active = products.filter((p) => p.isActive);

  return (
    <section className="py-10 bg-background" data-ocid="home.mmksi_section">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex items-end justify-between mb-6">
          <div>
            <p className="text-[#CC0000] text-xs font-semibold uppercase tracking-wider mb-1">
              Kendaraan Pilihan
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground font-display">
              Produk Mitsubishi
            </h2>
          </div>
          <Link
            to="/mmksi"
            className="text-sm text-[#CC0000] hover:underline font-medium"
            data-ocid="home.mmksi_all_link"
          >
            Lihat Semua &rarr;
          </Link>
        </div>
        <div className="max-w-7xl mx-auto">
          {isLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {["a", "b", "c", "d", "e", "f", "g", "h"].map((id) => (
                <div
                  key={`mmksi-skel-${id}`}
                  className="rounded-none overflow-hidden shadow-sm bg-white border border-gray-100 h-full flex flex-col animate-pulse"
                >
                  <div className="aspect-video bg-gray-200" />
                  <div className="p-2 md:p-4 bg-[#F9FAFB] flex flex-col flex-1">
                    <div className="h-4 bg-gray-200 rounded mt-2" />
                    <div className="h-3 bg-gray-200 rounded mt-2" />
                    <div className="h-3 bg-gray-200 rounded mt-2 w-2/3" />
                    <div className="mt-auto pt-2 h-8 bg-gray-200 rounded" />
                  </div>
                </div>
              ))}
            </div>
          ) : active.length === 0 ? (
            <div
              className="text-center py-12 text-muted-foreground"
              data-ocid="home.mmksi_empty_state"
            >
              <p>
                Produk belum tersedia. Admin dapat menambahkan melalui panel
                admin.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {active.map((p, i) => (
                <div
                  key={p.id.toString()}
                  data-ocid={`home.mmksi.item.${i + 1}`}
                >
                  <MmksiProductCard p={p} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

// ─ Fuso Carousel ────────────────────────────────────────────────────────────────

// Individual Fuso card that resolves its own image URL
function FusoProductCard({ p }: { p: FusoProduct }) {
  const imgUrl = useMediaUrl(p.mainImageId);
  const isValidImg = imgUrl?.startsWith("https://");
  const categorySlug =
    p.category === FusoCategory.light_duty
      ? "light-duty"
      : p.category === FusoCategory.medium_duty
        ? "medium-duty"
        : "tractor-head";

  return (
    <Link to={`/fuso/${categorySlug}/${p.slug}` as any} className="block">
      <div className="rounded-none overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 bg-white border border-gray-100 h-full flex flex-col">
        <div className="overflow-hidden">
          {isValidImg ? (
            <img
              src={imgUrl}
              alt={p.name}
              className="aspect-video object-cover w-full hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
          ) : (
            <div className="aspect-video bg-gray-100 flex items-center justify-center">
              <span className="text-gray-300 text-4xl font-bold">
                {p.name[0]}
              </span>
            </div>
          )}
        </div>
        <div className="p-2 md:p-4 bg-[#F9FAFB] flex flex-col flex-1">
          <h3 className="text-base font-bold text-gray-900 mt-2 hover:text-[#FE5E00] transition-colors">
            {p.name}
          </h3>
          <p className="text-sm text-gray-500 mt-2 line-clamp-2 leading-relaxed hidden md:block">
            {p.description
              ? p.description.replace(/<[^>]*>/g, "").slice(0, 120)
              : "Kendaraan niaga handal untuk bisnis Anda."}
          </p>
          <p className="text-sm text-gray-700 mt-2">
            {p.priceChassisMin
              ? `Harga Chassis: ${formatRupiah(p.priceChassisMin)}`
              : "Harga Chassis: Hubungi Kami"}
          </p>
          <div className="border-t border-gray-100 mt-2 md:mt-4 pt-2 md:pt-4 mt-auto">
            <span className="text-sm font-bold text-[#FE5E00]">
              Lihat Detail &rarr;
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

function FusoCarouselSection() {
  const { data: productsLD = [], isLoading: loadingLD } = useFusoProducts(
    FusoCategory.light_duty,
  );
  const { data: productsMD = [], isLoading: loadingMD } = useFusoProducts(
    FusoCategory.medium_duty,
  );
  const { data: productsTH = [], isLoading: loadingTH } = useFusoProducts(
    FusoCategory.tractor_head,
  );
  const allFuso = [
    ...productsLD.filter((p) => p.isActive),
    ...productsMD.filter((p) => p.isActive),
    ...productsTH.filter((p) => p.isActive),
  ];
  const isLoading = loadingLD || loadingMD || loadingTH;

  return (
    <section className="py-10 bg-muted/30" data-ocid="home.fuso_section">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex items-end justify-between mb-6">
          <div>
            <p className="text-[#FE5E00] text-xs font-semibold uppercase tracking-wider mb-1">
              Kendaraan Niaga
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground font-display">
              Produk Mitsubishi Fuso
            </h2>
          </div>
          <Link
            to="/fuso"
            className="text-sm text-[#FE5E00] hover:underline font-medium"
            data-ocid="home.fuso_all_link"
          >
            Lihat Semua &rarr;
          </Link>
        </div>
        <div className="max-w-7xl mx-auto">
          {isLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {["a", "b", "c", "d", "e", "f", "g", "h"].map((id) => (
                <div
                  key={`fuso-skel-${id}`}
                  className="rounded-none overflow-hidden shadow-sm bg-white border border-gray-100 h-full flex flex-col animate-pulse"
                >
                  <div className="aspect-video bg-gray-200" />
                  <div className="p-2 md:p-4 bg-[#F9FAFB] flex flex-col flex-1">
                    <div className="h-4 bg-gray-200 rounded mt-2" />
                    <div className="h-3 bg-gray-200 rounded mt-2" />
                    <div className="h-3 bg-gray-200 rounded mt-2 w-3/4" />
                    <div className="mt-auto pt-2 h-6 bg-gray-200 rounded w-1/2" />
                  </div>
                </div>
              ))}
            </div>
          ) : allFuso.length === 0 ? (
            <div
              className="text-center py-12 text-muted-foreground"
              data-ocid="home.fuso_empty_state"
            >
              <p>Produk Fuso belum tersedia.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {allFuso.map((p, i) => (
                <div
                  key={p.id.toString()}
                  data-ocid={`home.fuso.item.${i + 1}`}
                >
                  <FusoProductCard p={p} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

// ─ Tentang Dealer ───────────────────────────────────────────────────────────────

const STATS = [
  { value: "1000+", label: "Unit Terjual" },
  { value: "40+", label: "Tahun Pengalaman" },
  { value: "98%", label: "Pelanggan Puas" },
  { value: "47", label: "Cabang Dealer" },
];

function TentangSection() {
  const { data: settings } = useSiteSettings();

  return (
    <section className="py-12 bg-[#F6C20B]" data-ocid="home.tentang_section">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-[#262729]/70 text-xs font-semibold uppercase tracking-wider mb-2">
              Tentang Kami
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-[#262729] font-display mb-4">
              {settings?.aboutTitle ?? "Mitsubishi Srikandi Subang"}
            </h2>
            <div
              className="text-[#262729]/80 text-sm leading-relaxed"
              // biome-ignore lint/security/noDangerouslySetInnerHtml: rich text from admin CMS
              dangerouslySetInnerHTML={{
                __html:
                  settings?.aboutDescription ??
                  "Dealer resmi Mitsubishi yang melayani kebutuhan kendaraan penumpang dan niaga di wilayah Subang dan sekitarnya dengan pelayanan profesional dan terpercaya.",
              }}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            {STATS.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-[#262729] p-5 text-center"
              >
                <p className="text-3xl font-bold text-[#F6C20B] font-display">
                  {s.value}
                </p>
                <p className="text-white text-sm mt-1">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─ Keunggulan ────────────────────────────────────────────────────────────────────

const KEUNGGULAN = [
  {
    icon: CreditCard,
    title: "Angsuran Ringan",
    desc: "Cicilan disesuaikan kemampuan finansial Anda",
  },
  {
    icon: Percent,
    title: "DP Rendah",
    desc: "Uang muka terjangkau untuk semua tipe kendaraan",
  },
  {
    icon: CheckCircle,
    title: "Persyaratan Mudah",
    desc: "Proses pengajuan cepat dengan dokumen minimal",
  },
  {
    icon: HandshakeIcon,
    title: "Nego Sampai Deal",
    desc: "Harga fleksibel, kami siap bernegosiasi",
  },
];

function KeunggulanSection() {
  return (
    <section
      className="py-12 bg-background"
      data-ocid="home.keunggulan_section"
    >
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-8">
          <p className="text-[#CC0000] text-xs font-semibold uppercase tracking-wider mb-1">
            Kenapa Kami
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground font-display">
            Keunggulan Dealer Kami
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {KEUNGGULAN.map((k, i) => (
            <motion.div
              key={k.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card border border-border p-6 text-center group hover:border-[#CC0000] transition-colors"
            >
              <div className="w-12 h-12 bg-[#CC0000]/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-[#CC0000] transition-colors">
                <k.icon className="w-6 h-6 text-[#CC0000] group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">{k.title}</h3>
              <p className="text-muted-foreground text-sm">{k.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─ Blog + Search ────────────────────────────────────────────────────────────────

function BlogSearchSection() {
  const { data: posts = [] } = useBlogPosts();
  const latest = posts.filter((p) => p.isActive).slice(0, 5);
  const [query, setQuery] = useState("");

  return (
    <section className="py-12 bg-muted/30" data-ocid="home.blog_section">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Blog list */}
          <div className="lg:col-span-2">
            <h2 className="text-xl font-bold text-foreground font-display mb-5">
              Artikel Terbaru
            </h2>
            {latest.length === 0 ? (
              <div
                className="text-center py-8 text-muted-foreground"
                data-ocid="home.blog_empty_state"
              >
                Belum ada artikel.
              </div>
            ) : (
              <div className="space-y-3">
                {latest.map((post, i) => (
                  <motion.div
                    key={post.id.toString()}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    data-ocid={`home.blog.item.${i + 1}`}
                  >
                    <Link
                      to={`/blog/${post.slug}` as any}
                      className="flex gap-3 bg-card border border-border p-3 hover:border-[#CC0000] transition-colors group"
                    >
                      <BlogPostThumb
                        coverId={post.coverId}
                        title={post.title}
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-muted-foreground mb-0.5">
                          {formatDate(post.createdAt)}
                        </p>
                        <h3 className="text-sm font-semibold text-foreground line-clamp-2 group-hover:text-[#CC0000] transition-colors">
                          {post.title}
                        </h3>
                        <p className="text-xs text-muted-foreground mt-1 line-clamp-1">
                          {post.summary}
                        </p>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            )}
            <Link
              to="/blog"
              className="inline-block mt-4 text-sm text-[#CC0000] hover:underline font-medium"
              data-ocid="home.blog_all_link"
            >
              Lihat Semua Artikel &rarr;
            </Link>
          </div>
          {/* Search sidebar */}
          <div>
            <h3 className="text-lg font-bold text-foreground font-display mb-4">
              Cari di Website
            </h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (query.trim())
                  window.location.href = `/search?q=${encodeURIComponent(query)}`;
              }}
              className="flex mb-4"
            >
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                type="search"
                placeholder="Cari kendaraan, artikel, promo..."
                className="flex-1 border border-border px-3 py-2 text-sm focus:outline-none focus:border-[#CC0000] bg-card text-foreground"
                data-ocid="home.global_search_input"
              />
              <button
                type="submit"
                className="bg-[#CC0000] text-white px-4"
                aria-label="Cari"
                data-ocid="home.global_search_button"
              >
                <Search className="w-4 h-4" />
              </button>
            </form>
            <div className="space-y-2 text-sm">
              {[
                { href: "/mmksi", label: "Produk Mitsubishi MMKSI" },
                { href: "/fuso", label: "Produk Mitsubishi Fuso" },
                { href: "/promo", label: "Promo Terkini" },
                { href: "/simulasi-kredit", label: "Simulasi Kredit" },
                { href: "/kontak", label: "Hubungi Sales" },
              ].map((l) => (
                <Link
                  key={l.href}
                  to={l.href}
                  className="block text-muted-foreground hover:text-[#CC0000] py-1 border-b border-border transition-colors"
                >
                  &rsaquo; {l.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function BlogPostThumb({
  coverId,
  title,
}: { coverId?: string; title: string }) {
  const url = useMediaUrl(coverId);
  return (
    <div className="w-16 h-16 flex-shrink-0 bg-muted overflow-hidden">
      {url ? (
        <img
          src={url}
          alt={title}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center bg-[#CC0000]/10">
          <Calendar className="w-5 h-5 text-[#CC0000]/50" />
        </div>
      )}
    </div>
  );
}

// ─ CTA ─────────────────────────────────────────────────────────────────────────

function CTASection() {
  const { data: settings } = useSiteSettings();
  const waNumber = settings?.whatsapp ?? "6285212340778";
  const waLink = `https://wa.me/${waNumber}?text=Halo%20Fuad%2C%20saya%20tertarik%20dengan%20kendaraan%20Mitsubishi.%20Mohon%20informasinya.`;

  return (
    <section className="py-14 bg-[#CC0000]" data-ocid="home.cta_section">
      <div className="container mx-auto px-4 sm:px-6 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-white font-display mb-3">
          Siap Memiliki Mitsubishi Impian Anda?
        </h2>
        <p className="text-white/80 mb-6 max-w-xl mx-auto">
          Konsultasikan kebutuhan kendaraan Anda dengan Sales Consultant kami.
          Gratis konsultasi, harga transparan.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#262729] text-white px-6 py-3 font-semibold hover:bg-black transition-colors"
            data-ocid="home.cta_wa_button"
          >
            <MessageCircle className="w-5 h-5" /> Hubungi via WhatsApp
          </a>
          <Link
            to="/simulasi-kredit"
            className="inline-flex items-center gap-2 bg-white text-[#CC0000] px-6 py-3 font-semibold hover:bg-[#f5f5f5] transition-colors"
            data-ocid="home.cta_simulasi_button"
          >
            Simulasi Kredit
          </Link>
        </div>
      </div>
    </section>
  );
}

// ─ Main Page ─────────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <>
      <HeroSlider />
      <RunningTextBar />
      <MmksiCarouselSection />
      <FusoCarouselSection />
      <section className="py-10 bg-background" data-ocid="home.sales_section">
        <div className="container mx-auto px-4 sm:px-6 max-w-sm mx-auto">
          <SalesCard />
        </div>
      </section>
      <TentangSection />
      <KeunggulanSection />
      <BlogSearchSection />
      <CTASection />
    </>
  );
}
