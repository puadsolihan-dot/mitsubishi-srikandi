import { createActor } from "@/backend";
import type {
  BlogCategory,
  BlogComment,
  BlogPost,
  CommentReport,
  CreditRequirement,
  CreditSettings,
  FusoImage,
  FusoProduct,
  FusoSpec,
  HeroSettings,
  HomepageSlider,
  Lead,
  MediaAsset,
  MmksiAfterSaleImage,
  MmksiFeatureImage,
  MmksiFootnote,
  MmksiProduct,
  MmksiSpec,
  MmksiVariant,
  MmksiVariantColor,
  PageViewEntry,
  Promo,
  SalesProfile,
  SeoMeta,
  SiteLogo,
  SiteSettings,
  SocialLink,
  Testimonial,
  TrendEntry,
  User,
  UserRole,
  VisitorStats,
} from "@/backend";
import {
  AnalyticsEventType,
  FileType,
  FusoCategory,
  FusoImageType,
  HeroType,
  LeadSource,
  LogoType,
  MmksiCategory,
} from "@/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export type {
  MmksiProduct,
  MmksiVariant,
  MmksiVariantColor,
  MmksiSpec,
  MmksiFeatureImage,
  MmksiAfterSaleImage,
  MmksiFootnote,
  FusoProduct,
  FusoImage,
  FusoSpec,
  BlogPost,
  BlogComment,
  BlogCategory,
  CommentReport,
  Lead,
  SiteSettings,
  SalesProfile,
  HomepageSlider,
  SocialLink,
  HeroSettings,
  MediaAsset,
  Testimonial,
  Promo,
  CreditSettings,
  CreditRequirement,
  SeoMeta,
  VisitorStats,
  TrendEntry,
  PageViewEntry,
  SiteLogo,
  User,
  UserRole,
};
export {
  AnalyticsEventType,
  FusoCategory,
  MmksiCategory,
  LeadSource,
  LogoType,
  FileType,
  FusoImageType,
  HeroType,
};

// ─── Helpers ──────────────────────────────────────────────────────────────────

/** Returns a direct URL for a media asset ID string, or undefined if none. */
export function useMediaUrl(
  assetId: string | undefined | null,
): string | undefined {
  const { actor, isFetching } = useActor(createActor);
  const { data } = useQuery<MediaAsset | null>({
    queryKey: ["mediaAsset", assetId],
    queryFn: async () => {
      if (!actor || !assetId) return null;
      return actor.getMediaAsset(BigInt(assetId));
    },
    enabled: !!actor && !isFetching && !!assetId,
    staleTime: 5 * 60 * 1000,
  });
  return data?.fileUrl;
}

// ─── Site Settings ────────────────────────────────────────────────────────────

export function useSiteSettings() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<SiteSettings>({
    queryKey: ["siteSettings"],
    queryFn: async () => {
      if (!actor) return {} as SiteSettings;
      return actor.getSiteSettings();
    },
    enabled: !!actor && !isFetching,
    staleTime: 5 * 60 * 1000,
  });
}

export function useUpdateSiteSettings() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (updated: SiteSettings) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateSiteSettings(updated);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["siteSettings"] }),
  });
}

// ─── Sales Profile ────────────────────────────────────────────────────────────

export function useSalesProfile() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<SalesProfile>({
    queryKey: ["salesProfile"],
    queryFn: async () => {
      if (!actor) return { name: "Fuad" } as SalesProfile;
      return actor.getSalesProfile();
    },
    enabled: !!actor && !isFetching,
    staleTime: 5 * 60 * 1000,
  });
}

export function useUpdateSalesProfile() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      name,
      photoId,
    }: { name: string; photoId?: string | null }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateSalesProfile(name, photoId ?? null);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["salesProfile"] }),
  });
}

// ─── Social Links ─────────────────────────────────────────────────────────────

export function useSocialLinks() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<SocialLink[]>({
    queryKey: ["socialLinks"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listSocialLinks();
    },
    enabled: !!actor && !isFetching,
  });
}

