import { u as useActor, a as useQuery, d as useMutation, c as createActor } from "./backend-CjLMck42.js";
import { e as useQueryClient } from "./index-CCHKn2xg.js";
function useMediaUrl(assetId) {
  const { actor, isFetching } = useActor(createActor);
  const { data } = useQuery({
    queryKey: ["mediaAsset", assetId],
    queryFn: async () => {
      if (!actor || !assetId) return null;
      return actor.getMediaAsset(BigInt(assetId));
    },
    enabled: !!actor && !isFetching && !!assetId,
    staleTime: 5 * 60 * 1e3
  });
  return data == null ? void 0 : data.fileUrl;
}
function useSiteSettings() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["siteSettings"],
    queryFn: async () => {
      if (!actor) return {};
      return actor.getSiteSettings();
    },
    enabled: !!actor && !isFetching,
    staleTime: 5 * 60 * 1e3
  });
}
function useSalesProfile() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["salesProfile"],
    queryFn: async () => {
      if (!actor) return { name: "Fuad" };
      return actor.getSalesProfile();
    },
    enabled: !!actor && !isFetching,
    staleTime: 5 * 60 * 1e3
  });
}
function useSocialLinks() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["socialLinks"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listSocialLinks();
    },
    enabled: !!actor && !isFetching
  });
}
function useHeroSettings() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["heroSettings"],
    queryFn: async () => {
      if (!actor) return {};
      return actor.getHeroSettings();
    },
    enabled: !!actor && !isFetching
  });
}
function useUpdateHeroSettings() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (updated) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateHeroSettings(updated);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["heroSettings"] })
  });
}
function useHomepageSliders() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["homepageSliders"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listHomepageSliders();
    },
    enabled: !!actor && !isFetching
  });
}
function useMmksiProducts(category) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["mmksiProducts", category],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listMmksiProducts();
    },
    enabled: !!actor && !isFetching
  });
}
function useMmksiProduct(slug) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["mmksiProduct", slug],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getMmksiProductBySlug(slug);
    },
    enabled: !!actor && !isFetching && !!slug
  });
}
function useMmksiVariants(productId) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["mmksiVariants", productId == null ? void 0 : productId.toString()],
    queryFn: async () => {
      if (!actor || productId === void 0) return [];
      return actor.listMmksiVariantsByProduct(productId);
    },
    enabled: !!actor && !isFetching && productId !== void 0
  });
}
function useMmksiVariantColors(variantId) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["mmksiVariantColors", variantId == null ? void 0 : variantId.toString()],
    queryFn: async () => {
      if (!actor || variantId === void 0) return [];
      return actor.listMmksiColorsByVariant(variantId);
    },
    enabled: !!actor && !isFetching && variantId !== void 0
  });
}
function useMmksiSpecs(productId) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["mmksiSpecs", productId == null ? void 0 : productId.toString()],
    queryFn: async () => {
      if (!actor || productId === void 0) return [];
      return actor.listMmksiSpecsByProduct(productId);
    },
    enabled: !!actor && !isFetching && productId !== void 0
  });
}
function useMmksiFootnotes(productId) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["mmksiFootnotes", productId == null ? void 0 : productId.toString()],
    queryFn: async () => {
      if (!actor || productId === void 0) return [];
      return actor.listMmksiFootnotesByProduct(productId);
    },
    enabled: !!actor && !isFetching && productId !== void 0
  });
}
function useMmksiFeatureImages(productId) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["mmksiFeatureImages", productId == null ? void 0 : productId.toString()],
    queryFn: async () => {
      if (!actor || productId === void 0) return [];
      return actor.listMmksiFeatureImagesByProduct(productId);
    },
    enabled: !!actor && !isFetching && productId !== void 0
  });
}
function useMmksiAfterSaleImages(productId) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["mmksiAfterSaleImages", productId == null ? void 0 : productId.toString()],
    queryFn: async () => {
      if (!actor || productId === void 0) return [];
      return actor.listMmksiAfterSaleImagesByProduct(productId);
    },
    enabled: !!actor && !isFetching && productId !== void 0
  });
}
function useAddMmksiProduct() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (p) => {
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
        p.displayOrder
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["mmksiProducts"] })
  });
}
function useUpdateMmksiProduct() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (p) => {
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
        p.displayOrder
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["mmksiProducts"] })
  });
}
function useDeleteMmksiProduct() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteMmksiProduct(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["mmksiProducts"] })
  });
}
function useReorderMmksiProducts() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (orderedIds) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.reorderMmksiProducts(orderedIds);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["mmksiProducts"] })
  });
}
function useAddMmksiVariant() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (p) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addMmksiVariant(
        p.productId,
        p.name,
        p.isPremium,
        p.thumbnailId ?? null,
        p.price,
        p.displayOrder
      );
    },
    onSuccess: (_, v) => qc.invalidateQueries({
      queryKey: ["mmksiVariants", v.productId.toString()]
    })
  });
}
function useAddMmksiVariantColor() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (p) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addMmksiVariantColor(
        p.variantId,
        p.colorName,
        p.price,
        p.swatchImageId ?? null,
        p.carImageId ?? null
      );
    },
    onSuccess: (_, v) => qc.invalidateQueries({
      queryKey: ["mmksiVariantColors", v.variantId.toString()]
    })
  });
}
function useAddMmksiSpec() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (p) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addMmksiSpec(
        p.productId,
        p.specKey,
        p.specValue,
        p.displayOrder
      );
    },
    onSuccess: (_, v) => qc.invalidateQueries({
      queryKey: ["mmksiSpecs", v.productId.toString()]
    })
  });
}
function useAddMmksiFootnote() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (p) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addMmksiFootnote(p.productId, p.note, p.displayOrder);
    },
    onSuccess: (_, v) => qc.invalidateQueries({
      queryKey: ["mmksiFootnotes", v.productId.toString()]
    })
  });
}
function useAddMmksiFeatureImage() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (p) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addMmksiFeatureImage(
        p.productId,
        p.imageId ?? null,
        p.title,
        p.description,
        p.displayOrder
      );
    },
    onSuccess: (_, v) => qc.invalidateQueries({
      queryKey: ["mmksiFeatureImages", v.productId.toString()]
    })
  });
}
function useSetMmksiAfterSaleImage() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (p) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.setMmksiAfterSaleImage(p.productId, p.imageId, p.slot);
    },
    onSuccess: (_, v) => qc.invalidateQueries({
      queryKey: ["mmksiAfterSaleImages", v.productId.toString()]
    })
  });
}
function useFusoProducts(category) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["fusoProducts", category],
    queryFn: async () => {
      if (!actor) return [];
      if (category) return actor.listFusoProductsByCategory(category);
      return actor.listFusoProducts();
    },
    enabled: !!actor && !isFetching
  });
}
function useFusoProduct(slug) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["fusoProduct", slug],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getFusoProductBySlug(slug);
    },
    enabled: !!actor && !isFetching && !!slug
  });
}
function useFusoImages(productId, type) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["fusoImages", productId == null ? void 0 : productId.toString(), type],
    queryFn: async () => {
      if (!actor || productId === void 0) return [];
      const imgs = await actor.listFusoImagesByProduct(productId);
      return imgs;
    },
    enabled: !!actor && !isFetching && productId !== void 0
  });
}
function useFusoSpecs(productId) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["fusoSpecs", productId == null ? void 0 : productId.toString()],
    queryFn: async () => {
      if (!actor || productId === void 0) return [];
      return actor.listFusoSpecsByProduct(productId);
    },
    enabled: !!actor && !isFetching && productId !== void 0
  });
}
function useAddFusoProduct() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (p) => {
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
        p.displayOrder
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["fusoProducts"] })
  });
}
function useUpdateFusoProduct() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (p) => {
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
        p.displayOrder
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["fusoProducts"] })
  });
}
function useDeleteFusoProduct() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteFusoProduct(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["fusoProducts"] })
  });
}
function useReorderFusoProducts() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (orderedIds) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.reorderFusoProducts(orderedIds);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["fusoProducts"] })
  });
}
function useAddFusoImage() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (p) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addFusoImage(
        p.productId,
        p.imageType,
        p.title,
        p.description,
        p.mediaId ?? null,
        p.displayOrder
      );
    },
    onSuccess: (_, v) => qc.invalidateQueries({
      queryKey: ["fusoImages", v.productId.toString()]
    })
  });
}
function useAddFusoSpec() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (p) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addFusoSpec(
        p.productId,
        p.specKey,
        p.specValue,
        p.displayOrder
      );
    },
    onSuccess: (_, v) => qc.invalidateQueries({ queryKey: ["fusoSpecs", v.productId.toString()] })
  });
}
function useActivePromos() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["activePromos"],
    queryFn: async () => {
      if (!actor) return [];
      const now = BigInt(Date.now()) * BigInt(1e6);
      const all = await actor.listPromos();
      return all.filter(
        (p) => p.isActive && p.startDate <= now && p.endDate >= now
      );
    },
    enabled: !!actor && !isFetching
  });
}
function usePromo(slug) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["promo", slug],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getPromoBySlug(slug);
    },
    enabled: !!actor && !isFetching && !!slug
  });
}
function useTestimonials() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["testimonials"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listTestimonials();
    },
    enabled: !!actor && !isFetching
  });
}
function useAddTestimonial() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (p) => {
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
        p.displayOrder
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["testimonials"] })
  });
}
function useUpdateTestimonial() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (p) => {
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
        p.displayOrder
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["testimonials"] })
  });
}
function useDeleteTestimonial() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteTestimonial(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["testimonials"] })
  });
}
function useReorderTestimonials() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (orderedIds) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.reorderTestimonials(orderedIds);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["testimonials"] })
  });
}
function useBlogCategories() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["blogCategories"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listBlogCategories();
    },
    enabled: !!actor && !isFetching
  });
}
function useBlogPosts(categoryId) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["blogPosts", categoryId == null ? void 0 : categoryId.toString()],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listBlogPosts();
    },
    enabled: !!actor && !isFetching
  });
}
function useBlogPost(slug) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["blogPost", slug],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getBlogPostBySlug(slug);
    },
    enabled: !!actor && !isFetching && !!slug
  });
}
function useBlogComments(postId) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["blogComments", postId == null ? void 0 : postId.toString()],
    queryFn: async () => {
      if (!actor || postId === void 0) return [];
      return actor.listCommentsByPost(postId);
    },
    enabled: !!actor && !isFetching && postId !== void 0
  });
}
function useAddBlogComment() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (p) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addBlogComment(
        p.postId,
        p.parentId ?? null,
        p.name,
        p.email,
        p.content
      );
    },
    onSuccess: (_, v) => qc.invalidateQueries({ queryKey: ["blogComments", v.postId.toString()] })
  });
}
function useLikeComment() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      commentId,
      userIdentifier
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.likeComment(commentId, userIdentifier);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["blogComments"] })
  });
}
function useReportComment() {
  const { actor } = useActor(createActor);
  return useMutation({
    mutationFn: async ({
      commentId,
      reason
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.reportComment(commentId, reason);
    }
  });
}
function useLeads() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["leads"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listLeads();
    },
    enabled: !!actor && !isFetching
  });
}
function useAddLead() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (p) => {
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
        p.vehicleContext ?? null
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["leads"] })
  });
}
function useDeleteLead() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteLead(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["leads"] })
  });
}
function useCreditSettings() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["creditSettings"],
    queryFn: async () => {
      if (!actor)
        return {
          adminFee: BigInt(0),
          interestRate: 0,
          insuranceRate: 0,
          provisionRate: 0,
          footnotes: []
        };
      return actor.getCreditSettings();
    },
    enabled: !!actor && !isFetching
  });
}
function useUpdateCreditSettings() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (p) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateCreditSettings(
        p.adminFee,
        p.interestRate,
        p.insuranceRate,
        p.provisionRate,
        p.footnotes
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["creditSettings"] })
  });
}
function useCreditRequirements() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["creditRequirements"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listCreditRequirements();
    },
    enabled: !!actor && !isFetching
  });
}
function useAddCreditRequirement() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      title,
      items
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addCreditRequirement(title, items);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["creditRequirements"] })
  });
}
function useUpdateCreditRequirement() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      title,
      items
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateCreditRequirement(id, title, items);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["creditRequirements"] })
  });
}
function useDeleteCreditRequirement() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteCreditRequirement(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["creditRequirements"] })
  });
}
function useMediaAssets(type) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["mediaAssets", type],
    queryFn: async () => {
      if (!actor) return [];
      const all = await actor.listMediaAssets();
      return all;
    },
    enabled: !!actor && !isFetching
  });
}
function useAddMediaAsset() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (p) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addMediaAsset(p.fileName, p.fileUrl, p.fileType, p.fileSize);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["mediaAssets"] })
  });
}
function useDeleteMediaAsset() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteMediaAsset(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["mediaAssets"] })
  });
}
function useSetSeoMeta() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (p) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.setSeoMeta(
        p.entityType,
        p.entityId,
        p.metaTitle,
        p.metaDescription,
        p.metaKeywords,
        p.ogImageId ?? null,
        p.canonicalUrl
      );
    },
    onSuccess: (_, v) => qc.invalidateQueries({
      queryKey: ["seoMeta", v.entityType, v.entityId.toString()]
    })
  });
}
function useVisitorStats() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["visitorStats"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getVisitorStats();
    },
    enabled: !!actor && !isFetching
  });
}
function useTrendData(days) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["trendData", days],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getTrendData(BigInt(days));
    },
    enabled: !!actor && !isFetching
  });
}
function useTopPages(limit = 10) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["topPages", limit],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getTopPages(BigInt(limit));
    },
    enabled: !!actor && !isFetching
  });
}
function useTrackPageView() {
  const { actor } = useActor(createActor);
  return useMutation({
    mutationFn: async (page) => {
      if (!actor) return;
      return actor.trackVisitor(page);
    }
  });
}
export {
  useUpdateTestimonial as $,
  useBlogCategories as A,
  useBlogPost as B,
  useBlogComments as C,
  useAddBlogComment as D,
  useLikeComment as E,
  useReportComment as F,
  useSalesProfile as G,
  useAddMmksiProduct as H,
  useUpdateMmksiProduct as I,
  useDeleteMmksiProduct as J,
  useReorderMmksiProducts as K,
  useAddMmksiVariant as L,
  useAddMmksiVariantColor as M,
  useAddMmksiFeatureImage as N,
  useAddMmksiFootnote as O,
  useAddMmksiSpec as P,
  useSetMmksiAfterSaleImage as Q,
  useSetSeoMeta as R,
  useUpdateHeroSettings as S,
  useAddFusoProduct as T,
  useUpdateFusoProduct as U,
  useDeleteFusoProduct as V,
  useReorderFusoProducts as W,
  useAddFusoImage as X,
  useAddFusoSpec as Y,
  useMediaAssets as Z,
  useAddTestimonial as _,
  useSocialLinks as a,
  useDeleteTestimonial as a0,
  useReorderTestimonials as a1,
  useAddMediaAsset as a2,
  useDeleteMediaAsset as a3,
  useLeads as a4,
  useDeleteLead as a5,
  useUpdateCreditSettings as a6,
  useAddCreditRequirement as a7,
  useUpdateCreditRequirement as a8,
  useDeleteCreditRequirement as a9,
  useTrendData as aa,
  useTopPages as ab,
  useVisitorStats as b,
  useTrackPageView as c,
  useHomepageSliders as d,
  useMmksiProducts as e,
  useFusoProducts as f,
  useBlogPosts as g,
  useMediaUrl as h,
  useHeroSettings as i,
  useMmksiProduct as j,
  useMmksiVariants as k,
  useMmksiVariantColors as l,
  useMmksiSpecs as m,
  useMmksiFootnotes as n,
  useMmksiFeatureImages as o,
  useMmksiAfterSaleImages as p,
  useAddLead as q,
  useFusoProduct as r,
  useFusoImages as s,
  useFusoSpecs as t,
  useSiteSettings as u,
  useActivePromos as v,
  usePromo as w,
  useTestimonials as x,
  useCreditSettings as y,
  useCreditRequirements as z
};
