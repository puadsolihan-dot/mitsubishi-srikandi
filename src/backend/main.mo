// Mitsubishi Dealer CMS — Composition Root
// Flat actor: all public functions inlined, lib modules handle domain logic.
// EOP-safe: no transient mutable record wrappers; counters are stable var fields.
import Map "mo:core/Map";
import List "mo:core/List";
import Principal "mo:core/Principal";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import MixinObjectStorage "mo:caffeineai-object-storage/Mixin";
import UsersLib "lib/users";
import MediaLib "lib/media";
import MmksiLib "lib/mmksi";
import FusoLib "lib/fuso";
import PromoLib "lib/promo";
import TestimonialLib "lib/testimonial";
import BlogLib "lib/blog";
import LeadsLib "lib/leads";
import CreditLib "lib/credit";
import SettingsLib "lib/settings";
import SeoLib "lib/seo";
import AnalyticsLib "lib/analytics";
import UserTypes "types/users";
import MediaTypes "types/media";
import MmksiTypes "types/mmksi";
import FusoTypes "types/fuso";
import PromoTypes "types/promo";
import TestimonialTypes "types/testimonial";
import BlogTypes "types/blog";
import LeadTypes "types/leads";
import CreditTypes "types/credit";
import SettingsTypes "types/settings";
import SeoTypes "types/seo";
import AnalyticsTypes "types/analytics";
import FusoSpecsLib "lib/fusoSpecs";
import FusoSpecTypes "types/fusoSpecs";
import VehicleSpecTypes "types/vehicleSpecs";
import MixinVehicleSpecs "mixins/vehicleSpecs-api";