// ─── Hero Settings ────────────────────────────────────────────────────────────

export function useHeroSettings() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<HeroSettings>({
    queryKey: ["heroSettings"],
    queryFn: async () => {
      if (!actor) return {} as HeroSettings;
      return actor.getHeroSettings();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUpdateHeroSettings() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (updated: HeroSettings) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateHeroSettings(updated);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["heroSettings"] }),
  });
}

// ─── Homepage Sliders ─────────────────────────────────────────────────────────

export function useHomepageSliders() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<HomepageSlider[]>({
    queryKey: ["homepageSliders"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listHomepageSliders();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddHomepageSlider() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (p: {
      title: string;
      subtitle: string;
      mediaId?: string | null;
      displayOrder: bigint;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addHomepageSlider(
        p.title,
        p.subtitle,
        p.mediaId ?? null,
        p.displayOrder,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["homepageSliders"] }),
  });
}

export function useUpdateHomepageSlider() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (p: {
      id: bigint;
      title: string;
      subtitle: string;
      mediaId?: string | null;
      displayOrder: bigint;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateHomepageSlider(
        p.id,
        p.title,
        p.subtitle,
        p.mediaId ?? null,
        p.displayOrder,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["homepageSliders"] }),
  });
}

export function useDeleteHomepageSlider() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteHomepageSlider(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["homepageSliders"] }),
  });
}

// ─── Logos ────────────────────────────────────────────────────────────────────

export function useLogos() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<SiteLogo[]>({
    queryKey: ["logos"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listLogos();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSetLogo() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      logoType,
      mediaId,
    }: { logoType: LogoType; mediaId: string | null }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.setLogo(logoType, mediaId);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["logos"] }),
  });
}

// ─── MMKSI Products ───────────────────────────────────────────────────────────

export function useMmksiProducts(category?: MmksiCategory) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<MmksiProduct[]>({
    queryKey: ["mmksiProducts", category],
    queryFn: async () => {
      if (!actor) return [];
      if (category)
        return actor
          .listMmksiProducts()
          .then((p) => p.filter((x) => x.category === category));
      return actor.listMmksiProducts();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useMmksiProduct(slug: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<MmksiProduct | null>({
    queryKey: ["mmksiProduct", slug],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getMmksiProductBySlug(slug);
    },
    enabled: !!actor && !isFetching && !!slug,
  });
}

export function useMmksiVariants(productId: bigint | undefined) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<MmksiVariant[]>({
    queryKey: ["mmksiVariants", productId?.toString()],
    queryFn: async () => {
      if (!actor || productId === undefined) return [];
      return actor.listMmksiVariantsByProduct(productId);
    },
    enabled: !!actor && !isFetching && productId !== undefined,
  });
}

export function useMmksiVariantColors(variantId: bigint | undefined) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<MmksiVariantColor[]>({
    queryKey: ["mmksiVariantColors", variantId?.toString()],
    queryFn: async () => {
      if (!actor || variantId === undefined) return [];
      return actor.listMmksiColorsByVariant(variantId);
    },
    enabled: !!actor && !isFetching && variantId !== undefined,
  });
}

export function useMmksiSpecs(productId: bigint | undefined) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<MmksiSpec[]>({
    queryKey: ["mmksiSpecs", productId?.toString()],
    queryFn: async () => {
      if (!actor || productId === undefined) return [];
      return actor.listMmksiSpecsByProduct(productId);
    },
    enabled: !!actor && !isFetching && productId !== undefined,
  });
}

export function useMmksiFootnotes(productId: bigint | undefined) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<MmksiFootnote[]>({
    queryKey: ["mmksiFootnotes", productId?.toString()],
    queryFn: async () => {
      if (!actor || productId === undefined) return [];
      return actor.listMmksiFootnotesByProduct(productId);
    },
    enabled: !!actor && !isFetching && productId !== undefined,
  });
}

