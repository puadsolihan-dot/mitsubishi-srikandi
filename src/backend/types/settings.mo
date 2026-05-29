// Site settings domain types
module {
  public type LogoType = {
    #main;
    #navbarMmksi;
    #navbarFuso;
    #footer;
    #adminLogin;
    #favicon;
  };

  public type SocialPlatform = {
    #tiktok;
    #facebook;
    #youtube;
    #instagram;
    #twitter;
  };

  public type SiteSettings = {
    siteName : Text;
    phone : Text;
    whatsapp : Text;
    email : Text;
    address : Text;
    workingHours : Text;
    aboutTitle : Text;
    aboutDescription : Text;
    footerAbout : Text;
    runningText : Text;
  };

  public type SiteLogo = {
    id : Nat;
    logoType : LogoType;
    mediaId : ?Text;
  };

  public type HomepageSlider = {
    id : Nat;
    title : Text;
    subtitle : Text;
    mediaId : ?Text;
    displayOrder : Nat;
  };

  public type SocialLink = {
    id : Nat;
    platform : SocialPlatform;
    url : Text;
  };

  public type SalesProfile = {
    name : Text;
    photoId : ?Text;
  };

  public type HeroSettings = {
    heroVideoId : ?Text;
    mmksiCatalogHeroId : ?Text;
    fusoHeroId : ?Text;
    fusoLightDutyHeroId : ?Text;
    fusoMediumDutyHeroId : ?Text;
    fusoTractorHeadHeroId : ?Text;
    promoHeroImageUrl : ?Text; // Hero image URL for promo catalog page
  };
};
