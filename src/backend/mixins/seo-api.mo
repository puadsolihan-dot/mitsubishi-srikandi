// SEO public API mixin
import Map "mo:core/Map";
import AccessControl "mo:caffeineai-authorization/access-control";
import Runtime "mo:core/Runtime";
import SeoLib "../lib/seo";
import Types "../types/seo";

mixin (
  accessControlState : AccessControl.AccessControlState,
  seoMetas : Map.Map<Text, Types.SeoMeta>,
  seoState : { var nextSeoId : Nat },
) {
  public shared ({ caller }) func setSeoMeta(
    entityType : Text, entityId : Nat, metaTitle : Text, metaDescription : Text,
    metaKeywords : Text, ogImageId : ?Text, canonicalUrl : Text,
  ) : async Types.SeoMeta {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    let nextId = { var val = seoState.nextSeoId };
    let result = SeoLib.setSeoMeta(seoMetas, nextId, entityType, entityId, metaTitle, metaDescription, metaKeywords, ogImageId, canonicalUrl);
    seoState.nextSeoId := nextId.val;
    result;
  };

  public query func getSeoMeta(entityType : Text, entityId : Nat) : async ?Types.SeoMeta {
    SeoLib.getSeoMeta(seoMetas, entityType, entityId);
  };
};