export function useMmksiFeatureImages(productId: bigint | undefined) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<MmksiFeatureImage[]>({
    queryKey: ["mmksiFeatureImages", productId?.toString()],
    queryFn: async () => {
      if (!actor || productId === undefined) return [];
      return actor.listMmksiFeatureImagesByProduct(productId);
    },
    enabled: !!actor && !isFetching && productId !== undefined,
  });
}

export function useMmksiAfterSaleImages(productId: bigint | undefined) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<MmksiAfterSaleImage[]>({
    queryKey: ["mmksiAfterSaleImages", productId?.toString()],
    queryFn: async () => {
      if (!actor || productId === undefined) return [];
      return actor.listMmksiAfterSaleImagesByProduct(productId);
    },
    enabled: !!actor && !isFetching && productId !== undefined,
  });
}

export function useAddMmksiProduct() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (p: {
      name: string;
      slug: string;
      category: MmksiCategory;
      description: string;
      heroType: HeroType;
      heroMediaId?: string | null;
      titleImageId?: string | null;
      brochureId?: string | null;
      isActive: boolean;
      displayOrder: bigint;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addMmksiProduct(
        p.name,
        p.slug,
        p.category,
        p.description,
        p.heroType,
        p.heroMediaId ?? null,
        p.titleImageId ?? null,
        p.brochureId ?? null,
        p.isActive,
        p.displayOrder,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["mmksiProducts"] }),
  });
}

export function useUpdateMmksiProduct() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (p: {
      id: bigint;
      name: string;
      slug: string;
      category: MmksiCategory;
      description: string;
      heroType: HeroType;
      heroMediaId?: string | null;
      titleImageId?: string | null;
      brochureId?: string | null;
      isActive: boolean;
      displayOrder: bigint;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateMmksiProduct(
        p.id,
        p.name,
        p.slug,
        p.category,
        p.description,
        p.heroType,
        p.heroMediaId ?? null,
        p.titleImageId ?? null,
        p.brochureId ?? null,
        p.isActive,
        p.displayOrder,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["mmksiProducts"] }),
  });
}

export function useDeleteMmksiProduct() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteMmksiProduct(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["mmksiProducts"] }),
  });
}

export function useReorderMmksiProducts() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (orderedIds: bigint[]) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.reorderMmksiProducts(orderedIds);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["mmksiProducts"] }),
  });
}

export function useAddMmksiVariant() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (p: {
      productId: bigint;
      name: string;
      isPremium: boolean;
      thumbnailId?: string | null;
      price: bigint;
      displayOrder: bigint;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addMmksiVariant(
        p.productId,
        p.name,
        p.isPremium,
        p.thumbnailId ?? null,
        p.price,
        p.displayOrder,
      );
    },
    onSuccess: (_, v) =>
      qc.invalidateQueries({
        queryKey: ["mmksiVariants", v.productId.toString()],
      }),
  });
}

export function useUpdateMmksiVariant() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (p: {
      id: bigint;
      name: string;
      isPremium: boolean;
      thumbnailId?: string | null;
      price: bigint;
      displayOrder: bigint;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateMmksiVariant(
        p.id,
        p.name,
        p.isPremium,
        p.thumbnailId ?? null,
        p.price,
        p.displayOrder,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["mmksiVariants"] }),
  });
}

export function useDeleteMmksiVariant() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteMmksiVariant(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["mmksiVariants"] }),
  });
}

export function useAddMmksiVariantColor() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (p: {
      variantId: bigint;
      colorName: string;
      price: bigint;
      swatchImageId?: string | null;
      carImageId?: string | null;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addMmksiVariantColor(
        p.variantId,
        p.colorName,
        p.price,
        p.swatchImageId ?? null,
        p.carImageId ?? null,
      );
    },
    onSuccess: (_, v) =>
      qc.invalidateQueries({
        queryKey: ["mmksiVariantColors", v.variantId.toString()],
      }),
  });
}

export function useUpdateMmksiVariantColor() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (p: {
      id: bigint;
      colorName: string;
      price: bigint;
      swatchImageId?: string | null;
      carImageId?: string | null;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateMmksiVariantColor(
        p.id,
        p.colorName,
        p.price,
        p.swatchImageId ?? null,
        p.carImageId ?? null,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["mmksiVariantColors"] }),
  });
}