actor {
  // ── Platform extensions ─────────────────────────────────────────────────────
  let accessControlState : AccessControl.AccessControlState;
  include MixinAuthorization(accessControlState);
  include MixinObjectStorage();

  // ── Stable state (all from migration — no initializers) ─────────────────────
  // Users
  let users : Map.Map<Nat, UserTypes.User>;
  var nextUserId : Nat;
  // Media
  let mediaAssets : Map.Map<Nat, MediaTypes.MediaAsset>;
  var nextMediaId : Nat;
  // MMKSI
  let mmksiProducts : Map.Map<Nat, MmksiTypes.MmksiProduct>;
  let mmksiVariants : Map.Map<Nat, MmksiTypes.MmksiVariant>;
  let mmksiColors : Map.Map<Nat, MmksiTypes.MmksiVariantColor>;
  let mmksiSpecs : Map.Map<Nat, MmksiTypes.MmksiSpec>;
  let mmksiFootnotes : Map.Map<Nat, MmksiTypes.MmksiFootnote>;
  let mmksiFeatureImages : Map.Map<Nat, MmksiTypes.MmksiFeatureImage>;
  let mmksiAfterSaleImages : Map.Map<Nat, MmksiTypes.MmksiAfterSaleImage>;
  let mmksiVariantsByProduct : Map.Map<Nat, List.List<Nat>>;
  let mmksiColorsByVariant : Map.Map<Nat, List.List<Nat>>;
  let mmksiSpecsByProduct : Map.Map<Nat, List.List<Nat>>;
  let mmksiFootnotesByProduct : Map.Map<Nat, List.List<Nat>>;
  var nextMmksiProductId : Nat;
  var nextMmksiVariantId : Nat;
  var nextMmksiColorId : Nat;
  var nextMmksiSpecId : Nat;
  var nextMmksiFootnoteId : Nat;
  var nextMmksiFeatureImageId : Nat;
  var nextMmksiAfterSaleImageId : Nat;
  // Fuso
  let fusoProducts : Map.Map<Nat, FusoTypes.FusoProduct>;
  let fusoImages : Map.Map<Nat, FusoTypes.FusoImage>;
  let fusoSpecs : Map.Map<Nat, FusoTypes.FusoSpec>;
  let fusoByCategory : Map.Map<Text, List.List<Nat>>;
  let fusoImagesByProduct : Map.Map<Nat, List.List<Nat>>;
  var nextFusoProductId : Nat;
  var nextFusoImageId : Nat;
  var nextFusoSpecId : Nat;
  // Promo
  let promos : Map.Map<Nat, PromoTypes.Promo>;
  var nextPromoId : Nat;
  // Testimonials
  let testimonials : Map.Map<Nat, TestimonialTypes.Testimonial>;
  var nextTestimonialId : Nat;
  // Blog
  let blogCategories : Map.Map<Nat, BlogTypes.BlogCategory>;
  let blogPosts : Map.Map<Nat, BlogTypes.BlogPost>;
  let blogComments : Map.Map<Nat, BlogTypes.BlogComment>;
  let commentLikes : Map.Map<Nat, BlogTypes.CommentLike>;
  let commentReports : Map.Map<Nat, BlogTypes.CommentReport>;
  let blogByCategory : Map.Map<Nat, List.List<Nat>>;
  let commentsByPost : Map.Map<Nat, List.List<Nat>>;
  let repliesByComment : Map.Map<Nat, List.List<Nat>>;
  var nextBlogCategoryId : Nat;
  var nextBlogPostId : Nat;
  var nextBlogCommentId : Nat;
  var nextCommentLikeId : Nat;
  var nextCommentReportId : Nat;
  // Leads
  let leads : Map.Map<Nat, LeadTypes.Lead>;
  var nextLeadId : Nat;
  // Credit
  var creditSettings : CreditTypes.CreditSettings;
  let creditRequirements : Map.Map<Nat, CreditTypes.CreditRequirement>;
  var nextCreditReqId : Nat;
  // Settings
  var siteSettings : SettingsTypes.SiteSettings;
  var salesProfile : SettingsTypes.SalesProfile;
  var heroSettings : SettingsTypes.HeroSettings;
  let siteLogos : Map.Map<Nat, SettingsTypes.SiteLogo>;
  let homepageSliders : Map.Map<Nat, SettingsTypes.HomepageSlider>;
  let socialLinks : Map.Map<Nat, SettingsTypes.SocialLink>;
  var nextLogoId : Nat;
  var nextSliderId : Nat;
  var nextSocialLinkId : Nat;
  // Fuso Vehicle Specs
  let fusoSpecTabs : Map.Map<Nat, FusoSpecTypes.FusoSpecTab>;
  let fusoSpecGroups : Map.Map<Nat, FusoSpecTypes.FusoSpecGroup>;
  let fusoSpecRows : Map.Map<Nat, FusoSpecTypes.FusoSpecRow>;
  let fusoSpecCells : Map.Map<Nat, FusoSpecTypes.FusoSpecCell>;
  let fusoSpecTabsByVehicle : Map.Map<Nat, List.List<Nat>>;
  let fusoSpecGroupsByTab : Map.Map<Nat, List.List<Nat>>;
  let fusoSpecRowsByGroup : Map.Map<Nat, List.List<Nat>>;
  let fusoSpecCellsByRow : Map.Map<Nat, List.List<Nat>>;
  var nextFusoSpecTabId : Nat;
  var nextFusoSpecGroupId : Nat;
  var nextFusoSpecRowId : Nat;
  var nextFusoSpecCellId : Nat;
  // MMKSI Vehicle Specs (vehicleSpecs module)
  let vehicleSpecHeaders : Map.Map<Text, VehicleSpecTypes.VehicleSpecHeader>;
  let vehicleSpecColumns : Map.Map<Text, VehicleSpecTypes.VehicleSpecColumn>;
  let vehicleSpecTabs : Map.Map<Text, VehicleSpecTypes.VehicleSpecTab>;
  let vehicleSpecRows : Map.Map<Text, VehicleSpecTypes.VehicleSpecRow>;
  let vehicleSpecCells : Map.Map<Text, VehicleSpecTypes.VehicleSpecCell>;
  let vehicleSpecHeadersByVehicle : Map.Map<Text, List.List<Text>>;
  let vehicleSpecColumnsByHeader : Map.Map<Text, List.List<Text>>;
  let vehicleSpecTabsByHeader : Map.Map<Text, List.List<Text>>;
  let vehicleSpecRowsByTab : Map.Map<Text, List.List<Text>>;
  let vehicleSpecCellsByRow : Map.Map<Text, List.List<Text>>;
  let vehicleSpecCounter : { var val : Nat };

  // ── MMKSI Vehicle Specs mixin (placed after state declarations) ──────────────
  include MixinVehicleSpecs(
    accessControlState,
    vehicleSpecHeaders, vehicleSpecColumns, vehicleSpecTabs,
    vehicleSpecRows, vehicleSpecCells,
    vehicleSpecHeadersByVehicle, vehicleSpecColumnsByHeader,
    vehicleSpecTabsByHeader, vehicleSpecRowsByTab, vehicleSpecCellsByRow,
    vehicleSpecCounter
  );

  // SEO
  let seoMetas : Map.Map<Text, SeoTypes.SeoMeta>;
  var nextSeoId : Nat;
  // Analytics
  let visitors : Map.Map<Nat, AnalyticsTypes.Visitor>;
  let analyticsEvents : Map.Map<Nat, AnalyticsTypes.AnalyticsEvent>;
  var nextVisitorId : Nat;
  var nextEventId : Nat;

  // ── Helper: inline counter wrapper (local to each function) ─────────────────
  // Pattern: let ctr = { var val = nextXxxId }; ... nextXxxId := ctr.val;

  // ── Users ───────────────────────────────────────────────────────────────────
  public shared ({ caller }) func addUser(principalId : Text, role : UserTypes.UserRole) : async UserTypes.User {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    let ctr = { var val = nextUserId };
    let result = UsersLib.addUser(users, ctr, principalId, role, Time.now());
    nextUserId := ctr.val;
    result;
  };

  public query func getUser(id : Nat) : async ?UserTypes.User {
    UsersLib.getUser(users, id);
  };

  public query func listUsers() : async [UserTypes.User] {
    UsersLib.listUsers(users);
  };

  public shared ({ caller }) func updateUser(id : Nat, role : UserTypes.UserRole) : async ?UserTypes.User {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    UsersLib.updateUser(users, id, role, Time.now());
  };

  public shared ({ caller }) func deleteUser(id : Nat) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    UsersLib.deleteUser(users, id);
  };

  public query ({ caller }) func getCallerPrincipal() : async Text {
    caller.toText();
  };

  // ── Media ───────────────────────────────────────────────────────────────────
  public shared ({ caller }) func addMediaAsset(
    fileName : Text, fileUrl : Text, fileType : MediaTypes.FileType, fileSize : Nat,
  ) : async MediaTypes.MediaAsset {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    let ctr = { var val = nextMediaId };
    let result = MediaLib.addMediaAsset(mediaAssets, ctr, fileName, fileUrl, fileType, fileSize, Time.now());
    nextMediaId := ctr.val;
    result;
  };

  public query func getMediaAsset(id : Nat) : async ?MediaTypes.MediaAsset {
    MediaLib.getMediaAsset(mediaAssets, id);
  };

  public query func listMediaAssets() : async [MediaTypes.MediaAsset] {
    MediaLib.listMediaAssets(mediaAssets);
  };

  public shared ({ caller }) func deleteMediaAsset(id : Nat) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    MediaLib.deleteMediaAsset(mediaAssets, id);
  };

  // ── MMKSI Products ──────────────────────────────────────────────────────────
  public shared ({ caller }) func addMmksiProduct(
    name : Text, slug : Text, category : MmksiTypes.MmksiCategory, description : Text,
    heroType : MmksiTypes.HeroType, heroMediaId : ?Text, titleImageId : ?Text, brochureId : ?Text,
    isActive : Bool, displayOrder : Nat,
  ) : async MmksiTypes.MmksiProduct {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    let ctr = { var val = nextMmksiProductId };
    let result = MmksiLib.addProduct(mmksiProducts, ctr, name, slug, category, description, heroType, heroMediaId, titleImageId, brochureId, isActive, displayOrder, Time.now());
    nextMmksiProductId := ctr.val;
    result;
  };

  public query func getMmksiProduct(id : Nat) : async ?MmksiTypes.MmksiProduct {
    MmksiLib.getProduct(mmksiProducts, id);
  };

  public query func getMmksiProductBySlug(slug : Text) : async ?MmksiTypes.MmksiProduct {
    MmksiLib.getProductBySlug(mmksiProducts, slug);
  };

  public query func listMmksiProducts() : async [MmksiTypes.MmksiProduct] {
    MmksiLib.listProducts(mmksiProducts);
  };

  public shared ({ caller }) func updateMmksiProduct(
    id : Nat, name : Text, slug : Text, category : MmksiTypes.MmksiCategory, description : Text,
    heroType : MmksiTypes.HeroType, heroMediaId : ?Text, titleImageId : ?Text, brochureId : ?Text,
    isActive : Bool, displayOrder : Nat,
  ) : async ?MmksiTypes.MmksiProduct {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    MmksiLib.updateProduct(mmksiProducts, id, name, slug, category, description, heroType, heroMediaId, titleImageId, brochureId, isActive, displayOrder, Time.now());
  };

  public shared ({ caller }) func deleteMmksiProduct(id : Nat) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    MmksiLib.deleteProduct(mmksiProducts, id);
  };

  public shared ({ caller }) func reorderMmksiProducts(orderedIds : [Nat]) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    MmksiLib.reorderProducts(mmksiProducts, orderedIds);
  };

  public shared ({ caller }) func addMmksiVariant(
    productId : Nat, name : Text, isPremium : Bool, thumbnailId : ?Text, price : Nat, displayOrder : Nat,
  ) : async MmksiTypes.MmksiVariant {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    let ctr = { var val = nextMmksiVariantId };
    let result = MmksiLib.addVariant(mmksiVariants, mmksiVariantsByProduct, ctr, productId, name, isPremium, thumbnailId, price, displayOrder);
    nextMmksiVariantId := ctr.val;
    result;
  };

  public query func getMmksiVariant(id : Nat) : async ?MmksiTypes.MmksiVariant {
    MmksiLib.getVariant(mmksiVariants, id);
  };

  public query func listMmksiVariantsByProduct(productId : Nat) : async [MmksiTypes.MmksiVariant] {
    MmksiLib.listVariantsByProduct(mmksiVariants, mmksiVariantsByProduct, productId);
  };

  public shared ({ caller }) func updateMmksiVariant(
    id : Nat, name : Text, isPremium : Bool, thumbnailId : ?Text, price : Nat, displayOrder : Nat,
  ) : async ?MmksiTypes.MmksiVariant {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    MmksiLib.updateVariant(mmksiVariants, id, name, isPremium, thumbnailId, price, displayOrder);
  };

  public shared ({ caller }) func deleteMmksiVariant(id : Nat) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    MmksiLib.deleteVariant(mmksiVariants, mmksiVariantsByProduct, id);
  };

  public shared ({ caller }) func addMmksiVariantColor(
    variantId : Nat, colorName : Text, price : Nat, swatchImageId : ?Text, carImageId : ?Text,
  ) : async MmksiTypes.MmksiVariantColor {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    let ctr = { var val = nextMmksiColorId };
    let result = MmksiLib.addVariantColor(mmksiColors, mmksiColorsByVariant, ctr, variantId, colorName, price, swatchImageId, carImageId);
    nextMmksiColorId := ctr.val;
    result;
  };

  public query func listMmksiColorsByVariant(variantId : Nat) : async [MmksiTypes.MmksiVariantColor] {
    MmksiLib.listColorsByVariant(mmksiColors, mmksiColorsByVariant, variantId);
  };

  public shared ({ caller }) func updateMmksiVariantColor(
    id : Nat, colorName : Text, price : Nat, swatchImageId : ?Text, carImageId : ?Text,
  ) : async ?MmksiTypes.MmksiVariantColor {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    MmksiLib.updateVariantColor(mmksiColors, id, colorName, price, swatchImageId, carImageId);
  };

  public shared ({ caller }) func deleteMmksiVariantColor(id : Nat) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    MmksiLib.deleteVariantColor(mmksiColors, mmksiColorsByVariant, id);
  };

  public shared ({ caller }) func addMmksiSpec(
    productId : Nat, specKey : Text, specValue : Text, displayOrder : Nat,
  ) : async MmksiTypes.MmksiSpec {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    let ctr = { var val = nextMmksiSpecId };
    let result = MmksiLib.addSpec(mmksiSpecs, mmksiSpecsByProduct, ctr, productId, specKey, specValue, displayOrder);
    nextMmksiSpecId := ctr.val;
    result;
  };

  public query func listMmksiSpecsByProduct(productId : Nat) : async [MmksiTypes.MmksiSpec] {
    MmksiLib.listSpecsByProduct(mmksiSpecs, mmksiSpecsByProduct, productId);
  };

  public shared ({ caller }) func deleteMmksiSpec(id : Nat) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    MmksiLib.deleteSpec(mmksiSpecs, mmksiSpecsByProduct, id);
  };

  public shared ({ caller }) func addMmksiFootnote(
    productId : Nat, note : Text, displayOrder : Nat,
  ) : async MmksiTypes.MmksiFootnote {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    let ctr = { var val = nextMmksiFootnoteId };
    let result = MmksiLib.addFootnote(mmksiFootnotes, mmksiFootnotesByProduct, ctr, productId, note, displayOrder);
    nextMmksiFootnoteId := ctr.val;
    result;
  };

  public query func listMmksiFootnotesByProduct(productId : Nat) : async [MmksiTypes.MmksiFootnote] {
    MmksiLib.listFootnotesByProduct(mmksiFootnotes, mmksiFootnotesByProduct, productId);
  };

  public shared ({ caller }) func deleteMmksiFootnote(id : Nat) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    MmksiLib.deleteFootnote(mmksiFootnotes, mmksiFootnotesByProduct, id);
  };

  public shared ({ caller }) func addMmksiFeatureImage(
    productId : Nat, imageId : ?Text, title : Text, description : Text, displayOrder : Nat,
  ) : async MmksiTypes.MmksiFeatureImage {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    let ctr = { var val = nextMmksiFeatureImageId };
    let result = MmksiLib.addFeatureImage(mmksiFeatureImages, ctr, productId, imageId, title, description, displayOrder);
    nextMmksiFeatureImageId := ctr.val;
    result;
  };

  public query func listMmksiFeatureImagesByProduct(productId : Nat) : async [MmksiTypes.MmksiFeatureImage] {
    MmksiLib.listFeatureImagesByProduct(mmksiFeatureImages, productId);
  };

  public shared ({ caller }) func deleteMmksiFeatureImage(id : Nat) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    MmksiLib.deleteFeatureImage(mmksiFeatureImages, id);
  };

  public shared ({ caller }) func setMmksiAfterSaleImage(
    productId : Nat, imageId : ?Text, slot : Nat,
  ) : async MmksiTypes.MmksiAfterSaleImage {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    let ctr = { var val = nextMmksiAfterSaleImageId };
    let result = MmksiLib.setAfterSaleImage(mmksiAfterSaleImages, ctr, productId, imageId, slot);
    nextMmksiAfterSaleImageId := ctr.val;
    result;
  };

  public query func listMmksiAfterSaleImagesByProduct(productId : Nat) : async [MmksiTypes.MmksiAfterSaleImage] {
    MmksiLib.listAfterSaleImagesByProduct(mmksiAfterSaleImages, productId);
  };

  // ── Fuso Products ───────────────────────────────────────────────────────────
  public shared ({ caller }) func addFusoProduct(
    name : Text, slug : Text, category : FusoTypes.FusoCategory, subcategory : Text,
    priceChassisMin : ?Nat, description : Text, heroImageId : ?Text,
    mainImageId : ?Text, brochureId : ?Text, isActive : Bool, displayOrder : Nat,
  ) : async FusoTypes.FusoProduct {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    let ctr = { var val = nextFusoProductId };
    let result = FusoLib.addProduct(fusoProducts, ctr, name, slug, category, subcategory, priceChassisMin, description, heroImageId, mainImageId, brochureId, isActive, displayOrder, Time.now());
    nextFusoProductId := ctr.val;
    let catKey = FusoLib.categoryKey(category);
    let catList = switch (fusoByCategory.get(catKey)) {
      case (?l) l;
      case null { let l = List.empty<Nat>(); fusoByCategory.add(catKey, l); l };
    };
    catList.add(result.id);
    result;
  };

  public query func getFusoProduct(id : Nat) : async ?FusoTypes.FusoProduct {
    FusoLib.getProduct(fusoProducts, id);
  };

  public query func getFusoProductBySlug(slug : Text) : async ?FusoTypes.FusoProduct {
    FusoLib.getProductBySlug(fusoProducts, slug);
  };

  public query func listFusoProducts() : async [FusoTypes.FusoProduct] {
    FusoLib.listProducts(fusoProducts);
  };

  public query func listFusoProductsByCategory(category : FusoTypes.FusoCategory) : async [FusoTypes.FusoProduct] {
    FusoLib.listProductsByCategory(fusoProducts, fusoByCategory, category);
  };

  public shared ({ caller }) func updateFusoProduct(
    id : Nat, name : Text, slug : Text, category : FusoTypes.FusoCategory, subcategory : Text,
    priceChassisMin : ?Nat, description : Text, heroImageId : ?Text,
    mainImageId : ?Text, brochureId : ?Text, isActive : Bool, displayOrder : Nat,
  ) : async ?FusoTypes.FusoProduct {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    FusoLib.updateProduct(fusoProducts, id, name, slug, category, subcategory, priceChassisMin, description, heroImageId, mainImageId, brochureId, isActive, displayOrder, Time.now());
  };

  public shared ({ caller }) func deleteFusoProduct(id : Nat) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    FusoLib.deleteProduct(fusoProducts, id);
  };

  public shared ({ caller }) func reorderFusoProducts(orderedIds : [Nat]) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    FusoLib.reorderProducts(fusoProducts, orderedIds);
  };

  public shared ({ caller }) func addFusoImage(
    productId : Nat, imageType : FusoTypes.FusoImageType, title : Text,
    description : Text, mediaId : ?Text, displayOrder : Nat,
  ) : async FusoTypes.FusoImage {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    let ctr = { var val = nextFusoImageId };
    let result = FusoLib.addFusoImage(fusoImages, fusoImagesByProduct, ctr, productId, imageType, title, description, mediaId, displayOrder);
    nextFusoImageId := ctr.val;
    result;
  };

  public query func listFusoImagesByProduct(productId : Nat) : async [FusoTypes.FusoImage] {
    FusoLib.listImagesByProduct(fusoImages, fusoImagesByProduct, productId);
  };

  public shared ({ caller }) func updateFusoImage(
    id : Nat, imageType : FusoTypes.FusoImageType, title : Text,
    description : Text, mediaId : ?Text, displayOrder : Nat,
  ) : async ?FusoTypes.FusoImage {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    FusoLib.updateFusoImage(fusoImages, id, imageType, title, description, mediaId, displayOrder);
  };

  public shared ({ caller }) func deleteFusoImage(id : Nat) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    FusoLib.deleteFusoImage(fusoImages, fusoImagesByProduct, id);
  };

  public shared ({ caller }) func addFusoSpec(
    productId : Nat, specKey : Text, specValue : Text, displayOrder : Nat,
  ) : async FusoTypes.FusoSpec {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    let ctr = { var val = nextFusoSpecId };
    let result = FusoLib.addFusoSpec(fusoSpecs, ctr, productId, specKey, specValue, displayOrder);
    nextFusoSpecId := ctr.val;
    result;
  };

  public query func listFusoSpecsByProduct(productId : Nat) : async [FusoTypes.FusoSpec] {
    FusoLib.listSpecsByProduct(fusoSpecs, productId);
  };

  public shared ({ caller }) func deleteFusoSpec(id : Nat) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    FusoLib.deleteFusoSpec(fusoSpecs, id);
  };

  // ── Promo ───────────────────────────────────────────────────────────────────
  public shared ({ caller }) func addPromo(
    title : Text, slug : Text, bannerId : ?Text, description : Text,
    startDate : Int, endDate : Int, isActive : Bool, displayOrder : Nat,
  ) : async PromoTypes.Promo {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    let ctr = { var val = nextPromoId };
    let result = PromoLib.addPromo(promos, ctr, title, slug, bannerId, description, startDate, endDate, isActive, displayOrder, Time.now());
    nextPromoId := ctr.val;
    result;
  };

  public query func getPromo(id : Nat) : async ?PromoTypes.Promo {
    PromoLib.getPromo(promos, id);
  };

  public query func getPromoBySlug(slug : Text) : async ?PromoTypes.Promo {
    PromoLib.getPromoBySlug(promos, slug);
  };

  public query func listPromos() : async [PromoTypes.Promo] {
    PromoLib.listPromos(promos);
  };

  public shared ({ caller }) func updatePromo(
    id : Nat, title : Text, slug : Text, bannerId : ?Text, description : Text,
    startDate : Int, endDate : Int, isActive : Bool, displayOrder : Nat,
  ) : async ?PromoTypes.Promo {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    PromoLib.updatePromo(promos, id, title, slug, bannerId, description, startDate, endDate, isActive, displayOrder, Time.now());
  };

  public shared ({ caller }) func deletePromo(id : Nat) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    PromoLib.deletePromo(promos, id);
  };

  public shared ({ caller }) func reorderPromos(orderedIds : [Nat]) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    PromoLib.reorderPromos(promos, orderedIds);
  };

  // ── Testimonials ────────────────────────────────────────────────────────────
  public shared ({ caller }) func addTestimonial(
    name : Text, city : Text, vehicle : Text, purchaseDate : Text,
    rating : Nat, content : Text, photoId : ?Text, isActive : Bool, displayOrder : Nat,
  ) : async TestimonialTypes.Testimonial {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    let ctr = { var val = nextTestimonialId };
    let result = TestimonialLib.addTestimonial(testimonials, ctr, name, city, vehicle, purchaseDate, rating, content, photoId, isActive, displayOrder, Time.now());
    nextTestimonialId := ctr.val;
    result;
  };

  public query func getTestimonial(id : Nat) : async ?TestimonialTypes.Testimonial {
    TestimonialLib.getTestimonial(testimonials, id);
  };

  public query func listTestimonials() : async [TestimonialTypes.Testimonial] {
    TestimonialLib.listTestimonials(testimonials);
  };

  public shared ({ caller }) func updateTestimonial(
    id : Nat, name : Text, city : Text, vehicle : Text, purchaseDate : Text,
    rating : Nat, content : Text, photoId : ?Text, isActive : Bool, displayOrder : Nat,
  ) : async ?TestimonialTypes.Testimonial {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    TestimonialLib.updateTestimonial(testimonials, id, name, city, vehicle, purchaseDate, rating, content, photoId, isActive, displayOrder);
  };

  public shared ({ caller }) func deleteTestimonial(id : Nat) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    TestimonialLib.deleteTestimonial(testimonials, id);
  };

  public shared ({ caller }) func reorderTestimonials(orderedIds : [Nat]) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    TestimonialLib.reorderTestimonials(testimonials, orderedIds);
  };

  // ── Blog ────────────────────────────────────────────────────────────────────
  public shared ({ caller }) func addBlogCategory(name : Text, slug : Text) : async BlogTypes.BlogCategory {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    let ctr = { var val = nextBlogCategoryId };
    let result = BlogLib.addBlogCategory(blogCategories, ctr, name, slug);
    nextBlogCategoryId := ctr.val;
    result;
  };

  public query func listBlogCategories() : async [BlogTypes.BlogCategory] {
    BlogLib.listBlogCategories(blogCategories);
  };

  public shared ({ caller }) func deleteBlogCategory(id : Nat) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    BlogLib.deleteBlogCategory(blogCategories, id);
  };

  public shared ({ caller }) func addBlogPost(
    title : Text, slug : Text, categoryId : Nat, author : Text, summary : Text,
    content : Text, coverId : ?Text, isActive : Bool, displayOrder : Nat,
  ) : async BlogTypes.BlogPost {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    let ctr = { var val = nextBlogPostId };
    let result = BlogLib.addBlogPost(blogPosts, blogByCategory, ctr, title, slug, categoryId, author, summary, content, coverId, isActive, displayOrder, Time.now());
    nextBlogPostId := ctr.val;
    result;
  };

  public query func getBlogPost(id : Nat) : async ?BlogTypes.BlogPost {
    BlogLib.getBlogPost(blogPosts, id);
  };

  public query func getBlogPostBySlug(slug : Text) : async ?BlogTypes.BlogPost {
    BlogLib.getBlogPostBySlug(blogPosts, slug);
  };

  public query func listBlogPosts() : async [BlogTypes.BlogPost] {
    BlogLib.listBlogPosts(blogPosts);
  };

  public query func listBlogPostsByCategory(categoryId : Nat) : async [BlogTypes.BlogPost] {
    BlogLib.listBlogPostsByCategory(blogPosts, blogByCategory, categoryId);
  };

  public shared ({ caller }) func updateBlogPost(
    id : Nat, title : Text, slug : Text, categoryId : Nat, author : Text, summary : Text,
    content : Text, coverId : ?Text, isActive : Bool, displayOrder : Nat,
  ) : async ?BlogTypes.BlogPost {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    BlogLib.updateBlogPost(blogPosts, id, title, slug, categoryId, author, summary, content, coverId, isActive, displayOrder, Time.now());
  };

  public shared ({ caller }) func deleteBlogPost(id : Nat) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    BlogLib.deleteBlogPost(blogPosts, id);
  };

  public shared func addBlogComment(
    postId : Nat, parentId : ?Nat, name : Text, email : Text, content : Text,
  ) : async BlogTypes.BlogComment {
    let level : Nat = switch (parentId) { case null 0; case _ 1 };
    let ctr = { var val = nextBlogCommentId };
    let result = BlogLib.addComment(blogComments, commentsByPost, repliesByComment, ctr, postId, parentId, name, email, content, level, Time.now());
    nextBlogCommentId := ctr.val;
    result;
  };

  public query func listCommentsByPost(postId : Nat) : async [BlogTypes.BlogComment] {
    BlogLib.listCommentsByPost(blogComments, commentsByPost, postId);
  };

  public query func listRepliesByComment(commentId : Nat) : async [BlogTypes.BlogComment] {
    BlogLib.listRepliesByComment(blogComments, repliesByComment, commentId);
  };

  public shared ({ caller }) func approveComment(id : Nat) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    BlogLib.approveComment(blogComments, id);
  };

  public shared ({ caller }) func deleteComment(id : Nat) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    BlogLib.deleteComment(blogComments, id);
  };

  public query ({ caller }) func listAllComments() : async [BlogTypes.BlogComment] {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    blogComments.values().toArray();
  };

  public shared func likeComment(commentId : Nat, userIdentifier : Text) : async Bool {
    let ctr = { var val = nextCommentLikeId };
    let result = BlogLib.addCommentLike(commentLikes, ctr, commentId, userIdentifier, Time.now());
    nextCommentLikeId := ctr.val;
    result;
  };

  public shared func unlikeComment(commentId : Nat, userIdentifier : Text) : async Bool {
    BlogLib.removeCommentLike(commentLikes, commentId, userIdentifier);
  };

  public shared func reportComment(commentId : Nat, reason : Text) : async BlogTypes.CommentReport {
    let ctr = { var val = nextCommentReportId };
    let result = BlogLib.reportComment(commentReports, ctr, commentId, reason, Time.now());
    nextCommentReportId := ctr.val;
    result;
  };

  public query ({ caller }) func listCommentReports() : async [BlogTypes.CommentReport] {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    BlogLib.listReports(commentReports);
  };

  public shared ({ caller }) func deleteCommentReport(id : Nat) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    BlogLib.deleteReport(commentReports, id);
  };

  // ── Leads ───────────────────────────────────────────────────────────────────
  public shared func addLead(
    name : Text, address : Text, phone : Text, email : Text, vehicle : Text,
    otr : ?Nat, dp : ?Nat, tenor : ?Nat, source : LeadTypes.LeadSource, message : ?Text,
    vehicleContext : ?Text,
  ) : async LeadTypes.Lead {
    let ctr = { var val = nextLeadId };
    let result = LeadsLib.addLead(leads, ctr, name, address, phone, email, vehicle, otr, dp, tenor, source, message, vehicleContext, Time.now());
    nextLeadId := ctr.val;
    result;
  };

  public query ({ caller }) func getLead(id : Nat) : async ?LeadTypes.Lead {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    LeadsLib.getLead(leads, id);
  };

  public query ({ caller }) func listLeads() : async [LeadTypes.Lead] {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    LeadsLib.listLeads(leads);
  };

  public shared ({ caller }) func deleteLead(id : Nat) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    LeadsLib.deleteLead(leads, id);
  };

  // ── Credit Settings ─────────────────────────────────────────────────────────
  public query func getCreditSettings() : async CreditTypes.CreditSettings {
    creditSettings;
  };

  public shared ({ caller }) func updateCreditSettings(
    adminFee : Nat, interestRate : Float, insuranceRate : Float,
    provisionRate : Float, footnotes : [Text],
  ) : async CreditTypes.CreditSettings {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    creditSettings := { adminFee; interestRate; insuranceRate; provisionRate; footnotes };
    creditSettings;
  };

  public shared ({ caller }) func addCreditRequirement(title : Text, items : [Text]) : async CreditTypes.CreditRequirement {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    let ctr = { var val = nextCreditReqId };
    let result = CreditLib.addCreditRequirement(creditRequirements, ctr, title, items);
    nextCreditReqId := ctr.val;
    result;
  };

  public query func listCreditRequirements() : async [CreditTypes.CreditRequirement] {
    CreditLib.listCreditRequirements(creditRequirements);
  };

  public shared ({ caller }) func updateCreditRequirement(id : Nat, title : Text, items : [Text]) : async ?CreditTypes.CreditRequirement {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    CreditLib.updateCreditRequirement(creditRequirements, id, title, items);
  };

  public shared ({ caller }) func deleteCreditRequirement(id : Nat) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    CreditLib.deleteCreditRequirement(creditRequirements, id);
  };

  // ── Site Settings ───────────────────────────────────────────────────────────
  public query func getSiteSettings() : async SettingsTypes.SiteSettings {
    siteSettings;
  };

  public shared ({ caller }) func updateSiteSettings(updated : SettingsTypes.SiteSettings) : async SettingsTypes.SiteSettings {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    siteSettings := updated;
    siteSettings;
  };

  public query func getSalesProfile() : async SettingsTypes.SalesProfile {
    salesProfile;
  };

  public shared ({ caller }) func updateSalesProfile(name : Text, photoId : ?Text) : async SettingsTypes.SalesProfile {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    salesProfile := { name; photoId };
    salesProfile;
  };

  public query func getHeroSettings() : async SettingsTypes.HeroSettings {
    heroSettings;
  };

  public shared ({ caller }) func updateHeroSettings(updated : SettingsTypes.HeroSettings) : async SettingsTypes.HeroSettings {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    heroSettings := updated;
    heroSettings;
  };

  public shared ({ caller }) func setLogo(logoType : SettingsTypes.LogoType, mediaId : ?Text) : async SettingsTypes.SiteLogo {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    let ctr = { var val = nextLogoId };
    let result = SettingsLib.setLogo(siteLogos, ctr, logoType, mediaId);
    nextLogoId := ctr.val;
    result;
  };

  public query func getLogo(logoType : SettingsTypes.LogoType) : async ?SettingsTypes.SiteLogo {
    SettingsLib.getLogo(siteLogos, logoType);
  };

  public query func listLogos() : async [SettingsTypes.SiteLogo] {
    SettingsLib.listLogos(siteLogos);
  };

  public shared ({ caller }) func addHomepageSlider(
    title : Text, subtitle : Text, mediaId : ?Text, displayOrder : Nat,
  ) : async SettingsTypes.HomepageSlider {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    let ctr = { var val = nextSliderId };
    let result = SettingsLib.addSlider(homepageSliders, ctr, title, subtitle, mediaId, displayOrder);
    nextSliderId := ctr.val;
    result;
  };

  public query func listHomepageSliders() : async [SettingsTypes.HomepageSlider] {
    SettingsLib.listSliders(homepageSliders);
  };

  public shared ({ caller }) func updateHomepageSlider(
    id : Nat, title : Text, subtitle : Text, mediaId : ?Text, displayOrder : Nat,
  ) : async ?SettingsTypes.HomepageSlider {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    SettingsLib.updateSlider(homepageSliders, id, title, subtitle, mediaId, displayOrder);
  };

  public shared ({ caller }) func deleteHomepageSlider(id : Nat) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    SettingsLib.deleteSlider(homepageSliders, id);
  };

  public shared ({ caller }) func setSocialLink(platform : SettingsTypes.SocialPlatform, url : Text) : async SettingsTypes.SocialLink {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    let ctr = { var val = nextSocialLinkId };
    let result = SettingsLib.setSocialLink(socialLinks, ctr, platform, url);
    nextSocialLinkId := ctr.val;
    result;
  };

  public query func listSocialLinks() : async [SettingsTypes.SocialLink] {
    SettingsLib.listSocialLinks(socialLinks);
  };

  // ── SEO ──────────────────────────────────────────────────────────────────────
  public shared ({ caller }) func setSeoMeta(
    entityType : Text, entityId : Nat, metaTitle : Text, metaDescription : Text,
    metaKeywords : Text, ogImageId : ?Text, canonicalUrl : Text,
  ) : async SeoTypes.SeoMeta {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    let ctr = { var val = nextSeoId };
    let result = SeoLib.setSeoMeta(seoMetas, ctr, entityType, entityId, metaTitle, metaDescription, metaKeywords, ogImageId, canonicalUrl);
    nextSeoId := ctr.val;
    result;
  };

  public query func getSeoMeta(entityType : Text, entityId : Nat) : async ?SeoTypes.SeoMeta {
    SeoLib.getSeoMeta(seoMetas, entityType, entityId);
  };

  // ── Fuso Vehicle Specs ───────────────────────────────────────────────────────
  public query func getFusoSpecs(vehicleId : Nat) : async FusoSpecTypes.FusoSpecData {
    FusoSpecsLib.getFusoSpecs(fusoSpecTabs, fusoSpecGroups, fusoSpecRows, fusoSpecCells, vehicleId);
  };

  public shared ({ caller }) func createFusoSpecTab(
    vehicleId : Nat, tabLabel : Text, tabIcon : Text, sortOrder : Nat,
  ) : async FusoSpecTypes.FusoSpecTab {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    let ctr = { var val = nextFusoSpecTabId };
    let result = FusoSpecsLib.createFusoSpecTab(fusoSpecTabs, ctr, vehicleId, tabLabel, tabIcon, sortOrder, Time.now());
    nextFusoSpecTabId := ctr.val;
    result;
  };

  public shared ({ caller }) func updateFusoSpecTab(
    tabId : Nat, tabLabel : Text, tabIcon : Text, sortOrder : Nat,
  ) : async FusoSpecTypes.FusoSpecTab {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    FusoSpecsLib.updateFusoSpecTab(fusoSpecTabs, tabId, tabLabel, tabIcon, sortOrder, Time.now());
  };

  public shared ({ caller }) func deleteFusoSpecTab(tabId : Nat) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    FusoSpecsLib.deleteFusoSpecTab(
      fusoSpecTabs, fusoSpecGroups, fusoSpecRows, fusoSpecCells,
      fusoSpecTabsByVehicle, fusoSpecGroupsByTab, fusoSpecRowsByGroup, fusoSpecCellsByRow,
      tabId,
    );
  };

  public shared ({ caller }) func createFusoSpecGroup(
    tabId : Nat, groupLabel : Text, groupIcon : Text, isDefaultOpen : Bool, sortOrder : Nat,
  ) : async FusoSpecTypes.FusoSpecGroup {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    let ctr = { var val = nextFusoSpecGroupId };
    let result = FusoSpecsLib.createFusoSpecGroup(fusoSpecGroups, fusoSpecGroupsByTab, ctr, tabId, groupLabel, groupIcon, isDefaultOpen, sortOrder, Time.now());
    nextFusoSpecGroupId := ctr.val;
    result;
  };

  public shared ({ caller }) func updateFusoSpecGroup(
    groupId : Nat, groupLabel : Text, groupIcon : Text, isDefaultOpen : Bool, sortOrder : Nat,
  ) : async FusoSpecTypes.FusoSpecGroup {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    FusoSpecsLib.updateFusoSpecGroup(fusoSpecGroups, groupId, groupLabel, groupIcon, isDefaultOpen, sortOrder, Time.now());
  };

  public shared ({ caller }) func deleteFusoSpecGroup(groupId : Nat) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    FusoSpecsLib.deleteFusoSpecGroup(
      fusoSpecGroups, fusoSpecRows, fusoSpecCells,
      fusoSpecGroupsByTab, fusoSpecRowsByGroup, fusoSpecCellsByRow,
      groupId,
    );
  };

  public shared ({ caller }) func addFusoSpecRow(
    groupId : Nat, rowType : Text, sortOrder : Nat,
  ) : async FusoSpecTypes.FusoSpecRow {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    let ctr = { var val = nextFusoSpecRowId };
    let result = FusoSpecsLib.addFusoSpecRow(fusoSpecRows, fusoSpecRowsByGroup, ctr, groupId, rowType, sortOrder);
    nextFusoSpecRowId := ctr.val;
    result;
  };

  public shared ({ caller }) func updateFusoSpecRow(rowId : Nat, sortOrder : Nat) : async FusoSpecTypes.FusoSpecRow {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    FusoSpecsLib.updateFusoSpecRow(fusoSpecRows, rowId, sortOrder);
  };

  public shared ({ caller }) func deleteFusoSpecRow(rowId : Nat) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    FusoSpecsLib.deleteFusoSpecRow(fusoSpecRows, fusoSpecCells, fusoSpecRowsByGroup, fusoSpecCellsByRow, rowId);
  };

  public shared ({ caller }) func addFusoSpecCell(
    rowId : Nat, cellType : Text, cellContent : Text, isPrice : Bool, priceNote : Text, sortOrder : Nat,
  ) : async FusoSpecTypes.FusoSpecCell {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    let ctr = { var val = nextFusoSpecCellId };
    let result = FusoSpecsLib.addFusoSpecCell(fusoSpecCells, fusoSpecCellsByRow, fusoSpecRows, ctr, rowId, cellType, cellContent, isPrice, priceNote, sortOrder);
    nextFusoSpecCellId := ctr.val;
    result;
  };

  public shared ({ caller }) func updateFusoSpecCell(
    cellId : Nat, cellContent : Text, isPrice : Bool, priceNote : Text,
  ) : async FusoSpecTypes.FusoSpecCell {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    FusoSpecsLib.updateFusoSpecCell(fusoSpecCells, cellId, cellContent, isPrice, priceNote);
  };

  public shared ({ caller }) func deleteFusoSpecCell(cellId : Nat) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    FusoSpecsLib.deleteFusoSpecCell(fusoSpecCells, fusoSpecCellsByRow, cellId);
  };

  public shared ({ caller }) func reorderFusoSpecTabs(vehicleId : Nat, tabIds : [Nat]) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    FusoSpecsLib.reorderFusoSpecTabs(fusoSpecTabs, vehicleId, tabIds);
  };

  public shared ({ caller }) func reorderFusoSpecGroups(tabId : Nat, groupIds : [Nat]) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    FusoSpecsLib.reorderFusoSpecGroups(fusoSpecGroups, tabId, groupIds);
  };

  public shared ({ caller }) func reorderFusoSpecRows(groupId : Nat, rowIds : [Nat]) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    FusoSpecsLib.reorderFusoSpecRows(fusoSpecRows, groupId, rowIds);
  };

  // ── Analytics ────────────────────────────────────────────────────────────────
  public shared func trackVisitor(page : Text) : async () {
    let ctr = { var val = nextVisitorId };
    AnalyticsLib.trackVisitor(visitors, ctr, page, Time.now());
    nextVisitorId := ctr.val;
  };

  public shared func trackEvent(eventType : AnalyticsTypes.AnalyticsEventType, value : Text) : async () {
    let ctr = { var val = nextEventId };
    AnalyticsLib.trackEvent(analyticsEvents, ctr, eventType, value, Time.now());
    nextEventId := ctr.val;
  };

  public query ({ caller }) func getVisitorStats() : async AnalyticsTypes.VisitorStats {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    AnalyticsLib.getVisitorStats(visitors, Time.now());
  };

  public query ({ caller }) func getTopPages(limit : Nat) : async [AnalyticsTypes.PageViewEntry] {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    AnalyticsLib.getTopPages(visitors, limit);
  };

  public query ({ caller }) func getTrendData(days : Nat) : async [AnalyticsTypes.TrendEntry] {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    AnalyticsLib.getTrendData(visitors, days, Time.now());
  };

  public shared ({ caller }) func resetVisitorStats() : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    let state = { var nextVisitorId; var nextEventId };
    AnalyticsLib.resetAnalytics(visitors, analyticsEvents, state);
    nextVisitorId := state.nextVisitorId;
    nextEventId := state.nextEventId;
  };
};

