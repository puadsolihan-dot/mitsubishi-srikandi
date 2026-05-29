// Site settings domain logic
import Map "mo:core/Map";
import Types "../types/settings";

module {
  public func getSiteSettings(state : { var siteSettings : Types.SiteSettings }) : Types.SiteSettings {
    state.siteSettings;
  };

  public func updateSiteSettings(
    state : { var siteSettings : Types.SiteSettings },
    updated : Types.SiteSettings,
  ) : Types.SiteSettings {
    state.siteSettings := updated;
    updated;
  };

  public func getSalesProfile(state : { var salesProfile : Types.SalesProfile }) : Types.SalesProfile {
    state.salesProfile;
  };

  public func updateSalesProfile(
    state : { var salesProfile : Types.SalesProfile },
    name : Text,
    photoId : ?Text,
  ) : Types.SalesProfile {
    let updated : Types.SalesProfile = { name; photoId };
    state.salesProfile := updated;
    updated;
  };

  public func getHeroSettings(state : { var heroSettings : Types.HeroSettings }) : Types.HeroSettings {
    state.heroSettings;
  };

  public func updateHeroSettings(
    state : { var heroSettings : Types.HeroSettings },
    updated : Types.HeroSettings,
  ) : Types.HeroSettings {
    state.heroSettings := updated;
    updated;
  };

  // --- Logos ---
  public func setLogo(
    logos : Map.Map<Nat, Types.SiteLogo>,
    nextId : { var val : Nat },
    logoType : Types.LogoType,
    mediaId : ?Text,
  ) : Types.SiteLogo {
    // Upsert by logoType — find existing entry for this type
    var existingId : ?Nat = null;
    for ((k, v) in logos.entries()) {
      if (v.logoType == logoType) { existingId := ?k };
    };
    let id = switch (existingId) {
      case (?eid) eid;
      case null { let i = nextId.val; nextId.val += 1; i };
    };
    let logo : Types.SiteLogo = { id; logoType; mediaId };
    logos.add(id, logo);
    logo;
  };

  public func getLogo(logos : Map.Map<Nat, Types.SiteLogo>, logoType : Types.LogoType) : ?Types.SiteLogo {
    logos.values().find(func(l) { l.logoType == logoType });
  };

  public func listLogos(logos : Map.Map<Nat, Types.SiteLogo>) : [Types.SiteLogo] {
    logos.values().toArray();
  };

  // --- Sliders ---
  public func addSlider(
    sliders : Map.Map<Nat, Types.HomepageSlider>,
    nextId : { var val : Nat },
    title : Text,
    subtitle : Text,
    mediaId : ?Text,
    displayOrder : Nat,
  ) : Types.HomepageSlider {
    let id = nextId.val;
    nextId.val += 1;
    let slider : Types.HomepageSlider = { id; title; subtitle; mediaId; displayOrder };
    sliders.add(id, slider);
    slider;
  };

  public func listSliders(sliders : Map.Map<Nat, Types.HomepageSlider>) : [Types.HomepageSlider] {
    sliders.values().toArray();
  };

  public func updateSlider(
    sliders : Map.Map<Nat, Types.HomepageSlider>,
    id : Nat,
    title : Text,
    subtitle : Text,
    mediaId : ?Text,
    displayOrder : Nat,
  ) : ?Types.HomepageSlider {
    switch (sliders.get(id)) {
      case null null;
      case (?existing) {
        let updated = { existing with title; subtitle; mediaId; displayOrder };
        sliders.add(id, updated);
        ?updated;
      };
    };
  };

  public func deleteSlider(sliders : Map.Map<Nat, Types.HomepageSlider>, id : Nat) : Bool {
    switch (sliders.get(id)) {
      case null false;
      case _ { sliders.remove(id); true };
    };
  };

  // --- Social Links ---
  public func setSocialLink(
    links : Map.Map<Nat, Types.SocialLink>,
    nextId : { var val : Nat },
    platform : Types.SocialPlatform,
    url : Text,
  ) : Types.SocialLink {
    // Upsert by platform
    var existingId : ?Nat = null;
    for ((k, v) in links.entries()) {
      if (v.platform == platform) { existingId := ?k };
    };
    let id = switch (existingId) {
      case (?eid) eid;
      case null { let i = nextId.val; nextId.val += 1; i };
    };
    let link : Types.SocialLink = { id; platform; url };
    links.add(id, link);
    link;
  };

  public func listSocialLinks(links : Map.Map<Nat, Types.SocialLink>) : [Types.SocialLink] {
    links.values().toArray();
  };
};