export function useDeleteMmksiVariantColor() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteMmksiVariantColor(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["mmksiVariantColors"] }),
  });
}

export function useAddMmksiSpec() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (p: {
      productId: bigint;
      specKey: string;
      specValue: string;
      displayOrder: bigint;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addMmksiSpec(
        p.productId,
        p.specKey,
        p.specValue,
        p.displayOrder,
      );
    },
    onSuccess: (_, v) =>
      qc.invalidateQueries({
        queryKey: ["mmksiSpecs", v.productId.toString()],
      }),
  });
}

export function useDeleteMmksiSpec() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteMmksiSpec(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["mmksiSpecs"] }),
  });
}

export function useAddMmksiFootnote() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (p: {
      productId: bigint;
      note: string;
      displayOrder: bigint;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addMmksiFootnote(p.productId, p.note, p.displayOrder);
    },
    onSuccess: (_, v) =>
      qc.invalidateQueries({
        queryKey: ["mmksiFootnotes", v.productId.toString()],
      }),
  });
}

export function useDeleteMmksiFootnote() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteMmksiFootnote(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["mmksiFootnotes"] }),
  });
}

export function useAddMmksiFeatureImage() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (p: {
      productId: bigint;
      imageId?: string | null;
      title: string;
      description: string;
      displayOrder: bigint;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addMmksiFeatureImage(
        p.productId,
        p.imageId ?? null,
        p.title,
        p.description,
        p.displayOrder,
      );
    },
    onSuccess: (_, v) =>
      qc.invalidateQueries({
        queryKey: ["mmksiFeatureImages", v.productId.toString()],
      }),
  });
}

export function useDeleteMmksiFeatureImage() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteMmksiFeatureImage(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["mmksiFeatureImages"] }),
  });
}

export function useSetMmksiAfterSaleImage() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (p: {
      productId: bigint;
      imageId: string | null;
      slot: bigint;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.setMmksiAfterSaleImage(p.productId, p.imageId, p.slot);
    },
    onSuccess: (_, v) =>
      qc.invalidateQueries({
        queryKey: ["mmksiAfterSaleImages", v.productId.toString()],
      }),
  });
}

// ─── Fuso Products ────────────────────────────────────────────────────────────

export function useFusoProducts(category?: FusoCategory) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<FusoProduct[]>({
    queryKey: ["fusoProducts", category],
    queryFn: async () => {
      if (!actor) return [];
      if (category) return actor.listFusoProductsByCategory(category);
      return actor.listFusoProducts();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useFusoProduct(slug: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<FusoProduct | null>({
    queryKey: ["fusoProduct", slug],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getFusoProductBySlug(slug);
    },
    enabled: !!actor && !isFetching && !!slug,
  });
}

export function useFusoImages(
  productId: bigint | undefined,
  type?: FusoImageType,
) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<FusoImage[]>({
    queryKey: ["fusoImages", productId?.toString(), type],
    queryFn: async () => {
      if (!actor || productId === undefined) return [];
      const imgs = await actor.listFusoImagesByProduct(productId);
      return type ? imgs.filter((i) => i.imageType === type) : imgs;
    },
    enabled: !!actor && !isFetching && productId !== undefined,
  });
}

export function useFusoSpecs(productId: bigint | undefined) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<FusoSpec[]>({
    queryKey: ["fusoSpecs", productId?.toString()],
    queryFn: async () => {
      if (!actor || productId === undefined) return [];
      return actor.listFusoSpecsByProduct(productId);
    },
    enabled: !!actor && !isFetching && productId !== undefined,
  });
}

export function useAddFusoProduct() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (p: {
      name: string;
      slug: string;
      category: FusoCategory;
      subcategory: string;
      priceChassisMin?: bigint | null;
      description: string;
      heroImageId?: string | null;
      mainImageId?: string | null;
      brochureId?: string | null;
      isActive: boolean;
      displayOrder: bigint;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addFusoProduct(
        p.name,
        p.slug,
        p.category,
        p.subcategory,
        p.priceChassisMin ?? null,
        p.description,
        p.heroImageId ?? null,
        p.mainImageId ?? null,
        p.brochureId ?? null,
        p.isActive,
        p.displayOrder,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["fusoProducts"] }),
  });
}

