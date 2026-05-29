import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface FusoSpecRow {
    id: bigint;
    sortOrder: bigint;
    groupId: bigint;
    rowType: string;
}
export interface VehicleSpecRowData {
    row: VehicleSpecRow;
    cells: Array<VehicleSpecCell>;
}
export interface VehicleSpecColumn {
    id: string;
    sortOrder: bigint;
    headerId: string;
    name: string;
    createdAt: bigint;
}
export interface MediaAsset {
    id: bigint;
    createdAt: bigint;
    fileName: string;
    fileSize: bigint;
    fileType: FileType;
    fileUrl: string;
}
export interface CommentReport {
    id: bigint;
    commentId: bigint;
    createdAt: bigint;
    reason: string;
}
export interface HeroSettings {
    fusoLightDutyHeroId?: string;
    fusoTractorHeadHeroId?: string;
    promoHeroImageUrl?: string;
    fusoMediumDutyHeroId?: string;
    heroVideoId?: string;
    mmksiCatalogHeroId?: string;
    fusoHeroId?: string;
}
export interface Lead {
    dp?: bigint;
    id: bigint;
    otr?: bigint;
    tenor?: bigint;
    source: LeadSource;
    name: string;
    createdAt: bigint;
    email: string;
    message?: string;
    address: string;
    vehicleContext?: string;
    vehicle: string;
    phone: string;
}
export interface FusoSpecCell {
    id: bigint;
    cellType: string;
    sortOrder: bigint;
    isPrice: boolean;
    cellContent: string;
    priceNote: string;
    rowId: bigint;
}
export interface CreditRequirement {
    id: bigint;
    title: string;
    items: Array<string>;
}
export interface FusoSpecData {
    tabs: Array<FusoSpecTabData>;
    vehicleId: bigint;
}
export interface FusoSpec {
    id: bigint;
    displayOrder: bigint;
    productId: bigint;
    specValue: string;
    specKey: string;
}
export interface CreditSettings {
    insuranceRate: number;
    adminFee: bigint;
    provisionRate: number;
    interestRate: number;
    footnotes: Array<string>;
}
export interface VehicleSpecTab {
    id: string;
    isDefaultOpen: boolean;
    sortOrder: bigint;
    headerId: string;
    name: string;
    createdAt: bigint;
}
export interface BlogComment {
    id: bigint;
    isApproved: boolean;
    likeCount: bigint;
    isDeleted: boolean;
    content: string;
    name: string;
    createdAt: bigint;
    email: string;
    level: bigint;
    parentId?: bigint;
    postId: bigint;
}
export interface FusoSpecGroup {
    id: bigint;
    tabId: bigint;
    isDefaultOpen: boolean;
    sortOrder: bigint;
    createdAt: bigint;
    updatedAt: bigint;
    groupIcon: string;
    groupLabel: string;
}
export interface MmksiFeatureImage {
    id: bigint;
    title: string;
    displayOrder: bigint;
    description: string;
    productId: bigint;
    imageId?: string;
}
export interface TrendEntry {
    date: string;
    count: bigint;
}
export interface MmksiProduct {
    id: bigint;
    displayOrder: bigint;
    name: string;
    createdAt: bigint;
    slug: string;
    heroType: HeroType;
    description: string;
    isActive: boolean;
    updatedAt: bigint;
    brochureId?: string;
    category: MmksiCategory;
    heroMediaId?: string;
    titleImageId?: string;
}
export interface PageViewEntry {
    views: bigint;
    page: string;
}
export interface VehicleSpecCell {
    id: string;
    value: string;
    createdAt: bigint;
    rowId: string;
    colspan: bigint;
    columnId: string;
}
export interface SiteSettings {
    runningText: string;
    whatsapp: string;
    aboutTitle: string;
    email: string;
    siteName: string;
    workingHours: string;
    address: string;
    phone: string;
    footerAbout: string;
    aboutDescription: string;
}
export interface FusoSpecCellData {
    id: bigint;
    cellType: string;
    sortOrder: bigint;
    isPrice: boolean;
    cellContent: string;
    priceNote: string;
}
export interface VehicleSpecData {
    tabs: Array<VehicleSpecTabData>;
    columns: Array<VehicleSpecColumn>;
    header: VehicleSpecHeader;
}
export interface MmksiFootnote {
    id: bigint;
    displayOrder: bigint;
    note: string;
    productId: bigint;
}
export interface FusoSpecTab {
    id: bigint;
    sortOrder: bigint;
    tabIcon: string;
    createdAt: bigint;
    updatedAt: bigint;
    tabLabel: string;
    vehicleId: bigint;
}
export interface MmksiVariantColor {
    id: bigint;
    colorName: string;
    swatchImageId?: string;
    carImageId?: string;
    variantId: bigint;
    price: bigint;
}
export interface FusoProduct {
    id: bigint;
    subcategory: string;
    displayOrder: bigint;
    name: string;
    createdAt: bigint;
    slug: string;
    description: string;
    mainImageId?: string;
    isActive: boolean;
    heroImageId?: string;
    updatedAt: bigint;
    brochureId?: string;
    category: FusoCategory;
    priceChassisMin?: bigint;
}
export interface VehicleSpecTabData {
    tab: VehicleSpecTab;
    rows: Array<VehicleSpecRowData>;
}
export interface SocialLink {
    id: bigint;
    url: string;
    platform: SocialPlatform;
}
export interface VisitorStats {
    today: bigint;
    total: bigint;
    thisWeek: bigint;
    thisYear: bigint;
    thisMonth: bigint;
    yesterday: bigint;
    online: bigint;
}
export interface FusoSpecTabData {
    id: bigint;
    groups: Array<FusoSpecGroupData>;
    sortOrder: bigint;
    tabIcon: string;
    tabLabel: string;
}
export interface SiteLogo {
    id: bigint;
    logoType: LogoType;
    mediaId?: string;
}
export interface Promo {
    id: bigint;
    title: string;
    endDate: bigint;
    bannerId?: string;
    displayOrder: bigint;
    createdAt: bigint;
    slug: string;
    description: string;
    isActive: boolean;
    updatedAt: bigint;
    startDate: bigint;
}
export interface MmksiSpec {
    id: bigint;
    displayOrder: bigint;
    productId: bigint;
    specValue: string;
    specKey: string;
}
export interface SalesProfile {
    name: string;
    photoId?: string;
}
export interface BlogPost {
    id: bigint;
    categoryId: bigint;
    title: string;
    content: string;
    displayOrder: bigint;
    createdAt: bigint;
    slug: string;
    isActive: boolean;
    author: string;
    summary: string;
    updatedAt: bigint;
    coverId?: string;
}
export interface User {
    id: bigint;
    createdAt: bigint;
    role: UserRole;
    principalId: string;
}
export interface FusoImage {
    id: bigint;
    title: string;
    imageType: FusoImageType;
    displayOrder: bigint;
    description: string;
    productId: bigint;
    mediaId?: string;
}
export interface FusoSpecRowData {
    id: bigint;
    sortOrder: bigint;
    cells: Array<FusoSpecCellData>;
    rowType: string;
}
export interface FusoSpecGroupData {
    id: bigint;
    isDefaultOpen: boolean;
    sortOrder: bigint;
    rows: Array<FusoSpecRowData>;
    groupIcon: string;
    groupLabel: string;
}
export interface VehicleSpecRow {
    id: string;
    tabId: string;
    rowLabel: string;
    sortOrder: bigint;
    createdAt: bigint;
}
export interface SeoMeta {
    id: bigint;
    metaDescription: string;
    ogImageId?: string;
    metaKeywords: string;
    entityId: bigint;
    metaTitle: string;
    canonicalUrl: string;
    entityType: string;
}
export interface MmksiVariant {
    id: bigint;
    isPremium: boolean;
    displayOrder: bigint;
    name: string;
    thumbnailId?: string;
    productId: bigint;
    price: bigint;
}
export interface VehicleSpecHeader {
    id: string;
    title: string;
    createdAt: bigint;
    updatedAt: bigint;
    vehicleId: string;
}
export interface HomepageSlider {
    id: bigint;
    title: string;
    displayOrder: bigint;
    mediaId?: string;
    subtitle: string;
}
export interface MmksiAfterSaleImage {
    id: bigint;
    slot: bigint;
    productId: bigint;
    imageId?: string;
}
export interface BlogCategory {
    id: bigint;
    name: string;
    slug: string;
}
export interface Testimonial {
    id: bigint;
    content: string;
    purchaseDate: string;
    displayOrder: bigint;
    city: string;
    name: string;
    createdAt: bigint;
    isActive: boolean;
    vehicle: string;
    rating: bigint;
    photoId?: string;
}
export enum AnalyticsEventType {
    form_submit = "form_submit",
    whatsapp_click = "whatsapp_click"
}
export enum FileType {
    pdf = "pdf",
    video = "video",
    image = "image"
}
export enum FusoCategory {
    tractor_head = "tractor_head",
    medium_duty = "medium_duty",
    light_duty = "light_duty"
}
export enum FusoImageType {
    cabin = "cabin",
    karoseri = "karoseri",
    chassis = "chassis"
}
export enum HeroType {
    video = "video",
    image = "image"
}
export enum LeadSource {
    cta = "cta",
    simulasi = "simulasi",
    kontak = "kontak"
}
export enum LogoType {
    main = "main",
    navbarMmksi = "navbarMmksi",
    navbarFuso = "navbarFuso",
    favicon = "favicon",
    adminLogin = "adminLogin",
    footer = "footer"
}
export enum MmksiCategory {
    passenger = "passenger",
    commercial = "commercial"
}
export enum SocialPlatform {
    tiktok = "tiktok",
    twitter = "twitter",
    instagram = "instagram",
    facebook = "facebook",
    youtube = "youtube"
}
export enum UserRole {
    admin = "admin",
    super_admin = "super_admin"
}
export enum UserRole__1 {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addBlogCategory(name: string, slug: string): Promise<BlogCategory>;
    addBlogComment(postId: bigint, parentId: bigint | null, name: string, email: string, content: string): Promise<BlogComment>;
    addBlogPost(title: string, slug: string, categoryId: bigint, author: string, summary: string, content: string, coverId: string | null, isActive: boolean, displayOrder: bigint): Promise<BlogPost>;
    addCreditRequirement(title: string, items: Array<string>): Promise<CreditRequirement>;
    addFusoImage(productId: bigint, imageType: FusoImageType, title: string, description: string, mediaId: string | null, displayOrder: bigint): Promise<FusoImage>;
    addFusoProduct(name: string, slug: string, category: FusoCategory, subcategory: string, priceChassisMin: bigint | null, description: string, heroImageId: string | null, mainImageId: string | null, brochureId: string | null, isActive: boolean, displayOrder: bigint): Promise<FusoProduct>;
    addFusoSpec(productId: bigint, specKey: string, specValue: string, displayOrder: bigint): Promise<FusoSpec>;
    addFusoSpecCell(rowId: bigint, cellType: string, cellContent: string, isPrice: boolean, priceNote: string, sortOrder: bigint): Promise<FusoSpecCell>;
    addFusoSpecRow(groupId: bigint, rowType: string, sortOrder: bigint): Promise<FusoSpecRow>;
    addHomepageSlider(title: string, subtitle: string, mediaId: string | null, displayOrder: bigint): Promise<HomepageSlider>;
    addLead(name: string, address: string, phone: string, email: string, vehicle: string, otr: bigint | null, dp: bigint | null, tenor: bigint | null, source: LeadSource, message: string | null, vehicleContext: string | null): Promise<Lead>;
    addMediaAsset(fileName: string, fileUrl: string, fileType: FileType, fileSize: bigint): Promise<MediaAsset>;
    addMmksiFeatureImage(productId: bigint, imageId: string | null, title: string, description: string, displayOrder: bigint): Promise<MmksiFeatureImage>;
    addMmksiFootnote(productId: bigint, note: string, displayOrder: bigint): Promise<MmksiFootnote>;
    addMmksiProduct(name: string, slug: string, category: MmksiCategory, description: string, heroType: HeroType, heroMediaId: string | null, titleImageId: string | null, brochureId: string | null, isActive: boolean, displayOrder: bigint): Promise<MmksiProduct>;
    addMmksiSpec(productId: bigint, specKey: string, specValue: string, displayOrder: bigint): Promise<MmksiSpec>;
    addMmksiVariant(productId: bigint, name: string, isPremium: boolean, thumbnailId: string | null, price: bigint, displayOrder: bigint): Promise<MmksiVariant>;
    addMmksiVariantColor(variantId: bigint, colorName: string, price: bigint, swatchImageId: string | null, carImageId: string | null): Promise<MmksiVariantColor>;
    addPromo(title: string, slug: string, bannerId: string | null, description: string, startDate: bigint, endDate: bigint, isActive: boolean, displayOrder: bigint): Promise<Promo>;
    addSpecCell(rowId: string, columnId: string, value: string, colspan: bigint): Promise<{
        __kind__: "ok";
        ok: VehicleSpecCell;
    } | {
        __kind__: "err";
        err: string;
    }>;
    addSpecColumn(headerId: string, name: string): Promise<{
        __kind__: "ok";
        ok: VehicleSpecColumn;
    } | {
        __kind__: "err";
        err: string;
    }>;
    addSpecRow(tabId: string, rowLabel: string): Promise<{
        __kind__: "ok";
        ok: VehicleSpecRow;
    } | {
        __kind__: "err";
        err: string;
    }>;
    addSpecTab(headerId: string, name: string, isDefaultOpen: boolean): Promise<{
        __kind__: "ok";
        ok: VehicleSpecTab;
    } | {
        __kind__: "err";
        err: string;
    }>;
    addTestimonial(name: string, city: string, vehicle: string, purchaseDate: string, rating: bigint, content: string, photoId: string | null, isActive: boolean, displayOrder: bigint): Promise<Testimonial>;
    addUser(principalId: string, role: UserRole): Promise<User>;
    approveComment(id: bigint): Promise<boolean>;
    assignCallerUserRole(user: Principal, role: UserRole__1): Promise<void>;
    createFusoSpecGroup(tabId: bigint, groupLabel: string, groupIcon: string, isDefaultOpen: boolean, sortOrder: bigint): Promise<FusoSpecGroup>;
    createFusoSpecTab(vehicleId: bigint, tabLabel: string, tabIcon: string, sortOrder: bigint): Promise<FusoSpecTab>;
    createSpecHeader(vehicleId: string, title: string): Promise<{
        __kind__: "ok";
        ok: VehicleSpecHeader;
    } | {
        __kind__: "err";
        err: string;
    }>;
    deleteBlogCategory(id: bigint): Promise<boolean>;
    deleteBlogPost(id: bigint): Promise<boolean>;
    deleteComment(id: bigint): Promise<boolean>;
    deleteCommentReport(id: bigint): Promise<boolean>;
    deleteCreditRequirement(id: bigint): Promise<boolean>;
    deleteFusoImage(id: bigint): Promise<boolean>;
    deleteFusoProduct(id: bigint): Promise<boolean>;
    deleteFusoSpec(id: bigint): Promise<boolean>;
    deleteFusoSpecCell(cellId: bigint): Promise<boolean>;
    deleteFusoSpecGroup(groupId: bigint): Promise<boolean>;
    deleteFusoSpecRow(rowId: bigint): Promise<boolean>;
    deleteFusoSpecTab(tabId: bigint): Promise<boolean>;
    deleteHomepageSlider(id: bigint): Promise<boolean>;
    deleteLead(id: bigint): Promise<boolean>;
    deleteMediaAsset(id: bigint): Promise<boolean>;
    deleteMmksiFeatureImage(id: bigint): Promise<boolean>;
    deleteMmksiFootnote(id: bigint): Promise<boolean>;
    deleteMmksiProduct(id: bigint): Promise<boolean>;
    deleteMmksiSpec(id: bigint): Promise<boolean>;
    deleteMmksiVariant(id: bigint): Promise<boolean>;
    deleteMmksiVariantColor(id: bigint): Promise<boolean>;
    deletePromo(id: bigint): Promise<boolean>;
    deleteSpecCell(cellId: string): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    deleteSpecColumn(columnId: string): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    deleteSpecHeader(headerId: string): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    deleteSpecRow(rowId: string): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    deleteSpecTab(tabId: string): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    deleteTestimonial(id: bigint): Promise<boolean>;
    deleteUser(id: bigint): Promise<boolean>;
    duplicateSpecHeader(headerId: string, newVehicleId: string): Promise<{
        __kind__: "ok";
        ok: VehicleSpecHeader;
    } | {
        __kind__: "err";
        err: string;
    }>;
    duplicateSpecTab(tabId: string): Promise<{
        __kind__: "ok";
        ok: VehicleSpecTab;
    } | {
        __kind__: "err";
        err: string;
    }>;
    getBlogPost(id: bigint): Promise<BlogPost | null>;
    getBlogPostBySlug(slug: string): Promise<BlogPost | null>;
    getCallerPrincipal(): Promise<string>;
    getCallerUserRole(): Promise<UserRole__1>;
    getCreditSettings(): Promise<CreditSettings>;
    getFusoProduct(id: bigint): Promise<FusoProduct | null>;
    getFusoProductBySlug(slug: string): Promise<FusoProduct | null>;
    getFusoSpecs(vehicleId: bigint): Promise<FusoSpecData>;
    getHeroSettings(): Promise<HeroSettings>;
    getLead(id: bigint): Promise<Lead | null>;
    getLogo(logoType: LogoType): Promise<SiteLogo | null>;
    getMediaAsset(id: bigint): Promise<MediaAsset | null>;
    getMmksiProduct(id: bigint): Promise<MmksiProduct | null>;
    getMmksiProductBySlug(slug: string): Promise<MmksiProduct | null>;
    getMmksiVariant(id: bigint): Promise<MmksiVariant | null>;
    getPromo(id: bigint): Promise<Promo | null>;
    getPromoBySlug(slug: string): Promise<Promo | null>;
    getSalesProfile(): Promise<SalesProfile>;
    getSeoMeta(entityType: string, entityId: bigint): Promise<SeoMeta | null>;
    getSiteSettings(): Promise<SiteSettings>;
    getTestimonial(id: bigint): Promise<Testimonial | null>;
    getTopPages(limit: bigint): Promise<Array<PageViewEntry>>;
    getTrendData(days: bigint): Promise<Array<TrendEntry>>;
    getUser(id: bigint): Promise<User | null>;
    getVehicleSpecs(vehicleId: string): Promise<{
        __kind__: "ok";
        ok: VehicleSpecData;
    } | {
        __kind__: "err";
        err: string;
    }>;
    getVisitorStats(): Promise<VisitorStats>;
    isCallerAdmin(): Promise<boolean>;
    likeComment(commentId: bigint, userIdentifier: string): Promise<boolean>;
    listAllComments(): Promise<Array<BlogComment>>;
    listBlogCategories(): Promise<Array<BlogCategory>>;
    listBlogPosts(): Promise<Array<BlogPost>>;
    listBlogPostsByCategory(categoryId: bigint): Promise<Array<BlogPost>>;
    listCommentReports(): Promise<Array<CommentReport>>;
    listCommentsByPost(postId: bigint): Promise<Array<BlogComment>>;
    listCreditRequirements(): Promise<Array<CreditRequirement>>;
    listFusoImagesByProduct(productId: bigint): Promise<Array<FusoImage>>;
    listFusoProducts(): Promise<Array<FusoProduct>>;
    listFusoProductsByCategory(category: FusoCategory): Promise<Array<FusoProduct>>;
    listFusoSpecsByProduct(productId: bigint): Promise<Array<FusoSpec>>;
    listHomepageSliders(): Promise<Array<HomepageSlider>>;
    listLeads(): Promise<Array<Lead>>;
    listLogos(): Promise<Array<SiteLogo>>;
    listMediaAssets(): Promise<Array<MediaAsset>>;
    listMmksiAfterSaleImagesByProduct(productId: bigint): Promise<Array<MmksiAfterSaleImage>>;
    listMmksiColorsByVariant(variantId: bigint): Promise<Array<MmksiVariantColor>>;
    listMmksiFeatureImagesByProduct(productId: bigint): Promise<Array<MmksiFeatureImage>>;
    listMmksiFootnotesByProduct(productId: bigint): Promise<Array<MmksiFootnote>>;
    listMmksiProducts(): Promise<Array<MmksiProduct>>;
    listMmksiSpecsByProduct(productId: bigint): Promise<Array<MmksiSpec>>;
    listMmksiVariantsByProduct(productId: bigint): Promise<Array<MmksiVariant>>;
    listPromos(): Promise<Array<Promo>>;
    listRepliesByComment(commentId: bigint): Promise<Array<BlogComment>>;
    listSocialLinks(): Promise<Array<SocialLink>>;
    listTestimonials(): Promise<Array<Testimonial>>;
    listUsers(): Promise<Array<User>>;
    reorderFusoProducts(orderedIds: Array<bigint>): Promise<boolean>;
    reorderFusoSpecGroups(tabId: bigint, groupIds: Array<bigint>): Promise<boolean>;
    reorderFusoSpecRows(groupId: bigint, rowIds: Array<bigint>): Promise<boolean>;
    reorderFusoSpecTabs(vehicleId: bigint, tabIds: Array<bigint>): Promise<boolean>;
    reorderMmksiProducts(orderedIds: Array<bigint>): Promise<boolean>;
    reorderPromos(orderedIds: Array<bigint>): Promise<boolean>;
    reorderSpecColumns(headerId: string, columnIds: Array<string>): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    reorderSpecRows(tabId: string, rowIds: Array<string>): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    reorderSpecTabs(headerId: string, tabIds: Array<string>): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    reorderTestimonials(orderedIds: Array<bigint>): Promise<boolean>;
    reportComment(commentId: bigint, reason: string): Promise<CommentReport>;
    resetVisitorStats(): Promise<void>;
    setLogo(logoType: LogoType, mediaId: string | null): Promise<SiteLogo>;
    setMmksiAfterSaleImage(productId: bigint, imageId: string | null, slot: bigint): Promise<MmksiAfterSaleImage>;
    setSeoMeta(entityType: string, entityId: bigint, metaTitle: string, metaDescription: string, metaKeywords: string, ogImageId: string | null, canonicalUrl: string): Promise<SeoMeta>;
    setSocialLink(platform: SocialPlatform, url: string): Promise<SocialLink>;
    trackEvent(eventType: AnalyticsEventType, value: string): Promise<void>;
    trackVisitor(page: string): Promise<void>;
    unlikeComment(commentId: bigint, userIdentifier: string): Promise<boolean>;
    updateBlogPost(id: bigint, title: string, slug: string, categoryId: bigint, author: string, summary: string, content: string, coverId: string | null, isActive: boolean, displayOrder: bigint): Promise<BlogPost | null>;
    updateCreditRequirement(id: bigint, title: string, items: Array<string>): Promise<CreditRequirement | null>;
    updateCreditSettings(adminFee: bigint, interestRate: number, insuranceRate: number, provisionRate: number, footnotes: Array<string>): Promise<CreditSettings>;
    updateFusoImage(id: bigint, imageType: FusoImageType, title: string, description: string, mediaId: string | null, displayOrder: bigint): Promise<FusoImage | null>;
    updateFusoProduct(id: bigint, name: string, slug: string, category: FusoCategory, subcategory: string, priceChassisMin: bigint | null, description: string, heroImageId: string | null, mainImageId: string | null, brochureId: string | null, isActive: boolean, displayOrder: bigint): Promise<FusoProduct | null>;
    updateFusoSpecCell(cellId: bigint, cellContent: string, isPrice: boolean, priceNote: string): Promise<FusoSpecCell>;
    updateFusoSpecGroup(groupId: bigint, groupLabel: string, groupIcon: string, isDefaultOpen: boolean, sortOrder: bigint): Promise<FusoSpecGroup>;
    updateFusoSpecRow(rowId: bigint, sortOrder: bigint): Promise<FusoSpecRow>;
    updateFusoSpecTab(tabId: bigint, tabLabel: string, tabIcon: string, sortOrder: bigint): Promise<FusoSpecTab>;
    updateHeroSettings(updated: HeroSettings): Promise<HeroSettings>;
    updateHomepageSlider(id: bigint, title: string, subtitle: string, mediaId: string | null, displayOrder: bigint): Promise<HomepageSlider | null>;
    updateMmksiProduct(id: bigint, name: string, slug: string, category: MmksiCategory, description: string, heroType: HeroType, heroMediaId: string | null, titleImageId: string | null, brochureId: string | null, isActive: boolean, displayOrder: bigint): Promise<MmksiProduct | null>;
    updateMmksiVariant(id: bigint, name: string, isPremium: boolean, thumbnailId: string | null, price: bigint, displayOrder: bigint): Promise<MmksiVariant | null>;
    updateMmksiVariantColor(id: bigint, colorName: string, price: bigint, swatchImageId: string | null, carImageId: string | null): Promise<MmksiVariantColor | null>;
    updatePromo(id: bigint, title: string, slug: string, bannerId: string | null, description: string, startDate: bigint, endDate: bigint, isActive: boolean, displayOrder: bigint): Promise<Promo | null>;
    updateSalesProfile(name: string, photoId: string | null): Promise<SalesProfile>;
    updateSiteSettings(updated: SiteSettings): Promise<SiteSettings>;
    updateSpecCell(cellId: string, value: string, colspan: bigint): Promise<{
        __kind__: "ok";
        ok: VehicleSpecCell;
    } | {
        __kind__: "err";
        err: string;
    }>;
    updateSpecColumn(columnId: string, name: string, sortOrder: bigint): Promise<{
        __kind__: "ok";
        ok: VehicleSpecColumn;
    } | {
        __kind__: "err";
        err: string;
    }>;
    updateSpecHeader(headerId: string, title: string): Promise<{
        __kind__: "ok";
        ok: VehicleSpecHeader;
    } | {
        __kind__: "err";
        err: string;
    }>;
    updateSpecRow(rowId: string, rowLabel: string, sortOrder: bigint): Promise<{
        __kind__: "ok";
        ok: VehicleSpecRow;
    } | {
        __kind__: "err";
        err: string;
    }>;
    updateSpecTab(tabId: string, name: string, sortOrder: bigint, isDefaultOpen: boolean): Promise<{
        __kind__: "ok";
        ok: VehicleSpecTab;
    } | {
        __kind__: "err";
        err: string;
    }>;
    updateTestimonial(id: bigint, name: string, city: string, vehicle: string, purchaseDate: string, rating: bigint, content: string, photoId: string | null, isActive: boolean, displayOrder: bigint): Promise<Testimonial | null>;
    updateUser(id: bigint, role: UserRole): Promise<User | null>;
}
