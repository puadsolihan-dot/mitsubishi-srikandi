// Migration: Add promoHeroImageUrl to HeroSettings and vehicleContext to Lead
// OldActor = NewActor from 20260520_000001_AddSpecModules.mo
import Map "mo:core/Map";
import List "mo:core/List";
import AccessControl "mo:caffeineai-authorization/access-control";

module {
  // ---- Inline type stubs (self-contained, no project imports) ----
  type UserRole = { #super_admin; #admin };
  type User = { id : Nat; principalId : Text; role : UserRole; createdAt : Int };

  type FileType = { #image; #video; #pdf };
  type MediaAsset = { id : Nat; fileName : Text; fileUrl : Text; fileType : FileType; fileSize : Nat; createdAt : Int };

  type MmksiCategory = { #passenger; #commercial };
  type HeroType = { #image; #video };
  type MmksiProduct = { id : Nat; name : Text; slug : Text; category : MmksiCategory; description : Text; heroType : HeroType; heroMediaId : ?Text; titleImageId : ?Text; brochureId : ?Text; isActive : Bool; displayOrder : Nat; createdAt : Int; updatedAt : Int };
  type MmksiVariant = { id : Nat; productId : Nat; name : Text; isPremium : Bool; thumbnailId : ?Text; price : Nat; displayOrder : Nat };
  type MmksiVariantColor = { id : Nat; variantId : Nat; colorName : Text; price : Nat; swatchImageId : ?Text; carImageId : ?Text };
  type MmksiSpec = { id : Nat; productId : Nat; specKey : Text; specValue : Text; displayOrder : Nat };
  type MmksiFootnote = { id : Nat; productId : Nat; note : Text; displayOrder : Nat };
  type MmksiFeatureImage = { id : Nat; productId : Nat; imageId : ?Text; title : Text; description : Text; displayOrder : Nat };
  type MmksiAfterSaleImage = { id : Nat; productId : Nat; imageId : ?Text; slot : Nat };

  type FusoCategory = { #light_duty; #medium_duty; #tractor_head };
  type FusoImageType = { #chassis; #cabin; #karoseri };
  type FusoProduct = { id : Nat; name : Text; slug : Text; category : FusoCategory; subcategory : Text; priceChassisMin : ?Nat; description : Text; heroImageId : ?Text; mainImageId : ?Text; brochureId : ?Text; isActive : Bool; displayOrder : Nat; createdAt : Int; updatedAt : Int };
  type FusoImage = { id : Nat; productId : Nat; imageType : FusoImageType; title : Text; description : Text; mediaId : ?Text; displayOrder : Nat };
  type FusoSpec = { id : Nat; productId : Nat; specKey : Text; specValue : Text; displayOrder : Nat };

  type Promo = { id : Nat; title : Text; slug : Text; bannerId : ?Text; description : Text; startDate : Int; endDate : Int; isActive : Bool; displayOrder : Nat; createdAt : Int; updatedAt : Int };
  type Testimonial = { id : Nat; name : Text; city : Text; vehicle : Text; purchaseDate : Text; rating : Nat; content : Text; photoId : ?Text; isActive : Bool; displayOrder : Nat; createdAt : Int };

  type BlogCategory = { id : Nat; name : Text; slug : Text };
  type BlogPost = { id : Nat; title : Text; slug : Text; categoryId : Nat; author : Text; summary : Text; content : Text; coverId : ?Text; isActive : Bool; displayOrder : Nat; createdAt : Int; updatedAt : Int };
  type BlogComment = { id : Nat; postId : Nat; parentId : ?Nat; name : Text; email : Text; content : Text; level : Nat; isApproved : Bool; isDeleted : Bool; likeCount : Nat; createdAt : Int };
  type CommentLike = { id : Nat; commentId : Nat; userIdentifier : Text; createdAt : Int };
  type CommentReport = { id : Nat; commentId : Nat; reason : Text; createdAt : Int };

  // OldActor Lead (no vehicleContext)
  type OldLead = { id : Nat; name : Text; address : Text; phone : Text; email : Text; vehicle : Text; otr : ?Nat; dp : ?Nat; tenor : ?Nat; source : LeadSource; message : ?Text; createdAt : Int };
  // NewActor Lead (with vehicleContext)
  type Lead = { id : Nat; name : Text; address : Text; phone : Text; email : Text; vehicle : Text; otr : ?Nat; dp : ?Nat; tenor : ?Nat; source : LeadSource; message : ?Text; vehicleContext : ?Text; createdAt : Int };

  type LeadSource = { #simulasi; #kontak; #cta };

  type CreditSettings = { adminFee : Nat; interestRate : Float; insuranceRate : Float; provisionRate : Float; footnotes : [Text] };
  type CreditRequirement = { id : Nat; title : Text; items : [Text] };

  type LogoType = { #main; #navbarMmksi; #navbarFuso; #footer; #adminLogin; #favicon };
  type SocialPlatform = { #tiktok; #facebook; #youtube; #instagram; #twitter };
  type SiteSettings = { siteName : Text; phone : Text; whatsapp : Text; email : Text; address : Text; workingHours : Text; aboutTitle : Text; aboutDescription : Text; footerAbout : Text; runningText : Text };
  type SiteLogo = { id : Nat; logoType : LogoType; mediaId : ?Text };
  type HomepageSlider = { id : Nat; title : Text; subtitle : Text; mediaId : ?Text; displayOrder : Nat };
  type SocialLink = { id : Nat; platform : SocialPlatform; url : Text };
  type SalesProfile = { name : Text; photoId : ?Text };

  // OldActor HeroSettings (no promoHeroImageUrl)
  type OldHeroSettings = { heroVideoId : ?Text; mmksiCatalogHeroId : ?Text; fusoHeroId : ?Text; fusoLightDutyHeroId : ?Text; fusoMediumDutyHeroId : ?Text; fusoTractorHeadHeroId : ?Text };
  // NewActor HeroSettings (with promoHeroImageUrl)
  type HeroSettings = { heroVideoId : ?Text; mmksiCatalogHeroId : ?Text; fusoHeroId : ?Text; fusoLightDutyHeroId : ?Text; fusoMediumDutyHeroId : ?Text; fusoTractorHeadHeroId : ?Text; promoHeroImageUrl : ?Text };

  type SeoMeta = { id : Nat; entityType : Text; entityId : Nat; metaTitle : Text; metaDescription : Text; metaKeywords : Text; ogImageId : ?Text; canonicalUrl : Text };

  type AccessControlState = AccessControl.AccessControlState;

  type AnalyticsEventType = { #whatsapp_click; #form_submit };
  type Visitor = { id : Nat; page : Text; createdAt : Int };
  type AnalyticsEvent = { id : Nat; eventType : AnalyticsEventType; value : Text; createdAt : Int };

  type FusoSpecTab = { id : Nat; vehicleId : Nat; tabLabel : Text; tabIcon : Text; sortOrder : Nat; createdAt : Int; updatedAt : Int };
  type FusoSpecGroup = { id : Nat; tabId : Nat; groupLabel : Text; groupIcon : Text; isDefaultOpen : Bool; sortOrder : Nat; createdAt : Int; updatedAt : Int };
  type FusoSpecRow = { id : Nat; groupId : Nat; rowType : Text; sortOrder : Nat };
  type FusoSpecCell = { id : Nat; rowId : Nat; cellType : Text; cellContent : Text; isPrice : Bool; priceNote : Text; sortOrder : Nat };

  type VehicleSpecHeader = { id : Text; vehicleId : Text; title : Text; createdAt : Int; updatedAt : Int };
  type VehicleSpecColumn = { id : Text; headerId : Text; name : Text; sortOrder : Nat; createdAt : Int };
  type VehicleSpecTab = { id : Text; headerId : Text; name : Text; sortOrder : Nat; isDefaultOpen : Bool; createdAt : Int };
  type VehicleSpecRow = { id : Text; tabId : Text; rowLabel : Text; sortOrder : Nat; createdAt : Int };
  type VehicleSpecCell = { id : Text; rowId : Text; columnId : Text; value : Text; colspan : Nat; createdAt : Int };

  type OldActor = {
    accessControlState : AccessControlState;
    users : Map.Map<Nat, User>;
    var nextUserId : Nat;
    mediaAssets : Map.Map<Nat, MediaAsset>;
    var nextMediaId : Nat;
    mmksiProducts : Map.Map<Nat, MmksiProduct>;
    mmksiVariants : Map.Map<Nat, MmksiVariant>;
    mmksiColors : Map.Map<Nat, MmksiVariantColor>;
    mmksiSpecs : Map.Map<Nat, MmksiSpec>;
    mmksiFootnotes : Map.Map<Nat, MmksiFootnote>;
    mmksiFeatureImages : Map.Map<Nat, MmksiFeatureImage>;
    mmksiAfterSaleImages : Map.Map<Nat, MmksiAfterSaleImage>;
    mmksiVariantsByProduct : Map.Map<Nat, List.List<Nat>>;
    mmksiColorsByVariant : Map.Map<Nat, List.List<Nat>>;
    mmksiSpecsByProduct : Map.Map<Nat, List.List<Nat>>;
    mmksiFootnotesByProduct : Map.Map<Nat, List.List<Nat>>;
    var nextMmksiProductId : Nat;
    var nextMmksiVariantId : Nat;
    var nextMmksiColorId : Nat;
    var nextMmksiSpecId : Nat;
    var nextMmksiFootnoteId : Nat;
    var nextMmksiFeatureImageId : Nat;
    var nextMmksiAfterSaleImageId : Nat;
    fusoProducts : Map.Map<Nat, FusoProduct>;
    fusoImages : Map.Map<Nat, FusoImage>;
    fusoSpecs : Map.Map<Nat, FusoSpec>;
    fusoByCategory : Map.Map<Text, List.List<Nat>>;
    fusoImagesByProduct : Map.Map<Nat, List.List<Nat>>;
    var nextFusoProductId : Nat;
    var nextFusoImageId : Nat;
    var nextFusoSpecId : Nat;
    promos : Map.Map<Nat, Promo>;
    var nextPromoId : Nat;
    testimonials : Map.Map<Nat, Testimonial>;
    var nextTestimonialId : Nat;
    blogCategories : Map.Map<Nat, BlogCategory>;
    blogPosts : Map.Map<Nat, BlogPost>;
    blogComments : Map.Map<Nat, BlogComment>;
    commentLikes : Map.Map<Nat, CommentLike>;
    commentReports : Map.Map<Nat, CommentReport>;
    blogByCategory : Map.Map<Nat, List.List<Nat>>;
    commentsByPost : Map.Map<Nat, List.List<Nat>>;
    repliesByComment : Map.Map<Nat, List.List<Nat>>;
    var nextBlogCategoryId : Nat;
    var nextBlogPostId : Nat;
    var nextBlogCommentId : Nat;
    var nextCommentLikeId : Nat;
    var nextCommentReportId : Nat;
    leads : Map.Map<Nat, OldLead>;
    var nextLeadId : Nat;
    var creditSettings : CreditSettings;
    creditRequirements : Map.Map<Nat, CreditRequirement>;
    var nextCreditReqId : Nat;
    var siteSettings : SiteSettings;
    var salesProfile : SalesProfile;
    var heroSettings : OldHeroSettings;
    siteLogos : Map.Map<Nat, SiteLogo>;
    homepageSliders : Map.Map<Nat, HomepageSlider>;
    socialLinks : Map.Map<Nat, SocialLink>;
    var nextLogoId : Nat;
    var nextSliderId : Nat;
    var nextSocialLinkId : Nat;
    fusoSpecTabs : Map.Map<Nat, FusoSpecTab>;
    fusoSpecGroups : Map.Map<Nat, FusoSpecGroup>;
    fusoSpecRows : Map.Map<Nat, FusoSpecRow>;
    fusoSpecCells : Map.Map<Nat, FusoSpecCell>;
    fusoSpecTabsByVehicle : Map.Map<Nat, List.List<Nat>>;
    fusoSpecGroupsByTab : Map.Map<Nat, List.List<Nat>>;
    fusoSpecRowsByGroup : Map.Map<Nat, List.List<Nat>>;
    fusoSpecCellsByRow : Map.Map<Nat, List.List<Nat>>;
    var nextFusoSpecTabId : Nat;
    var nextFusoSpecGroupId : Nat;
    var nextFusoSpecRowId : Nat;
    var nextFusoSpecCellId : Nat;
    vehicleSpecHeaders : Map.Map<Text, VehicleSpecHeader>;
    vehicleSpecColumns : Map.Map<Text, VehicleSpecColumn>;
    vehicleSpecTabs : Map.Map<Text, VehicleSpecTab>;
    vehicleSpecRows : Map.Map<Text, VehicleSpecRow>;
    vehicleSpecCells : Map.Map<Text, VehicleSpecCell>;
    vehicleSpecHeadersByVehicle : Map.Map<Text, List.List<Text>>;
    vehicleSpecColumnsByHeader : Map.Map<Text, List.List<Text>>;
    vehicleSpecTabsByHeader : Map.Map<Text, List.List<Text>>;
    vehicleSpecRowsByTab : Map.Map<Text, List.List<Text>>;
    vehicleSpecCellsByRow : Map.Map<Text, List.List<Text>>;
    vehicleSpecCounter : { var val : Nat };
    seoMetas : Map.Map<Text, SeoMeta>;
    var nextSeoId : Nat;
    visitors : Map.Map<Nat, Visitor>;
    analyticsEvents : Map.Map<Nat, AnalyticsEvent>;
    var nextVisitorId : Nat;
    var nextEventId : Nat;
  };

  type NewActor = {
    accessControlState : AccessControlState;
    users : Map.Map<Nat, User>;
    var nextUserId : Nat;
    mediaAssets : Map.Map<Nat, MediaAsset>;
    var nextMediaId : Nat;
    mmksiProducts : Map.Map<Nat, MmksiProduct>;
    mmksiVariants : Map.Map<Nat, MmksiVariant>;
    mmksiColors : Map.Map<Nat, MmksiVariantColor>;
    mmksiSpecs : Map.Map<Nat, MmksiSpec>;
    mmksiFootnotes : Map.Map<Nat, MmksiFootnote>;
    mmksiFeatureImages : Map.Map<Nat, MmksiFeatureImage>;
    mmksiAfterSaleImages : Map.Map<Nat, MmksiAfterSaleImage>;
    mmksiVariantsByProduct : Map.Map<Nat, List.List<Nat>>;
    mmksiColorsByVariant : Map.Map<Nat, List.List<Nat>>;
    mmksiSpecsByProduct : Map.Map<Nat, List.List<Nat>>;
    mmksiFootnotesByProduct : Map.Map<Nat, List.List<Nat>>;
    var nextMmksiProductId : Nat;
    var nextMmksiVariantId : Nat;
    var nextMmksiColorId : Nat;
    var nextMmksiSpecId : Nat;
    var nextMmksiFootnoteId : Nat;
    var nextMmksiFeatureImageId : Nat;
    var nextMmksiAfterSaleImageId : Nat;
    fusoProducts : Map.Map<Nat, FusoProduct>;
    fusoImages : Map.Map<Nat, FusoImage>;
    fusoSpecs : Map.Map<Nat, FusoSpec>;
    fusoByCategory : Map.Map<Text, List.List<Nat>>;
    fusoImagesByProduct : Map.Map<Nat, List.List<Nat>>;
    var nextFusoProductId : Nat;
    var nextFusoImageId : Nat;
    var nextFusoSpecId : Nat;
    promos : Map.Map<Nat, Promo>;
    var nextPromoId : Nat;
    testimonials : Map.Map<Nat, Testimonial>;
    var nextTestimonialId : Nat;
    blogCategories : Map.Map<Nat, BlogCategory>;
    blogPosts : Map.Map<Nat, BlogPost>;
    blogComments : Map.Map<Nat, BlogComment>;
    commentLikes : Map.Map<Nat, CommentLike>;
    commentReports : Map.Map<Nat, CommentReport>;
    blogByCategory : Map.Map<Nat, List.List<Nat>>;
    commentsByPost : Map.Map<Nat, List.List<Nat>>;
    repliesByComment : Map.Map<Nat, List.List<Nat>>;
    var nextBlogCategoryId : Nat;
    var nextBlogPostId : Nat;
    var nextBlogCommentId : Nat;
    var nextCommentLikeId : Nat;
    var nextCommentReportId : Nat;
    leads : Map.Map<Nat, Lead>;
    var nextLeadId : Nat;
    var creditSettings : CreditSettings;
    creditRequirements : Map.Map<Nat, CreditRequirement>;
    var nextCreditReqId : Nat;
    var siteSettings : SiteSettings;
    var salesProfile : SalesProfile;
    var heroSettings : HeroSettings;
    siteLogos : Map.Map<Nat, SiteLogo>;
    homepageSliders : Map.Map<Nat, HomepageSlider>;
    socialLinks : Map.Map<Nat, SocialLink>;
    var nextLogoId : Nat;
    var nextSliderId : Nat;
    var nextSocialLinkId : Nat;
    fusoSpecTabs : Map.Map<Nat, FusoSpecTab>;
    fusoSpecGroups : Map.Map<Nat, FusoSpecGroup>;
    fusoSpecRows : Map.Map<Nat, FusoSpecRow>;
    fusoSpecCells : Map.Map<Nat, FusoSpecCell>;
    fusoSpecTabsByVehicle : Map.Map<Nat, List.List<Nat>>;
    fusoSpecGroupsByTab : Map.Map<Nat, List.List<Nat>>;
    fusoSpecRowsByGroup : Map.Map<Nat, List.List<Nat>>;
    fusoSpecCellsByRow : Map.Map<Nat, List.List<Nat>>;
    var nextFusoSpecTabId : Nat;
    var nextFusoSpecGroupId : Nat;
    var nextFusoSpecRowId : Nat;
    var nextFusoSpecCellId : Nat;
    vehicleSpecHeaders : Map.Map<Text, VehicleSpecHeader>;
    vehicleSpecColumns : Map.Map<Text, VehicleSpecColumn>;
    vehicleSpecTabs : Map.Map<Text, VehicleSpecTab>;
    vehicleSpecRows : Map.Map<Text, VehicleSpecRow>;
    vehicleSpecCells : Map.Map<Text, VehicleSpecCell>;
    vehicleSpecHeadersByVehicle : Map.Map<Text, List.List<Text>>;
    vehicleSpecColumnsByHeader : Map.Map<Text, List.List<Text>>;
    vehicleSpecTabsByHeader : Map.Map<Text, List.List<Text>>;
    vehicleSpecRowsByTab : Map.Map<Text, List.List<Text>>;
    vehicleSpecCellsByRow : Map.Map<Text, List.List<Text>>;
    vehicleSpecCounter : { var val : Nat };
    seoMetas : Map.Map<Text, SeoMeta>;
    var nextSeoId : Nat;
    visitors : Map.Map<Nat, Visitor>;
    analyticsEvents : Map.Map<Nat, AnalyticsEvent>;
    var nextVisitorId : Nat;
    var nextEventId : Nat;
  };

  public func migration(old : OldActor) : NewActor {
    // Migrate leads: add vehicleContext = null to each existing lead
    let migratedLeads = old.leads.map<Nat, OldLead, Lead>(
      func(_, l) {
        { l with vehicleContext = null : ?Text }
      }
    );
    {
      accessControlState = old.accessControlState;
      users = old.users;
      var nextUserId = old.nextUserId;
      mediaAssets = old.mediaAssets;
      var nextMediaId = old.nextMediaId;
      mmksiProducts = old.mmksiProducts;
      mmksiVariants = old.mmksiVariants;
      mmksiColors = old.mmksiColors;
      mmksiSpecs = old.mmksiSpecs;
      mmksiFootnotes = old.mmksiFootnotes;
      mmksiFeatureImages = old.mmksiFeatureImages;
      mmksiAfterSaleImages = old.mmksiAfterSaleImages;
      mmksiVariantsByProduct = old.mmksiVariantsByProduct;
      mmksiColorsByVariant = old.mmksiColorsByVariant;
      mmksiSpecsByProduct = old.mmksiSpecsByProduct;
      mmksiFootnotesByProduct = old.mmksiFootnotesByProduct;
      var nextMmksiProductId = old.nextMmksiProductId;
      var nextMmksiVariantId = old.nextMmksiVariantId;
      var nextMmksiColorId = old.nextMmksiColorId;
      var nextMmksiSpecId = old.nextMmksiSpecId;
      var nextMmksiFootnoteId = old.nextMmksiFootnoteId;
      var nextMmksiFeatureImageId = old.nextMmksiFeatureImageId;
      var nextMmksiAfterSaleImageId = old.nextMmksiAfterSaleImageId;
      fusoProducts = old.fusoProducts;
      fusoImages = old.fusoImages;
      fusoSpecs = old.fusoSpecs;
      fusoByCategory = old.fusoByCategory;
      fusoImagesByProduct = old.fusoImagesByProduct;
      var nextFusoProductId = old.nextFusoProductId;
      var nextFusoImageId = old.nextFusoImageId;
      var nextFusoSpecId = old.nextFusoSpecId;
      promos = old.promos;
      var nextPromoId = old.nextPromoId;
      testimonials = old.testimonials;
      var nextTestimonialId = old.nextTestimonialId;
      blogCategories = old.blogCategories;
      blogPosts = old.blogPosts;
      blogComments = old.blogComments;
      commentLikes = old.commentLikes;
      commentReports = old.commentReports;
      blogByCategory = old.blogByCategory;
      commentsByPost = old.commentsByPost;
      repliesByComment = old.repliesByComment;
      var nextBlogCategoryId = old.nextBlogCategoryId;
      var nextBlogPostId = old.nextBlogPostId;
      var nextBlogCommentId = old.nextBlogCommentId;
      var nextCommentLikeId = old.nextCommentLikeId;
      var nextCommentReportId = old.nextCommentReportId;
      leads = migratedLeads;
      var nextLeadId = old.nextLeadId;
      var creditSettings = old.creditSettings;
      creditRequirements = old.creditRequirements;
      var nextCreditReqId = old.nextCreditReqId;
      var siteSettings = old.siteSettings;
      var salesProfile = old.salesProfile;
      // Migrate heroSettings: add promoHeroImageUrl = null
      var heroSettings = { old.heroSettings with promoHeroImageUrl = null : ?Text };
      siteLogos = old.siteLogos;
      homepageSliders = old.homepageSliders;
      socialLinks = old.socialLinks;
      var nextLogoId = old.nextLogoId;
      var nextSliderId = old.nextSliderId;
      var nextSocialLinkId = old.nextSocialLinkId;
      fusoSpecTabs = old.fusoSpecTabs;
      fusoSpecGroups = old.fusoSpecGroups;
      fusoSpecRows = old.fusoSpecRows;
      fusoSpecCells = old.fusoSpecCells;
      fusoSpecTabsByVehicle = old.fusoSpecTabsByVehicle;
      fusoSpecGroupsByTab = old.fusoSpecGroupsByTab;
      fusoSpecRowsByGroup = old.fusoSpecRowsByGroup;
      fusoSpecCellsByRow = old.fusoSpecCellsByRow;
      var nextFusoSpecTabId = old.nextFusoSpecTabId;
      var nextFusoSpecGroupId = old.nextFusoSpecGroupId;
      var nextFusoSpecRowId = old.nextFusoSpecRowId;
      var nextFusoSpecCellId = old.nextFusoSpecCellId;
      vehicleSpecHeaders = old.vehicleSpecHeaders;
      vehicleSpecColumns = old.vehicleSpecColumns;
      vehicleSpecTabs = old.vehicleSpecTabs;
      vehicleSpecRows = old.vehicleSpecRows;
      vehicleSpecCells = old.vehicleSpecCells;
      vehicleSpecHeadersByVehicle = old.vehicleSpecHeadersByVehicle;
      vehicleSpecColumnsByHeader = old.vehicleSpecColumnsByHeader;
      vehicleSpecTabsByHeader = old.vehicleSpecTabsByHeader;
      vehicleSpecRowsByTab = old.vehicleSpecRowsByTab;
      vehicleSpecCellsByRow = old.vehicleSpecCellsByRow;
      vehicleSpecCounter = old.vehicleSpecCounter;
      seoMetas = old.seoMetas;
      var nextSeoId = old.nextSeoId;
      visitors = old.visitors;
      analyticsEvents = old.analyticsEvents;
      var nextVisitorId = old.nextVisitorId;
      var nextEventId = old.nextEventId;
    };
  };
};