export function useUpdateFusoProduct() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (p: {
      id: bigint;
      name: string;
      slug: string;
      category: FusoCategory;
      subcategory: string;
      priceChassisMin?: bigint | null;
      description: string;
      heroImageId?: string | null;
      mainImageId?: string | null;
      brochureId?: string | null;
      isActive: boolean;
      displayOrder: bigint;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateFusoProduct(
        p.id,
        p.name,
        p.slug,
        p.category,
        p.subcategory,
        p.priceChassisMin ?? null,
        p.description,
        p.heroImageId ?? null,
        p.mainImageId ?? null,
        p.brochureId ?? null,
        p.isActive,
        p.displayOrder,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["fusoProducts"] }),
  });
}

export function useDeleteFusoProduct() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteFusoProduct(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["fusoProducts"] }),
  });
}

export function useReorderFusoProducts() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (orderedIds: bigint[]) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.reorderFusoProducts(orderedIds);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["fusoProducts"] }),
  });
}

export function useAddFusoImage() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (p: {
      productId: bigint;
      imageType: FusoImageType;
      title: string;
      description: string;
      mediaId?: string | null;
      displayOrder: bigint;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addFusoImage(
        p.productId,
        p.imageType,
        p.title,
        p.description,
        p.mediaId ?? null,
        p.displayOrder,
      );
    },
    onSuccess: (_, v) =>
      qc.invalidateQueries({
        queryKey: ["fusoImages", v.productId.toString()],
      }),
  });
}

export function useUpdateFusoImage() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (p: {
      id: bigint;
      imageType: FusoImageType;
      title: string;
      description: string;
      mediaId?: string | null;
      displayOrder: bigint;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateFusoImage(
        p.id,
        p.imageType,
        p.title,
        p.description,
        p.mediaId ?? null,
        p.displayOrder,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["fusoImages"] }),
  });
}

export function useDeleteFusoImage() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteFusoImage(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["fusoImages"] }),
  });
}

export function useAddFusoSpec() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (p: {
      productId: bigint;
      specKey: string;
      specValue: string;
      displayOrder: bigint;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addFusoSpec(
        p.productId,
        p.specKey,
        p.specValue,
        p.displayOrder,
      );
    },
    onSuccess: (_, v) =>
      qc.invalidateQueries({ queryKey: ["fusoSpecs", v.productId.toString()] }),
  });
}

export function useDeleteFusoSpec() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteFusoSpec(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["fusoSpecs"] }),
  });
}

// ─── Promos ───────────────────────────────────────────────────────────────────

export function usePromos() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Promo[]>({
    queryKey: ["promos"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listPromos();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useActivePromos() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Promo[]>({
    queryKey: ["activePromos"],
    queryFn: async () => {
      if (!actor) return [];
      const now = BigInt(Date.now()) * BigInt(1_000_000);
      const all = await actor.listPromos();
      return all.filter(
        (p) => p.isActive && p.startDate <= now && p.endDate >= now,
      );
    },
    enabled: !!actor && !isFetching,
  });
}

export function usePromo(slug: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Promo | null>({
    queryKey: ["promo", slug],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getPromoBySlug(slug);
    },
    enabled: !!actor && !isFetching && !!slug,
  });
}

export function useAddPromo() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (p: {
      title: string;
      slug: string;
      bannerId?: string | null;
      description: string;
      startDate: bigint;
      endDate: bigint;
      isActive: boolean;
      displayOrder: bigint;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addPromo(
        p.title,
        p.slug,
        p.bannerId ?? null,
        p.description,
        p.startDate,
        p.endDate,
        p.isActive,
        p.displayOrder,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["promos"] }),
  });
}

