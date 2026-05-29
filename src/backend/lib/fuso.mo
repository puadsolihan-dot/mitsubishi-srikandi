// Fuso products domain logic
import Map "mo:core/Map";
import List "mo:core/List";
import Types "../types/fuso";

module {
  // --- Products ---  // --- Category Key Helper ---
  public func categoryKey(category : Types.FusoCategory) : Text {
    switch (category) {
      case (#light_duty) "light_duty";
      case (#medium_duty) "medium_duty";
      case (#tractor_head) "tractor_head";
    };
  };


  public func addProduct(
    products : Map.Map<Nat, Types.FusoProduct>,
    nextId : { var val : Nat },
    name : Text,
    slug : Text,
    category : Types.FusoCategory,
    subcategory : Text,
    priceChassisMin : ?Nat,
    description : Text,
    heroImageId : ?Text,
    mainImageId : ?Text,
    brochureId : ?Text,
    isActive : Bool,
    displayOrder : Nat,
    now : Int,
  ) : Types.FusoProduct {
    let id = nextId.val;
    nextId.val += 1;
    let p : Types.FusoProduct = { id; name; slug; category; subcategory; priceChassisMin; description; heroImageId; mainImageId; brochureId; isActive; displayOrder; createdAt = now; updatedAt = now };
    products.add(id, p);
    p;
  };

  public func getProduct(products : Map.Map<Nat, Types.FusoProduct>, id : Nat) : ?Types.FusoProduct {
    products.get(id);
  };

  public func getProductBySlug(products : Map.Map<Nat, Types.FusoProduct>, slug : Text) : ?Types.FusoProduct {
    products.values().find(func(p) { p.slug == slug });
  };

  public func listProducts(products : Map.Map<Nat, Types.FusoProduct>) : [Types.FusoProduct] {
    products.values().toArray();
  };

  public func listProductsByCategory(
    products : Map.Map<Nat, Types.FusoProduct>,
    fusoByCategory : Map.Map<Text, List.List<Nat>>,
    category : Types.FusoCategory,
  ) : [Types.FusoProduct] {
    let catKey = categoryKey(category);
    switch (fusoByCategory.get(catKey)) {
      case null [];
      case (?ids) {
        let result = List.empty<Types.FusoProduct>();
        for (id in ids.values()) {
          switch (products.get(id)) {
            case (?p) result.add(p);
            case null {};
          };
        };
        result.toArray();
      };
    };
  };

  public func updateProduct(
    products : Map.Map<Nat, Types.FusoProduct>,
    id : Nat,
    name : Text,
    slug : Text,
    category : Types.FusoCategory,
    subcategory : Text,
    priceChassisMin : ?Nat,
    description : Text,
    heroImageId : ?Text,
    mainImageId : ?Text,
    brochureId : ?Text,
    isActive : Bool,
    displayOrder : Nat,
    now : Int,
  ) : ?Types.FusoProduct {
    switch (products.get(id)) {
      case null null;
      case (?existing) {
        let updated = { existing with name; slug; category; subcategory; priceChassisMin; description; heroImageId; mainImageId; brochureId; isActive; displayOrder; updatedAt = now };
        products.add(id, updated);
        ?updated;
      };
    };
  };

  public func deleteProduct(products : Map.Map<Nat, Types.FusoProduct>, id : Nat) : Bool {
    switch (products.get(id)) {
      case null false;
      case _ { products.remove(id); true };
    };
  };

  public func reorderProducts(products : Map.Map<Nat, Types.FusoProduct>, orderedIds : [Nat]) : Bool {
    var i = 0;
    for (id in orderedIds.values()) {
      switch (products.get(id)) {
        case null {};
        case (?p) { products.add(id, { p with displayOrder = i }) };
      };
      i += 1;
    };
    true;
  };

  // --- Images ---
  public func addFusoImage(
    images : Map.Map<Nat, Types.FusoImage>,
    imagesByProduct : Map.Map<Nat, List.List<Nat>>,
    nextId : { var val : Nat },
    productId : Nat,
    imageType : Types.FusoImageType,
    title : Text,
    description : Text,
    mediaId : ?Text,
    displayOrder : Nat,
  ) : Types.FusoImage {
    let id = nextId.val;
    nextId.val += 1;
    let img : Types.FusoImage = { id; productId; imageType; title; description; mediaId; displayOrder };
    images.add(id, img);
    let list = switch (imagesByProduct.get(productId)) {
      case (?l) l;
      case null { let l = List.empty<Nat>(); imagesByProduct.add(productId, l); l };
    };
    list.add(id);
    img;
  };

  public func listImagesByProduct(
    images : Map.Map<Nat, Types.FusoImage>,
    imagesByProduct : Map.Map<Nat, List.List<Nat>>,
    productId : Nat,
  ) : [Types.FusoImage] {
    switch (imagesByProduct.get(productId)) {
      case null [];
      case (?ids) {
        let result = List.empty<Types.FusoImage>();
        for (id in ids.values()) {
          switch (images.get(id)) {
            case (?img) result.add(img);
            case null {};
          };
        };
        result.toArray();
      };
    };
  };

  public func updateFusoImage(
    images : Map.Map<Nat, Types.FusoImage>,
    id : Nat,
    imageType : Types.FusoImageType,
    title : Text,
    description : Text,
    mediaId : ?Text,
    displayOrder : Nat,
  ) : ?Types.FusoImage {
    switch (images.get(id)) {
      case null null;
      case (?existing) {
        let updated = { existing with imageType; title; description; mediaId; displayOrder };
        images.add(id, updated);
        ?updated;
      };
    };
  };

  public func deleteFusoImage(
    images : Map.Map<Nat, Types.FusoImage>,
    imagesByProduct : Map.Map<Nat, List.List<Nat>>,
    id : Nat,
  ) : Bool {
    switch (images.get(id)) {
      case null false;
      case (?img) {
        images.remove(id);
        switch (imagesByProduct.get(img.productId)) {
          case null {};
          case (?list) {
            let filtered = List.empty<Nat>();
            for (eid in list.values()) {
              if (eid != id) filtered.add(eid);
            };
            imagesByProduct.add(img.productId, filtered);
          };
        };
        true;
      };
    };
  };

  // --- Specs ---
  public func addFusoSpec(
    specs : Map.Map<Nat, Types.FusoSpec>,
    nextId : { var val : Nat },
    productId : Nat,
    specKey : Text,
    specValue : Text,
    displayOrder : Nat,
  ) : Types.FusoSpec {
    let id = nextId.val;
    nextId.val += 1;
    let s : Types.FusoSpec = { id; productId; specKey; specValue; displayOrder };
    specs.add(id, s);
    s;
  };

  public func listSpecsByProduct(
    specs : Map.Map<Nat, Types.FusoSpec>,
    productId : Nat,
  ) : [Types.FusoSpec] {
    specs.values().filter(func(s) { s.productId == productId }).toArray();
  };

  public func deleteFusoSpec(
    specs : Map.Map<Nat, Types.FusoSpec>,
    id : Nat,
  ) : Bool {
    switch (specs.get(id)) {
      case null false;
      case _ { specs.remove(id); true };
    };
  };
};
