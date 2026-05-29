import { createActor } from "@/backend";
import { LogoType, SocialPlatform } from "@/backend";
import type {
  HeroSettings,
  HomepageSlider,
  SalesProfile,
  SeoMeta,
  SiteLogo,
  SiteSettings,
  SocialLink,
} from "@/backend";
import MediaPicker from "@/components/ui/MediaPicker";
import RichTextEditor from "@/components/ui/RichTextEditor";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { useActor } from "@caffeineai/core-infrastructure";
import { useEffect, useState } from "react";
import {
  SiFacebook,
  SiInstagram,
  SiTiktok,
  SiX,
  SiYoutube,
} from "react-icons/si";
import { toast } from "sonner";

function strToBigint(s: string | undefined): bigint | undefined {
  if (!s) return undefined;
  try {
    return BigInt(s);
  } catch {
    return undefined;
  }
}

function SectionSkeleton() {
  return (
    <div className="space-y-3">
      <Skeleton className="h-4 w-48" />
      <Skeleton className="h-10 w-full" />
      <Skeleton className="h-10 w-full" />
    </div>
  );
}

function SaveButton({
  onClick,
  loading,
}: { onClick: () => void; loading: boolean }) {
  return (
    <Button
      type="button"
      onClick={onClick}
      disabled={loading}
      className="mt-4"
      data-ocid="pengaturan.save_button"
    >
      {loading ? "Menyimpan..." : "Simpan"}
    </Button>
  );
}

