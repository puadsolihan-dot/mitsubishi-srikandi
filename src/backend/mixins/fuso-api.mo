// Fuso products public API mixin
import Map "mo:core/Map";
import List "mo:core/List";
import AccessControl "mo:caffeineai-authorization/access-control";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import FusoLib "../lib/fuso";
import Types "../types/fuso";

mixin (
  accessControlState : AccessControl.AccessControlState,
  fusoProducts : Map.Map<Nat, Types.FusoProduct>,
  fusoImages : Map.Map<Nat, Types.FusoImage>,
  fusoSpecs : Map.Map<Nat, Types.FusoSpec>,
  fusoByCategory : Map.Map<Text, List.List<Nat>>,
  fusoImagesByProduct : Map.Map<Nat, List.List<Nat>>,
  fusoState : { var nextFusoProductId : Nat; var nextFusoImageId : Nat; var nextFusoSpecId : Nat },
) {
  public shared ({ caller }) func addFusoProduct(
    name : Text, slug : Text, category : Types.FusoCategory, subcategory : Text,
    priceChassisMin : ?Nat, description : Text, heroImageId : ?Text,
    mainImageId : ?Text, brochureId : ?Text, isActive : Bool, displayOrder : Nat,
  ) : async Types.FusoProduct {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    let nextId = { var val = fusoState.nextFusoProductId };
    let result = FusoLib.addProduct(fusoProducts, nextId, name, slug, category, subcategory, priceChassisMin, description, heroImageId, mainImageId, brochureId, isActive, displayOrder, Time.now());
    fusoState.nextFusoProductId := nextId.val;
    // Update category index
    let catKey = FusoLib.categoryKey(category);
    let catList = switch (fusoByCategory.get(catKey)) {
      case (?l) l;
      case null { let l = List.empty<Nat>(); fusoByCategory.add(catKey, l); l };
    };
    catList.add(result.id);
    result;
  };

  public query func getFusoProduct(id : Nat) : async ?Types.FusoProduct {
    FusoLib.getProduct(fusoProducts, id);
  };

  public query func getFusoProductBySlug(slug : Text) : async ?Types.FusoProduct {
    FusoLib.getProductBySlug(fusoProducts, slug);
  };

  public query func listFusoProducts() : async [Types.FusoProduct] {
    FusoLib.listProducts(fusoProducts);
  };

  public query func listFusoProductsByCategory(category : Types.FusoCategory) : async [Types.FusoProduct] {
    FusoLib.listProductsByCategory(fusoProducts, fusoByCategory, category);
  };

  public shared ({ caller }) func updateFusoProduct(
    id : Nat, name : Text, slug : Text, category : Types.FusoCategory, subcategory : Text,
    priceChassisMin : ?Nat, description : Text, heroImageId : ?Text,
    mainImageId : ?Text, brochureId : ?Text, isActive : Bool, displayOrder : Nat,
  ) : async ?Types.FusoProduct {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    FusoLib.updateProduct(fusoProducts, id, name, slug, category, subcategory, priceChassisMin, description, heroImageId, mainImageId, brochureId, isActive, displayOrder, Time.now());
  };

  public shared ({ caller }) func deleteFusoProduct(id : Nat) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    FusoLib.deleteProduct(fusoProducts, id);
  };

  public shared ({ caller }) func reorderFusoProducts(orderedIds : [Nat]) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    FusoLib.reorderProducts(fusoProducts, orderedIds);
  };

  // Images
  public shared ({ caller }) func addFusoImage(
    productId : Nat, imageType : Types.FusoImageType, title : Text,
    description : Text, mediaId : ?Text, displayOrder : Nat,
  ) : async Types.FusoImage {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    let nextId = { var val = fusoState.nextFusoImageId };
    let result = FusoLib.addFusoImage(fusoImages, fusoImagesByProduct, nextId, productId, imageType, title, description, mediaId, displayOrder);
    fusoState.nextFusoImageId := nextId.val;
    result;
  };

  public query func listFusoImagesByProduct(productId : Nat) : async [Types.FusoImage] {
    FusoLib.listImagesByProduct(fusoImages, fusoImagesByProduct, productId);
  };

  public shared ({ caller }) func updateFusoImage(
    id : Nat, imageType : Types.FusoImageType, title : Text,
    description : Text, mediaId : ?Text, displayOrder : Nat,
  ) : async ?Types.FusoImage {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    FusoLib.updateFusoImage(fusoImages, id, imageType, title, description, mediaId, displayOrder);
  };

  public shared ({ caller }) func deleteFusoImage(id : Nat) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    FusoLib.deleteFusoImage(fusoImages, fusoImagesByProduct, id);
  };

  // Specs
  public shared ({ caller }) func addFusoSpec(
    productId : Nat, specKey : Text, specValue : Text, displayOrder : Nat,
  ) : async Types.FusoSpec {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    let nextId = { var val = fusoState.nextFusoSpecId };
    let result = FusoLib.addFusoSpec(fusoSpecs, nextId, productId, specKey, specValue, displayOrder);
    fusoState.nextFusoSpecId := nextId.val;
    result;
  };

  public query func listFusoSpecsByProduct(productId : Nat) : async [Types.FusoSpec] {
    FusoLib.listSpecsByProduct(fusoSpecs, productId);
  };

  public shared ({ caller }) func deleteFusoSpec(id : Nat) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    FusoLib.deleteFusoSpec(fusoSpecs, id);
  };
};
