// MMKSI products public API mixin
import Map "mo:core/Map";
import List "mo:core/List";
import AccessControl "mo:caffeineai-authorization/access-control";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import MmksiLib "../lib/mmksi";
import Types "../types/mmksi";

mixin (
  accessControlState : AccessControl.AccessControlState,
  mmksiProducts : Map.Map<Nat, Types.MmksiProduct>,
  mmksiVariants : Map.Map<Nat, Types.MmksiVariant>,
  mmksiColors : Map.Map<Nat, Types.MmksiVariantColor>,
  mmksiSpecs : Map.Map<Nat, Types.MmksiSpec>,
  mmksiFootnotes : Map.Map<Nat, Types.MmksiFootnote>,
  mmksiFeatureImages : Map.Map<Nat, Types.MmksiFeatureImage>,
  mmksiAfterSaleImages : Map.Map<Nat, Types.MmksiAfterSaleImage>,
  mmksiVariantsByProduct : Map.Map<Nat, List.List<Nat>>,
  mmksiColorsByVariant : Map.Map<Nat, List.List<Nat>>,
  mmksiSpecsByProduct : Map.Map<Nat, List.List<Nat>>,
  mmksiFootnotesByProduct : Map.Map<Nat, List.List<Nat>>,
  mmksiState : { var nextProductId : Nat; var nextVariantId : Nat; var nextColorId : Nat; var nextSpecId : Nat; var nextFootnoteId : Nat; var nextFeatureImageId : Nat; var nextAfterSaleImageId : Nat },
) {
  // Products
  public shared ({ caller }) func addMmksiProduct(
    name : Text, slug : Text, category : Types.MmksiCategory, description : Text,
    heroType : Types.HeroType, heroMediaId : ?Text, titleImageId : ?Text, brochureId : ?Text,
    isActive : Bool, displayOrder : Nat,
  ) : async Types.MmksiProduct {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    let nextId = { var val = mmksiState.nextProductId };
    let result = MmksiLib.addProduct(mmksiProducts, nextId, name, slug, category, description, heroType, heroMediaId, titleImageId, brochureId, isActive, displayOrder, Time.now());
    mmksiState.nextProductId := nextId.val;
    result;
  };

  public query func getMmksiProduct(id : Nat) : async ?Types.MmksiProduct {
    MmksiLib.getProduct(mmksiProducts, id);
  };

  public query func getMmksiProductBySlug(slug : Text) : async ?Types.MmksiProduct {
    MmksiLib.getProductBySlug(mmksiProducts, slug);
  };

  public query func listMmksiProducts() : async [Types.MmksiProduct] {
    MmksiLib.listProducts(mmksiProducts);
  };

  public shared ({ caller }) func updateMmksiProduct(
    id : Nat, name : Text, slug : Text, category : Types.MmksiCategory, description : Text,
    heroType : Types.HeroType, heroMediaId : ?Text, titleImageId : ?Text, brochureId : ?Text,
    isActive : Bool, displayOrder : Nat,
  ) : async ?Types.MmksiProduct {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    MmksiLib.updateProduct(mmksiProducts, id, name, slug, category, description, heroType, heroMediaId, titleImageId, brochureId, isActive, displayOrder, Time.now());
  };

  public shared ({ caller }) func deleteMmksiProduct(id : Nat) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    MmksiLib.deleteProduct(mmksiProducts, id);
  };

  public shared ({ caller }) func reorderMmksiProducts(orderedIds : [Nat]) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    MmksiLib.reorderProducts(mmksiProducts, orderedIds);
  };

  // Variants
  public shared ({ caller }) func addMmksiVariant(
    productId : Nat, name : Text, isPremium : Bool, thumbnailId : ?Text, price : Nat, displayOrder : Nat,
  ) : async Types.MmksiVariant {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    let nextId = { var val = mmksiState.nextVariantId };
    let result = MmksiLib.addVariant(mmksiVariants, mmksiVariantsByProduct, nextId, productId, name, isPremium, thumbnailId, price, displayOrder);
    mmksiState.nextVariantId := nextId.val;
    result;
  };

  public query func getMmksiVariant(id : Nat) : async ?Types.MmksiVariant {
    MmksiLib.getVariant(mmksiVariants, id);
  };

  public query func listMmksiVariantsByProduct(productId : Nat) : async [Types.MmksiVariant] {
    MmksiLib.listVariantsByProduct(mmksiVariants, mmksiVariantsByProduct, productId);
  };

  public shared ({ caller }) func updateMmksiVariant(
    id : Nat, name : Text, isPremium : Bool, thumbnailId : ?Text, price : Nat, displayOrder : Nat,
  ) : async ?Types.MmksiVariant {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    MmksiLib.updateVariant(mmksiVariants, id, name, isPremium, thumbnailId, price, displayOrder);
  };

  public shared ({ caller }) func deleteMmksiVariant(id : Nat) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    MmksiLib.deleteVariant(mmksiVariants, mmksiVariantsByProduct, id);
  };

  // Colors
  public shared ({ caller }) func addMmksiVariantColor(
    variantId : Nat, colorName : Text, price : Nat, swatchImageId : ?Text, carImageId : ?Text,
  ) : async Types.MmksiVariantColor {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    let nextId = { var val = mmksiState.nextColorId };
    let result = MmksiLib.addVariantColor(mmksiColors, mmksiColorsByVariant, nextId, variantId, colorName, price, swatchImageId, carImageId);
    mmksiState.nextColorId := nextId.val;
    result;
  };

  public query func listMmksiColorsByVariant(variantId : Nat) : async [Types.MmksiVariantColor] {
    MmksiLib.listColorsByVariant(mmksiColors, mmksiColorsByVariant, variantId);
  };

  public shared ({ caller }) func updateMmksiVariantColor(
    id : Nat, colorName : Text, price : Nat, swatchImageId : ?Text, carImageId : ?Text,
  ) : async ?Types.MmksiVariantColor {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    MmksiLib.updateVariantColor(mmksiColors, id, colorName, price, swatchImageId, carImageId);
  };

  public shared ({ caller }) func deleteMmksiVariantColor(id : Nat) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    MmksiLib.deleteVariantColor(mmksiColors, mmksiColorsByVariant, id);
  };

  // Specs
  public shared ({ caller }) func addMmksiSpec(
    productId : Nat, specKey : Text, specValue : Text, displayOrder : Nat,
  ) : async Types.MmksiSpec {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    let nextId = { var val = mmksiState.nextSpecId };
    let result = MmksiLib.addSpec(mmksiSpecs, mmksiSpecsByProduct, nextId, productId, specKey, specValue, displayOrder);
    mmksiState.nextSpecId := nextId.val;
    result;
  };

  public query func listMmksiSpecsByProduct(productId : Nat) : async [Types.MmksiSpec] {
    MmksiLib.listSpecsByProduct(mmksiSpecs, mmksiSpecsByProduct, productId);
  };

  public shared ({ caller }) func deleteMmksiSpec(id : Nat) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    MmksiLib.deleteSpec(mmksiSpecs, mmksiSpecsByProduct, id);
  };

  // Footnotes
  public shared ({ caller }) func addMmksiFootnote(
    productId : Nat, note : Text, displayOrder : Nat,
  ) : async Types.MmksiFootnote {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    let nextId = { var val = mmksiState.nextFootnoteId };
    let result = MmksiLib.addFootnote(mmksiFootnotes, mmksiFootnotesByProduct, nextId, productId, note, displayOrder);
    mmksiState.nextFootnoteId := nextId.val;
    result;
  };

  public query func listMmksiFootnotesByProduct(productId : Nat) : async [Types.MmksiFootnote] {
    MmksiLib.listFootnotesByProduct(mmksiFootnotes, mmksiFootnotesByProduct, productId);
  };

  public shared ({ caller }) func deleteMmksiFootnote(id : Nat) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    MmksiLib.deleteFootnote(mmksiFootnotes, mmksiFootnotesByProduct, id);
  };

  // Feature Images
  public shared ({ caller }) func addMmksiFeatureImage(
    productId : Nat, imageId : ?Text, title : Text, description : Text, displayOrder : Nat,
  ) : async Types.MmksiFeatureImage {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    let nextId = { var val = mmksiState.nextFeatureImageId };
    let result = MmksiLib.addFeatureImage(mmksiFeatureImages, nextId, productId, imageId, title, description, displayOrder);
    mmksiState.nextFeatureImageId := nextId.val;
    result;
  };

  public query func listMmksiFeatureImagesByProduct(productId : Nat) : async [Types.MmksiFeatureImage] {
    MmksiLib.listFeatureImagesByProduct(mmksiFeatureImages, productId);
  };

  public shared ({ caller }) func deleteMmksiFeatureImage(id : Nat) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    MmksiLib.deleteFeatureImage(mmksiFeatureImages, id);
  };

  // After Sale Images
  public shared ({ caller }) func setMmksiAfterSaleImage(
    productId : Nat, imageId : ?Text, slot : Nat,
  ) : async Types.MmksiAfterSaleImage {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    let nextId = { var val = mmksiState.nextAfterSaleImageId };
    let result = MmksiLib.setAfterSaleImage(mmksiAfterSaleImages, nextId, productId, imageId, slot);
    mmksiState.nextAfterSaleImageId := nextId.val;
    result;
  };

  public query func listMmksiAfterSaleImagesByProduct(productId : Nat) : async [Types.MmksiAfterSaleImage] {
    MmksiLib.listAfterSaleImagesByProduct(mmksiAfterSaleImages, productId);
  };
};
