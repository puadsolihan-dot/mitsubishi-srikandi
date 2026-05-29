// SEO domain types
module {
  public type SeoMeta = {
    id : Nat;
    entityType : Text;
    entityId : Nat;
    metaTitle : Text;
    metaDescription : Text;
    metaKeywords : Text;
    ogImageId : ?Text;
    canonicalUrl : Text;
  };
};