export default function PengaturanAdmin() {
  const { actor, isFetching } = useActor(createActor);
  const actorReady = !!actor && !isFetching;

  const [initialLoading, setInitialLoading] = useState(true);
  const [savingSection, setSavingSection] = useState<string | null>(null);

  // section 1 – logos
  const [logos, setLogos] = useState<Record<string, bigint | undefined>>({});

  // section 2 – hero
  const [heroSettings, setHeroSettings] = useState<HeroSettings>({
    heroVideoId: undefined,
    mmksiCatalogHeroId: undefined,
    fusoHeroId: undefined,
    fusoLightDutyHeroId: undefined,
    fusoMediumDutyHeroId: undefined,
    fusoTractorHeadHeroId: undefined,
  });
  const [sliders, setSliders] = useState<
    {
      id: bigint;
      title: string;
      subtitle: string;
      mediaId: bigint | undefined;
      displayOrder: bigint;
    }[]
  >([]);
  const [runningText, setRunningText] = useState("");

  // section 3 – site info
  const [siteSettings, setSiteSettings] = useState<SiteSettings>({
    siteName: "",
    phone: "",
    whatsapp: "",
    email: "",
    address: "",
    workingHours: "",
    aboutTitle: "",
    aboutDescription: "",
    footerAbout: "",
    runningText: "",
  });

  // section 4 – about
  const [aboutTitle, setAboutTitle] = useState("");
  const [aboutDescription, setAboutDescription] = useState("");
  const [footerAbout, setFooterAbout] = useState("");

  // section 5 – sales
  const [salesName, setSalesName] = useState("");
  const [salesPhotoId, setSalesPhotoId] = useState<bigint | undefined>(
    undefined,
  );

  // section 6 – socials
  const [socials, setSocials] = useState<Record<string, string>>({
    tiktok: "",
    facebook: "",
    youtube: "",
    instagram: "",
    twitter: "",
  });

  // section 7 – seo
  const [seoMeta, setSeoMeta] = useState<Partial<SeoMeta>>({
    metaTitle: "",
    metaDescription: "",
    metaKeywords: "",
    canonicalUrl: "",
  });
  const [seoOgImageId, setSeoOgImageId] = useState<bigint | undefined>(
    undefined,
  );

  // biome-ignore lint/correctness/useExhaustiveDependencies: load on actor ready only
  useEffect(() => {
    if (!actorReady) return;
    async function loadAll() {
      if (!actor) return;
      try {
        const [settings, sales, socialLinks, hero, sldrs, logosArr, seo] =
          await Promise.all([
            actor.getSiteSettings(),
            actor.getSalesProfile(),
            actor.listSocialLinks(),
            actor.getHeroSettings(),
            actor.listHomepageSliders(),
            actor.listLogos(),
            actor.getSeoMeta("global", BigInt(0)),
          ]);

        setSiteSettings(settings);
        setRunningText(settings.runningText);
        setAboutTitle(settings.aboutTitle);
        setAboutDescription(settings.aboutDescription);
        setFooterAbout(settings.footerAbout);

        setSalesName(sales.name);
        if ((sales as SalesProfile).photoId)
          setSalesPhotoId(strToBigint((sales as SalesProfile).photoId));

        const socialMap: Record<string, string> = {
          tiktok: "",
          facebook: "",
          youtube: "",
          instagram: "",
          twitter: "",
        };
        for (const s of socialLinks as SocialLink[])
          socialMap[s.platform] = s.url;
        setSocials(socialMap);

        setHeroSettings(hero);

        const sorted = [...(sldrs as HomepageSlider[])].sort(
          (a, b) => Number(a.displayOrder) - Number(b.displayOrder),
        );
        setSliders(
          [1, 2, 3].map((i) => {
            const ex = sorted[i - 1];
            return ex
              ? {
                  id: ex.id,
                  title: ex.title,
                  subtitle: ex.subtitle,
                  mediaId: ex.mediaId ? strToBigint(ex.mediaId) : undefined,
                  displayOrder: ex.displayOrder,
                }
              : {
                  id: BigInt(0),
                  title: "",
                  subtitle: "",
                  mediaId: undefined,
                  displayOrder: BigInt(i),
                };
          }),
        );

        const logoMap: Record<string, bigint | undefined> = {};
        for (const l of logosArr as SiteLogo[]) {
          logoMap[l.logoType] = l.mediaId ? strToBigint(l.mediaId) : undefined;
        }
        setLogos(logoMap);

        if (seo) {
          setSeoMeta(seo);
          setSeoOgImageId(
            seo.ogImageId ? strToBigint(seo.ogImageId) : undefined,
          );
        }
      } catch (err) {
        console.error("Load settings error", err);
        toast.error("Gagal memuat data pengaturan");
      } finally {
        setInitialLoading(false);
      }
    }
    loadAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [actorReady]);

  async function saveLogos() {
    if (!actor) return;
    setSavingSection("logos");
    try {
      const types = Object.values(LogoType) as LogoType[];
      await Promise.all(
        types.map((t) =>
          actor.setLogo(
            t,
            logos[t] !== undefined ? logos[t]!.toString() : null,
          ),
        ),
      );
      toast.success("Logo berhasil disimpan");
    } catch {
      toast.error("Gagal menyimpan logo");
    } finally {
      setSavingSection(null);
    }
  }

  async function saveHero() {
    if (!actor) return;
    setSavingSection("hero");
    try {
      await actor.updateHeroSettings(heroSettings);
      await Promise.all(
        sliders
          .filter((s) => s.id !== BigInt(0))
          .map((s) =>
            actor.updateHomepageSlider(
              s.id,
              s.title,
              s.subtitle,
              s.mediaId !== undefined ? s.mediaId.toString() : null,
              s.displayOrder,
            ),
          ),
      );
      await Promise.all(
        sliders
          .filter((s) => s.id === BigInt(0) && s.title)
          .map((s) =>
            actor.addHomepageSlider(
              s.title,
              s.subtitle,
              s.mediaId !== undefined ? s.mediaId.toString() : null,
              s.displayOrder,
            ),
          ),
      );
      const updated = { ...siteSettings, runningText };
      await actor.updateSiteSettings(updated);
      setSiteSettings(updated);
      const refreshedSliders = await actor.listHomepageSliders();
      const sortedRefreshed = [...(refreshedSliders as HomepageSlider[])].sort(
        (a, b) => Number(a.displayOrder) - Number(b.displayOrder),
      );
      setSliders(
        [1, 2, 3].map((i) => {
          const ex = sortedRefreshed[i - 1];
          return ex
            ? {
                id: ex.id,
                title: ex.title,
                subtitle: ex.subtitle,
                mediaId: ex.mediaId ? strToBigint(ex.mediaId) : undefined,
                displayOrder: ex.displayOrder,
              }
            : {
                id: BigInt(0),
                title: "",
                subtitle: "",
                mediaId: undefined,
                displayOrder: BigInt(i),
              };
        }),
      );
      toast.success("Pengaturan hero berhasil disimpan");
    } catch {
      toast.error("Gagal menyimpan pengaturan hero");
    } finally {
      setSavingSection(null);
    }
  }

  async function saveSiteInfo() {
    if (!actor) return;
    setSavingSection("siteInfo");
    try {
      const updated = {
        ...siteSettings,
        aboutTitle,
        aboutDescription,
        footerAbout,
      };
      await actor.updateSiteSettings(updated);
      setSiteSettings(updated);
      toast.success("Informasi situs berhasil disimpan");
    } catch {
      toast.error("Gagal menyimpan informasi situs");
    } finally {
      setSavingSection(null);
    }
  }

  async function saveAbout() {
    if (!actor) return;
    setSavingSection("about");
    try {
      const updated = {
        ...siteSettings,
        aboutTitle,
        aboutDescription,
        footerAbout,
      };
      await actor.updateSiteSettings(updated);
      setSiteSettings(updated);
      toast.success("Tentang Kami berhasil disimpan");
    } catch {
      toast.error("Gagal menyimpan Tentang Kami");
    } finally {
      setSavingSection(null);
    }
  }

  async function saveSales() {
    if (!actor) return;
    setSavingSection("sales");
    try {
      await actor.updateSalesProfile(
        salesName,
        salesPhotoId !== undefined ? salesPhotoId.toString() : null,
      );
      toast.success("Profil sales berhasil disimpan");
    } catch {
      toast.error("Gagal menyimpan profil sales");
    } finally {
      setSavingSection(null);
    }
  }

  async function saveSocials() {
    if (!actor) return;
    setSavingSection("socials");
    try {
      const platforms = Object.values(SocialPlatform) as SocialPlatform[];
      await Promise.all(
        platforms.map((p) => actor.setSocialLink(p, socials[p] ?? "")),
      );
      toast.success("Media sosial berhasil disimpan");
    } catch {
      toast.error("Gagal menyimpan media sosial");
    } finally {
      setSavingSection(null);
    }
  }

  async function saveSeo() {
    if (!actor) return;
    setSavingSection("seo");
    try {
      await actor.setSeoMeta(
        "global",
        BigInt(0),
        seoMeta.metaTitle ?? "",
        seoMeta.metaDescription ?? "",
        seoMeta.metaKeywords ?? "",
        seoOgImageId !== undefined ? seoOgImageId.toString() : null,
        seoMeta.canonicalUrl ?? "",
      );
      toast.success("SEO global berhasil disimpan");
    } catch {
      toast.error("Gagal menyimpan SEO global");
    } finally {
      setSavingSection(null);
    }
  }

  function updateSlider(
    idx: number,
    field: "title" | "subtitle" | "mediaId",
    value: string | bigint | undefined,
  ) {
    setSliders((prev) =>
      prev.map((s, i) => (i === idx ? { ...s, [field]: value } : s)),
    );
  }

  if (initialLoading) {
    return (
      <div className="container mx-auto px-4 sm:px-6 py-8 space-y-6">
        <h1 className="text-2xl font-bold font-display">Pengaturan Website</h1>
        <SectionSkeleton />
        <SectionSkeleton />
        <SectionSkeleton />
      </div>
    );
  }

  const logoFields: { key: string; label: string }[] = [
    { key: "main", label: "Logo Utama" },
    { key: "favicon", label: "Favicon" },
    { key: "navbarMmksi", label: "Logo Navbar MMKSI" },
    { key: "navbarFuso", label: "Logo Navbar Fuso" },
    { key: "footer", label: "Logo Footer" },
    { key: "adminLogin", label: "Logo Halaman Login Admin" },
  ];

  const socialFields: { key: string; label: string; icon: React.ReactNode }[] =
    [
      {
        key: "tiktok",
        label: "TikTok",
        icon: <SiTiktok className="w-5 h-5" />,
      },
      {
        key: "facebook",
        label: "Facebook",
        icon: <SiFacebook className="w-5 h-5 text-blue-600" />,
      },
      {
        key: "youtube",
        label: "YouTube",
        icon: <SiYoutube className="w-5 h-5 text-red-600" />,
      },
      {
        key: "instagram",
        label: "Instagram",
        icon: <SiInstagram className="w-5 h-5 text-pink-500" />,
      },
      {
        key: "twitter",
        label: "Twitter / X",
        icon: <SiX className="w-5 h-5" />,
      },
    ];

  return (
    <div className="container mx-auto px-4 sm:px-6 py-8">
      <div className="mb-8">
        <h1
          className="text-2xl font-bold font-display"
          data-ocid="pengaturan.page"
        >
          Pengaturan Website
        </h1>
        <p className="text-muted-foreground mt-1">
          Kelola seluruh konfigurasi global website dari sini.
        </p>
      </div>

      <Accordion type="multiple" defaultValue={["logos"]} className="space-y-4">
        {/* ── SECTION 1: LOGOS ──────────────────────────────────────── */}
        <AccordionItem
          value="logos"
          className="bg-card border rounded-none shadow-sm"
          data-ocid="pengaturan.logos.section"
        >
          <AccordionTrigger className="px-6 py-4 text-base font-semibold hover:no-underline">
            🖼️ Logo & Branding
          </AccordionTrigger>
          <AccordionContent className="px-6 pb-6">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {logoFields.map(({ key, label }) => (
                <div key={key} className="space-y-2">
                  <Label>{label}</Label>
                  <MediaPicker
                    accept="image"
                    label={`Pilih ${label}`}
                    value={logos[key]}
                    onChange={(id) =>
                      setLogos((prev) => ({ ...prev, [key]: id }))
                    }
                  />
                </div>
              ))}
            </div>
            <SaveButton
              onClick={saveLogos}
              loading={savingSection === "logos"}
            />
          </AccordionContent>
        </AccordionItem>

        {/* ── SECTION 2: HERO ───────────────────────────────────────── */}
        <AccordionItem
          value="hero"
          className="bg-card border rounded-none shadow-sm"
          data-ocid="pengaturan.hero.section"
        >
          <AccordionTrigger className="px-6 py-4 text-base font-semibold hover:no-underline">
            🎬 Hero Homepage
          </AccordionTrigger>
          <AccordionContent className="px-6 pb-6 space-y-6">
            <div className="space-y-2">
              <Label>Hero Video Homepage</Label>
              <MediaPicker
                accept="video"
                label="Pilih Video Hero"
                value={
                  heroSettings.heroVideoId
                    ? strToBigint(heroSettings.heroVideoId)
                    : undefined
                }
                onChange={(id) =>
                  setHeroSettings((prev) => ({
                    ...prev,
                    heroVideoId: id !== undefined ? id.toString() : undefined,
                  }))
                }
              />
            </div>

            <div className="space-y-2">
              <Label>Running Text</Label>
              <Input
                value={runningText}
                onChange={(e) => setRunningText(e.target.value)}
                placeholder="Teks berjalan di navbar..."
                data-ocid="pengaturan.running_text.input"
              />
            </div>

            <div className="space-y-4">
              <p className="font-medium text-sm text-muted-foreground">
                Banner Slider (3 Banner)
              </p>
              {sliders.map((slider, idx) => (
                <div
                  key={slider.id?.toString() || String(idx)}
                  className="border border-border p-4 space-y-3 bg-muted/30"
                  data-ocid={`pengaturan.slider.item.${idx + 1}`}
                >
                  <p className="font-semibold text-sm">Slider {idx + 1}</p>
                  <div className="space-y-2">
                    <Label>Banner Image</Label>
                    <MediaPicker
                      accept="image"
                      label="Pilih Banner"
                      value={slider.mediaId}
                      onChange={(id) => updateSlider(idx, "mediaId", id)}
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <Label>Judul</Label>
                      <Input
                        value={slider.title}
                        onChange={(e) =>
                          updateSlider(idx, "title", e.target.value)
                        }
                        placeholder="Judul banner"
                        data-ocid={`pengaturan.slider_title.${idx + 1}.input`}
                      />
                    </div>
                    <div className="space-y-1">
                      <Label>Sub Judul</Label>
                      <Input
                        value={slider.subtitle}
                        onChange={(e) =>
                          updateSlider(idx, "subtitle", e.target.value)
                        }
                        placeholder="Sub judul banner"
                        data-ocid={`pengaturan.slider_subtitle.${idx + 1}.input`}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <SaveButton onClick={saveHero} loading={savingSection === "hero"} />
          </AccordionContent>
        </AccordionItem>

        {/* ── SECTION 3: SITE INFO ─────────────────────────────────── */}
        <AccordionItem
          value="siteInfo"
          className="bg-card border rounded-none shadow-sm"
          data-ocid="pengaturan.siteinfo.section"
        >
          <AccordionTrigger className="px-6 py-4 text-base font-semibold hover:no-underline">
            ℹ️ Informasi Situs
          </AccordionTrigger>
          <AccordionContent className="px-6 pb-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(
                [
                  ["siteName", "Nama Situs", "text"],
                  ["workingHours", "Jam Operasional", "text"],
                  ["phone", "Nomor Telepon", "tel"],
                  ["whatsapp", "Nomor WhatsApp", "tel"],
                  ["email", "Email", "email"],
                ] as [keyof SiteSettings, string, string][]
              ).map(([field, label, type]) => (
                <div key={field} className="space-y-1">
                  <Label>{label}</Label>
                  <Input
                    type={type}
                    value={siteSettings[field] as string}
                    onChange={(e) =>
                      setSiteSettings((prev) => ({
                        ...prev,
                        [field]: e.target.value,
                      }))
                    }
                    data-ocid={`pengaturan.${field}.input`}
                  />
                </div>
              ))}
              <div className="space-y-1 md:col-span-2">
                <Label>Alamat Dealer</Label>
                <Textarea
                  value={siteSettings.address}
                  onChange={(e) =>
                    setSiteSettings((prev) => ({
                      ...prev,
                      address: e.target.value,
                    }))
                  }
                  rows={3}
                  data-ocid="pengaturan.address.textarea"
                />
              </div>
            </div>
            <SaveButton
              onClick={saveSiteInfo}
              loading={savingSection === "siteInfo"}
            />
          </AccordionContent>
        </AccordionItem>

        {/* ── SECTION 4: ABOUT ─────────────────────────────────────── */}
        <AccordionItem
          value="about"
          className="bg-card border rounded-none shadow-sm"
          data-ocid="pengaturan.about.section"
        >
          <AccordionTrigger className="px-6 py-4 text-base font-semibold hover:no-underline">
            🏢 Tentang Kami
          </AccordionTrigger>
          <AccordionContent className="px-6 pb-6 space-y-4">
            <div className="space-y-1">
              <Label>Judul Tentang Kami</Label>
              <Input
                value={aboutTitle}
                onChange={(e) => setAboutTitle(e.target.value)}
                placeholder="Judul section about di homepage"
                data-ocid="pengaturan.about_title.input"
              />
            </div>
            <div className="space-y-1">
              <Label>Deskripsi Tentang Kami</Label>
              <RichTextEditor
                value={aboutDescription}
                onChange={setAboutDescription}
                placeholder="Deskripsi tentang dealer..."
                minHeight={200}
              />
            </div>
            <div className="space-y-1">
              <Label>Deskripsi Footer (About Us Footer)</Label>
              <Textarea
                value={footerAbout}
                onChange={(e) => setFooterAbout(e.target.value)}
                rows={3}
                placeholder="Teks singkat di footer..."
                data-ocid="pengaturan.footer_about.textarea"
              />
            </div>
            <SaveButton
              onClick={saveAbout}
              loading={savingSection === "about"}
            />
          </AccordionContent>
        </AccordionItem>

        {/* ── SECTION 5: SALES PROFILE ─────────────────────────────── */}
        <AccordionItem
          value="sales"
          className="bg-card border rounded-none shadow-sm"
          data-ocid="pengaturan.sales.section"
        >
          <AccordionTrigger className="px-6 py-4 text-base font-semibold hover:no-underline">
            👤 Profil Sales Consultant
          </AccordionTrigger>
          <AccordionContent className="px-6 pb-6 space-y-4">
            <div className="space-y-1">
              <Label>Foto Sales Consultant</Label>
              <MediaPicker
                accept="image"
                label="Pilih Foto Sales"
                value={salesPhotoId}
                onChange={setSalesPhotoId}
              />
            </div>
            <div className="space-y-1">
              <Label>Nama Sales Consultant</Label>
              <Input
                value={salesName}
                onChange={(e) => setSalesName(e.target.value)}
                placeholder="Nama lengkap sales"
                data-ocid="pengaturan.sales_name.input"
              />
            </div>
            <SaveButton
              onClick={saveSales}
              loading={savingSection === "sales"}
            />
          </AccordionContent>
        </AccordionItem>

        {/* ── SECTION 6: SOCIAL MEDIA ──────────────────────────────── */}
        <AccordionItem
          value="socials"
          className="bg-card border rounded-none shadow-sm"
          data-ocid="pengaturan.socials.section"
        >
          <AccordionTrigger className="px-6 py-4 text-base font-semibold hover:no-underline">
            📲 Media Sosial
          </AccordionTrigger>
          <AccordionContent className="px-6 pb-6 space-y-4">
            {socialFields.map(({ key, label, icon }) => (
              <div key={key} className="space-y-1">
                <Label className="flex items-center gap-2">
                  {icon} {label}
                </Label>
                <Input
                  value={socials[key] ?? ""}
                  onChange={(e) =>
                    setSocials((prev) => ({ ...prev, [key]: e.target.value }))
                  }
                  placeholder={`https://${key}.com/...`}
                  data-ocid={`pengaturan.social_${key}.input`}
                />
              </div>
            ))}
            <SaveButton
              onClick={saveSocials}
              loading={savingSection === "socials"}
            />
          </AccordionContent>
        </AccordionItem>

        {/* ── SECTION 7: SEO GLOBAL ────────────────────────────────── */}
        <AccordionItem
          value="seo"
          className="bg-card border rounded-none shadow-sm"
          data-ocid="pengaturan.seo.section"
        >
          <AccordionTrigger className="px-6 py-4 text-base font-semibold hover:no-underline">
            🔍 SEO Global Website
          </AccordionTrigger>
          <AccordionContent className="px-6 pb-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <Label>Meta Title</Label>
                <Input
                  value={seoMeta.metaTitle ?? ""}
                  onChange={(e) =>
                    setSeoMeta((prev) => ({
                      ...prev,
                      metaTitle: e.target.value,
                    }))
                  }
                  placeholder="Meta title global..."
                  data-ocid="pengaturan.seo_title.input"
                />
              </div>
              <div className="space-y-1">
                <Label>Canonical URL</Label>
                <Input
                  value={seoMeta.canonicalUrl ?? ""}
                  onChange={(e) =>
                    setSeoMeta((prev) => ({
                      ...prev,
                      canonicalUrl: e.target.value,
                    }))
                  }
                  placeholder="https://"
                  data-ocid="pengaturan.seo_canonical.input"
                />
              </div>
            </div>
            <div className="space-y-1">
              <Label>Meta Description</Label>
              <Textarea
                value={seoMeta.metaDescription ?? ""}
                onChange={(e) =>
                  setSeoMeta((prev) => ({
                    ...prev,
                    metaDescription: e.target.value,
                  }))
                }
                rows={3}
                placeholder="Deskripsi singkat website..."
                data-ocid="pengaturan.seo_description.textarea"
              />
            </div>
            <div className="space-y-1">
              <Label>Meta Keywords</Label>
              <Input
                value={seoMeta.metaKeywords ?? ""}
                onChange={(e) =>
                  setSeoMeta((prev) => ({
                    ...prev,
                    metaKeywords: e.target.value,
                  }))
                }
                placeholder="keyword1, keyword2, keyword3"
                data-ocid="pengaturan.seo_keywords.input"
              />
            </div>
            <div className="space-y-1">
              <Label>OG Image</Label>
              <MediaPicker
                accept="image"
                label="Pilih OG Image"
                value={seoOgImageId}
                onChange={setSeoOgImageId}
              />
            </div>
            <SaveButton onClick={saveSeo} loading={savingSection === "seo"} />
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
