// SEO domain logic
import Map "mo:core/Map";
import Types "../types/seo";
import Nat "mo:core/Nat";

module {
  public func setSeoMeta(
    seoMetas : Map.Map<Text, Types.SeoMeta>,
    nextId : { var val : Nat },
    entityType : Text,
    entityId : Nat,
    metaTitle : Text,
    metaDescription : Text,
    metaKeywords : Text,
    ogImageId : ?Text,
    canonicalUrl : Text,
  ) : Types.SeoMeta {
    let key = entityType # "-" # entityId.toText();
    let id = switch (seoMetas.get(key)) {
      case (?existing) existing.id;
      case null { let i = nextId.val; nextId.val += 1; i };
    };
    let meta : Types.SeoMeta = { id; entityType; entityId; metaTitle; metaDescription; metaKeywords; ogImageId; canonicalUrl };
    seoMetas.add(key, meta);
    meta;
  };

  public func getSeoMeta(seoMetas : Map.Map<Text, Types.SeoMeta>, entityType : Text, entityId : Nat) : ?Types.SeoMeta {
    let key = entityType # "-" # entityId.toText();
    seoMetas.get(key);
  };
};
