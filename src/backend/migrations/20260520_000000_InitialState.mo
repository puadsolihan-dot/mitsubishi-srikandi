// Initial state migration for Mitsubishi Dealer CMS
// Introduces all stable fields for the first time
import Map "mo:core/Map";
import List "mo:core/List";
import AccessControl "mo:caffeineai-authorization/access-control";

module {
  type OldActor = {};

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

  type LeadSource = { #simulasi; #kontak; #cta };
  type Lead = { id : Nat; name : Text; address : Text; phone : Text; email : Text; vehicle : Text; otr : ?Nat; dp : ?Nat; tenor : ?Nat; source : LeadSource; message : ?Text; createdAt : Int };

  type CreditSettings = { adminFee : Nat; interestRate : Float; insuranceRate : Float; provisionRate : Float; footnotes : [Text] };
  type CreditRequirement = { id : Nat; title : Text; items : [Text] };

  type LogoType = { #main; #navbarMmksi; #navbarFuso; #footer; #adminLogin; #favicon };
  type SocialPlatform = { #tiktok; #facebook; #youtube; #instagram; #twitter };
  type SiteSettings = { siteName : Text; phone : Text; whatsapp : Text; email : Text; address : Text; workingHours : Text; aboutTitle : Text; aboutDescription : Text; footerAbout : Text; runningText : Text };
  type SiteLogo = { id : Nat; logoType : LogoType; mediaId : ?Text };
  type HomepageSlider = { id : Nat; title : Text; subtitle : Text; mediaId : ?Text; displayOrder : Nat };
  type SocialLink = { id : Nat; platform : SocialPlatform; url : Text };
  type SalesProfile = { name : Text; photoId : ?Text };
  type HeroSettings = { heroVideoId : ?Text; mmksiCatalogHeroId : ?Text; fusoHeroId : ?Text; fusoLightDutyHeroId : ?Text; fusoMediumDutyHeroId : ?Text; fusoTractorHeadHeroId : ?Text };

  type SeoMeta = { id : Nat; entityType : Text; entityId : Nat; metaTitle : Text; metaDescription : Text; metaKeywords : Text; ogImageId : ?Text; canonicalUrl : Text };

  type AccessControlState = AccessControl.AccessControlState;

  type AnalyticsEventType = { #whatsapp_click; #form_submit };
  type Visitor = { id : Nat; page : Text; createdAt : Int };
  type AnalyticsEvent = { id : Nat; eventType : AnalyticsEventType; value : Text; createdAt : Int };

  type NewActor = {
    // AccessControl (caffeineai-authorization)
    accessControlState : AccessControlState;
    // Users
    users : Map.Map<Nat, User>;
    var nextUserId : Nat;
    // Media
    mediaAssets : Map.Map<Nat, MediaAsset>;
    var nextMediaId : Nat;
    // MMKSI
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
    // Fuso
    fusoProducts : Map.Map<Nat, FusoProduct>;
    fusoImages : Map.Map<Nat, FusoImage>;
    fusoSpecs : Map.Map<Nat, FusoSpec>;
    fusoByCategory : Map.Map<Text, List.List<Nat>>;
    fusoImagesByProduct : Map.Map<Nat, List.List<Nat>>;
    var nextFusoProductId : Nat;
    var nextFusoImageId : Nat;
    var nextFusoSpecId : Nat;
    // Promo
    promos : Map.Map<Nat, Promo>;
    var nextPromoId : Nat;
    // Testimonials
    testimonials : Map.Map<Nat, Testimonial>;
    var nextTestimonialId : Nat;
    // Blog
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
    // Leads
    leads : Map.Map<Nat, Lead>;
    var nextLeadId : Nat;
    // Credit
    var creditSettings : CreditSettings;
    creditRequirements : Map.Map<Nat, CreditRequirement>;
    var nextCreditReqId : Nat;
    // Settings
    var siteSettings : SiteSettings;
    var salesProfile : SalesProfile;
    var heroSettings : HeroSettings;
    siteLogos : Map.Map<Nat, SiteLogo>;
    homepageSliders : Map.Map<Nat, HomepageSlider>;
    socialLinks : Map.Map<Nat, SocialLink>;
    var nextLogoId : Nat;
    var nextSliderId : Nat;
    var nextSocialLinkId : Nat;
    // SEO
    seoMetas : Map.Map<Text, SeoMeta>;
    var nextSeoId : Nat;
    // Analytics
    visitors : Map.Map<Nat, Visitor>;
    analyticsEvents : Map.Map<Nat, AnalyticsEvent>;
    var nextVisitorId : Nat;
    var nextEventId : Nat;
  };

  public func migration(_ : OldActor) : NewActor {
    {
      accessControlState = AccessControl.initState();
      users = Map.empty<Nat, User>();
      var nextUserId = 1;
      mediaAssets = Map.empty<Nat, MediaAsset>();
      var nextMediaId = 1;
      mmksiProducts = Map.empty<Nat, MmksiProduct>();
      mmksiVariants = Map.empty<Nat, MmksiVariant>();
      mmksiColors = Map.empty<Nat, MmksiVariantColor>();
      mmksiSpecs = Map.empty<Nat, MmksiSpec>();
      mmksiFootnotes = Map.empty<Nat, MmksiFootnote>();
      mmksiFeatureImages = Map.empty<Nat, MmksiFeatureImage>();
      mmksiAfterSaleImages = Map.empty<Nat, MmksiAfterSaleImage>();
      mmksiVariantsByProduct = Map.empty<Nat, List.List<Nat>>();
      mmksiColorsByVariant = Map.empty<Nat, List.List<Nat>>();
      mmksiSpecsByProduct = Map.empty<Nat, List.List<Nat>>();
      mmksiFootnotesByProduct = Map.empty<Nat, List.List<Nat>>();
      var nextMmksiProductId = 1;
      var nextMmksiVariantId = 1;
      var nextMmksiColorId = 1;
      var nextMmksiSpecId = 1;
      var nextMmksiFootnoteId = 1;
      var nextMmksiFeatureImageId = 1;
      var nextMmksiAfterSaleImageId = 1;
      fusoProducts = Map.empty<Nat, FusoProduct>();
      fusoImages = Map.empty<Nat, FusoImage>();
      fusoSpecs = Map.empty<Nat, FusoSpec>();
      fusoByCategory = Map.empty<Text, List.List<Nat>>();
      fusoImagesByProduct = Map.empty<Nat, List.List<Nat>>();
      var nextFusoProductId = 1;
      var nextFusoImageId = 1;
      var nextFusoSpecId = 1;
      promos = Map.empty<Nat, Promo>();
      var nextPromoId = 1;
      testimonials = Map.empty<Nat, Testimonial>();
      var nextTestimonialId = 1;
      blogCategories = Map.empty<Nat, BlogCategory>();
      blogPosts = Map.empty<Nat, BlogPost>();
      blogComments = Map.empty<Nat, BlogComment>();
      commentLikes = Map.empty<Nat, CommentLike>();
      commentReports = Map.empty<Nat, CommentReport>();
      blogByCategory = Map.empty<Nat, List.List<Nat>>();
      commentsByPost = Map.empty<Nat, List.List<Nat>>();
      repliesByComment = Map.empty<Nat, List.List<Nat>>();
      var nextBlogCategoryId = 1;
      var nextBlogPostId = 1;
      var nextBlogCommentId = 1;
      var nextCommentLikeId = 1;
      var nextCommentReportId = 1;
      leads = Map.empty<Nat, Lead>();
      var nextLeadId = 1;
      var creditSettings = { adminFee = 0; interestRate = 0.0; insuranceRate = 0.0; provisionRate = 0.0; footnotes = [] };
      creditRequirements = Map.empty<Nat, CreditRequirement>();
      var nextCreditReqId = 1;
      var siteSettings = {
        siteName = "Mitsubishi Srikandi Subang";
        phone = "0852-1234-0778";
        whatsapp = "6285212340778";
        email = "fuadmitsubishi2025@gmail.com";
        address = "Jl. Otto Iskandardinata No. 314 Sukamelang, Subang Jawa Barat 41211";
        workingHours = "Senin - Sabtu, 08.00 - 16.00";
        aboutTitle = "Tentang Mitsubishi Srikandi Subang";
        aboutDescription = "";
        footerAbout = "";
        runningText = "";
      };
      var salesProfile = { name = "Fuad"; photoId = null };
      var heroSettings = { heroVideoId = null; mmksiCatalogHeroId = null; fusoHeroId = null; fusoLightDutyHeroId = null; fusoMediumDutyHeroId = null; fusoTractorHeadHeroId = null };
      siteLogos = Map.empty<Nat, SiteLogo>();
      homepageSliders = Map.empty<Nat, HomepageSlider>();
      socialLinks = Map.empty<Nat, SocialLink>();
      var nextLogoId = 1;
      var nextSliderId = 1;
      var nextSocialLinkId = 1;
      seoMetas = Map.empty<Text, SeoMeta>();
      var nextSeoId = 1;
      visitors = Map.empty<Nat, Visitor>();
      analyticsEvents = Map.empty<Nat, AnalyticsEvent>();
      var nextVisitorId = 1;
      var nextEventId = 1;
    };
  };
};