export function useUpdatePromo() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (p: {
      id: bigint;
      title: string;
      slug: string;
      bannerId?: string | null;
      description: string;
      startDate: bigint;
      endDate: bigint;
      isActive: boolean;
      displayOrder: bigint;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updatePromo(
        p.id,
        p.title,
        p.slug,
        p.bannerId ?? null,
        p.description,
        p.startDate,
        p.endDate,
        p.isActive,
        p.displayOrder,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["promos"] }),
  });
}

export function useDeletePromo() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deletePromo(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["promos"] }),
  });
}

export function useReorderPromos() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (orderedIds: bigint[]) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.reorderPromos(orderedIds);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["promos"] }),
  });
}

// ─── Testimonials ─────────────────────────────────────────────────────────────

export function useTestimonials() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Testimonial[]>({
    queryKey: ["testimonials"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listTestimonials();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddTestimonial() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (p: {
      name: string;
      city: string;
      vehicle: string;
      purchaseDate: string;
      rating: bigint;
      content: string;
      photoId?: string | null;
      isActive: boolean;
      displayOrder: bigint;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addTestimonial(
        p.name,
        p.city,
        p.vehicle,
        p.purchaseDate,
        p.rating,
        p.content,
        p.photoId ?? null,
        p.isActive,
        p.displayOrder,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["testimonials"] }),
  });
}

export function useUpdateTestimonial() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (p: {
      id: bigint;
      name: string;
      city: string;
      vehicle: string;
      purchaseDate: string;
      rating: bigint;
      content: string;
      photoId?: string | null;
      isActive: boolean;
      displayOrder: bigint;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateTestimonial(
        p.id,
        p.name,
        p.city,
        p.vehicle,
        p.purchaseDate,
        p.rating,
        p.content,
        p.photoId ?? null,
        p.isActive,
        p.displayOrder,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["testimonials"] }),
  });
}

export function useDeleteTestimonial() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteTestimonial(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["testimonials"] }),
  });
}

export function useReorderTestimonials() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (orderedIds: bigint[]) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.reorderTestimonials(orderedIds);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["testimonials"] }),
  });
}

// ─── Blog ─────────────────────────────────────────────────────────────────────

export function useBlogCategories() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<BlogCategory[]>({
    queryKey: ["blogCategories"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listBlogCategories();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useBlogPosts(categoryId?: bigint) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<BlogPost[]>({
    queryKey: ["blogPosts", categoryId?.toString()],
    queryFn: async () => {
      if (!actor) return [];
      if (categoryId !== undefined)
        return actor.listBlogPostsByCategory(categoryId);
      return actor.listBlogPosts();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useBlogPost(slug: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<BlogPost | null>({
    queryKey: ["blogPost", slug],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getBlogPostBySlug(slug);
    },
    enabled: !!actor && !isFetching && !!slug,
  });
}

export function useBlogComments(postId: bigint | undefined) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<BlogComment[]>({
    queryKey: ["blogComments", postId?.toString()],
    queryFn: async () => {
      if (!actor || postId === undefined) return [];
      return actor.listCommentsByPost(postId);
    },
    enabled: !!actor && !isFetching && postId !== undefined,
  });
}

export function useCommentReplies(commentId: bigint | undefined) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<BlogComment[]>({
    queryKey: ["commentReplies", commentId?.toString()],
    queryFn: async () => {
      if (!actor || commentId === undefined) return [];
      return actor.listRepliesByComment(commentId);
    },
    enabled: !!actor && !isFetching && commentId !== undefined,
  });
}

export function useAllComments() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<BlogComment[]>({
    queryKey: ["allComments"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listAllComments();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCommentReports() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<CommentReport[]>({
    queryKey: ["commentReports"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listCommentReports();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddBlogPost() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (p: {
      title: string;
      slug: string;
      categoryId: bigint;
      author: string;
      summary: string;
      content: string;
      coverId?: string | null;
      isActive: boolean;
      displayOrder: bigint;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addBlogPost(
        p.title,
        p.slug,
        p.categoryId,
        p.author,
        p.summary,
        p.content,
        p.coverId ?? null,
        p.isActive,
        p.displayOrder,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["blogPosts"] }),
  });
}

export function useUpdateBlogPost() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (p: {
      id: bigint;
      title: string;
      slug: string;
      categoryId: bigint;
      author: string;
      summary: string;
      content: string;
      coverId?: string | null;
      isActive: boolean;
      displayOrder: bigint;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateBlogPost(
        p.id,
        p.title,
        p.slug,
        p.categoryId,
        p.author,
        p.summary,
        p.content,
        p.coverId ?? null,
        p.isActive,
        p.displayOrder,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["blogPosts"] }),
  });
}

export function useDeleteBlogPost() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteBlogPost(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["blogPosts"] }),
  });
}

export function useAddBlogCategory() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ name, slug }: { name: string; slug: string }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addBlogCategory(name, slug);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["blogCategories"] }),
  });
}

