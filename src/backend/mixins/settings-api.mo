// Site settings public API mixin
import Map "mo:core/Map";
import AccessControl "mo:caffeineai-authorization/access-control";
import Runtime "mo:core/Runtime";
import SettingsLib "../lib/settings";
import Types "../types/settings";

mixin (
  accessControlState : AccessControl.AccessControlState,
  settingsState : { var siteSettings : Types.SiteSettings; var salesProfile : Types.SalesProfile; var heroSettings : Types.HeroSettings },
  siteLogos : Map.Map<Nat, Types.SiteLogo>,
  homepageSliders : Map.Map<Nat, Types.HomepageSlider>,
  socialLinks : Map.Map<Nat, Types.SocialLink>,
  settingsIds : { var nextLogoId : Nat; var nextSliderId : Nat; var nextSocialLinkId : Nat },
) {
  public query func getSiteSettings() : async Types.SiteSettings {
    SettingsLib.getSiteSettings(settingsState);
  };

  public shared ({ caller }) func updateSiteSettings(updated : Types.SiteSettings) : async Types.SiteSettings {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    SettingsLib.updateSiteSettings(settingsState, updated);
  };

  public query func getSalesProfile() : async Types.SalesProfile {
    SettingsLib.getSalesProfile(settingsState);
  };

  public shared ({ caller }) func updateSalesProfile(name : Text, photoId : ?Text) : async Types.SalesProfile {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    SettingsLib.updateSalesProfile(settingsState, name, photoId);
  };

  public query func getHeroSettings() : async Types.HeroSettings {
    SettingsLib.getHeroSettings(settingsState);
  };

  public shared ({ caller }) func updateHeroSettings(updated : Types.HeroSettings) : async Types.HeroSettings {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    SettingsLib.updateHeroSettings(settingsState, updated);
  };

  public shared ({ caller }) func setLogo(logoType : Types.LogoType, mediaId : ?Text) : async Types.SiteLogo {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    let nextId = { var val = settingsIds.nextLogoId };
    let result = SettingsLib.setLogo(siteLogos, nextId, logoType, mediaId);
    settingsIds.nextLogoId := nextId.val;
    result;
  };

  public query func getLogo(logoType : Types.LogoType) : async ?Types.SiteLogo {
    SettingsLib.getLogo(siteLogos, logoType);
  };

  public query func listLogos() : async [Types.SiteLogo] {
    SettingsLib.listLogos(siteLogos);
  };

  public shared ({ caller }) func addHomepageSlider(
    title : Text, subtitle : Text, mediaId : ?Text, displayOrder : Nat,
  ) : async Types.HomepageSlider {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    let nextId = { var val = settingsIds.nextSliderId };
    let result = SettingsLib.addSlider(homepageSliders, nextId, title, subtitle, mediaId, displayOrder);
    settingsIds.nextSliderId := nextId.val;
    result;
  };

  public query func listHomepageSliders() : async [Types.HomepageSlider] {
    SettingsLib.listSliders(homepageSliders);
  };

  public shared ({ caller }) func updateHomepageSlider(
    id : Nat, title : Text, subtitle : Text, mediaId : ?Text, displayOrder : Nat,
  ) : async ?Types.HomepageSlider {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    SettingsLib.updateSlider(homepageSliders, id, title, subtitle, mediaId, displayOrder);
  };

  public shared ({ caller }) func deleteHomepageSlider(id : Nat) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    SettingsLib.deleteSlider(homepageSliders, id);
  };

  public shared ({ caller }) func setSocialLink(platform : Types.SocialPlatform, url : Text) : async Types.SocialLink {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    let nextId = { var val = settingsIds.nextSocialLinkId };
    let result = SettingsLib.setSocialLink(socialLinks, nextId, platform, url);
    settingsIds.nextSocialLinkId := nextId.val;
    result;
  };

  public query func listSocialLinks() : async [Types.SocialLink] {
    SettingsLib.listSocialLinks(socialLinks);
  };
};