export function useDeleteBlogCategory() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteBlogCategory(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["blogCategories"] }),
  });
}

export function useAddBlogComment() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (p: {
      postId: bigint;
      parentId?: bigint | null;
      name: string;
      email: string;
      content: string;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addBlogComment(
        p.postId,
        p.parentId ?? null,
        p.name,
        p.email,
        p.content,
      );
    },
    onSuccess: (_, v) =>
      qc.invalidateQueries({ queryKey: ["blogComments", v.postId.toString()] }),
  });
}

export function useLikeComment() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      commentId,
      userIdentifier,
    }: { commentId: bigint; userIdentifier: string }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.likeComment(commentId, userIdentifier);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["blogComments"] }),
  });
}

export function useUnlikeComment() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      commentId,
      userIdentifier,
    }: { commentId: bigint; userIdentifier: string }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.unlikeComment(commentId, userIdentifier);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["blogComments"] }),
  });
}

export function useReportComment() {
  const { actor } = useActor(createActor);
  return useMutation({
    mutationFn: async ({
      commentId,
      reason,
    }: { commentId: bigint; reason: string }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.reportComment(commentId, reason);
    },
  });
}

export function useApproveComment() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.approveComment(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["allComments"] }),
  });
}

export function useDeleteComment() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteComment(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["allComments"] });
      qc.invalidateQueries({ queryKey: ["blogComments"] });
    },
  });
}

// ─── Leads ────────────────────────────────────────────────────────────────────

export function useLeads() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Lead[]>({
    queryKey: ["leads"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listLeads();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddLead() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (p: {
      name: string;
      address: string;
      phone: string;
      email: string;
      vehicle: string;
      otr?: bigint | null;
      dp?: bigint | null;
      tenor?: bigint | null;
      source: LeadSource;
      message?: string | null;
      vehicleContext?: string | null;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addLead(
        p.name,
        p.address,
        p.phone,
        p.email,
        p.vehicle,
        p.otr ?? null,
        p.dp ?? null,
        p.tenor ?? null,
        p.source,
        p.message ?? null,
        p.vehicleContext ?? null,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["leads"] }),
  });
}

export function useDeleteLead() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteLead(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["leads"] }),
  });
}

// ─── Credit ───────────────────────────────────────────────────────────────────

export function useCreditSettings() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<CreditSettings>({
    queryKey: ["creditSettings"],
    queryFn: async () => {
      if (!actor)
        return {
          adminFee: BigInt(0),
          interestRate: 0,
          insuranceRate: 0,
          provisionRate: 0,
          footnotes: [],
        };
      return actor.getCreditSettings();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUpdateCreditSettings() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (p: {
      adminFee: bigint;
      interestRate: number;
      insuranceRate: number;
      provisionRate: number;
      footnotes: string[];
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateCreditSettings(
        p.adminFee,
        p.interestRate,
        p.insuranceRate,
        p.provisionRate,
        p.footnotes,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["creditSettings"] }),
  });
}

export function useCreditRequirements() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<CreditRequirement[]>({
    queryKey: ["creditRequirements"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listCreditRequirements();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddCreditRequirement() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      title,
      items,
    }: { title: string; items: string[] }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addCreditRequirement(title, items);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["creditRequirements"] }),
  });
}

export function useUpdateCreditRequirement() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      title,
      items,
    }: { id: bigint; title: string; items: string[] }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateCreditRequirement(id, title, items);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["creditRequirements"] }),
  });
}

export function useDeleteCreditRequirement() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteCreditRequirement(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["creditRequirements"] }),
  });
}

// ─── Media Assets ─────────────────────────────────────────────────────────────

export function useMediaAssets(type?: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<MediaAsset[]>({
    queryKey: ["mediaAssets", type],
    queryFn: async () => {
      if (!actor) return [];
      const all = await actor.listMediaAssets();
      return type ? all.filter((a) => a.fileType === type) : all;
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddMediaAsset() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (p: {
      fileName: string;
      fileUrl: string;
      fileType: FileType;
      fileSize: bigint;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addMediaAsset(p.fileName, p.fileUrl, p.fileType, p.fileSize);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["mediaAssets"] }),
  });
}

export function useDeleteMediaAsset() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteMediaAsset(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["mediaAssets"] }),
  });
}

// ─── SEO Meta ─────────────────────────────────────────────────────────────────

export function useSeoMeta(entityType: string, entityId: bigint | undefined) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<SeoMeta | null>({
    queryKey: ["seoMeta", entityType, entityId?.toString()],
    queryFn: async () => {
      if (!actor || entityId === undefined) return null;
      return actor.getSeoMeta(entityType, entityId);
    },
    enabled: !!actor && !isFetching && entityId !== undefined,
  });
}

export function useSetSeoMeta() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (p: {
      entityType: string;
      entityId: bigint;
      metaTitle: string;
      metaDescription: string;
      metaKeywords: string;
      ogImageId?: string | null;
      canonicalUrl: string;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.setSeoMeta(
        p.entityType,
        p.entityId,
        p.metaTitle,
        p.metaDescription,
        p.metaKeywords,
        p.ogImageId ?? null,
        p.canonicalUrl,
      );
    },
    onSuccess: (_, v) =>
      qc.invalidateQueries({
        queryKey: ["seoMeta", v.entityType, v.entityId.toString()],
      }),
  });
}

// ─── Analytics ────────────────────────────────────────────────────────────────

export function useVisitorStats() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<VisitorStats | null>({
    queryKey: ["visitorStats"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getVisitorStats();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useTrendData(days: number) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<TrendEntry[]>({
    queryKey: ["trendData", days],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getTrendData(BigInt(days));
    },
    enabled: !!actor && !isFetching,
  });
}

export function useTopPages(limit = 10) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<PageViewEntry[]>({
    queryKey: ["topPages", limit],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getTopPages(BigInt(limit));
    },
    enabled: !!actor && !isFetching,
  });
}

export function useTrackEvent() {
  const { actor } = useActor(createActor);
  return useMutation({
    mutationFn: async ({
      eventType,
      value,
    }: { eventType: AnalyticsEventType; value: string }) => {
      if (!actor) return;
      return actor.trackEvent(eventType, value);
    },
  });
}

export function useTrackPageView() {
  const { actor } = useActor(createActor);
  return useMutation({
    mutationFn: async (page: string) => {
      if (!actor) return;
      return actor.trackVisitor(page);
    },
  });
}

// ─── Auth / Users ─────────────────────────────────────────────────────────────

export function useWhoAmI() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<string>({
    queryKey: ["whoAmI"],
    queryFn: async () => {
      if (!actor) return "";
      return actor.getCallerPrincipal();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useIsCallerAdmin() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<boolean>({
    queryKey: ["isCallerAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useListUsers() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<User[]>({
    queryKey: ["users"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listUsers();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddUser() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      principalId,
      role,
    }: { principalId: string; role: UserRole }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addUser(principalId, role);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["users"] }),
  });
}

export function useDeleteUser() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteUser(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["users"] }),
  });
}

export function useUpdateUser() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, role }: { id: bigint; role: UserRole }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateUser(id, role);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["users"] }),
  });
}
