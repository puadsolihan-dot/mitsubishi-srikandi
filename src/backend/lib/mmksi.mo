// MMKSI products domain logic
import Map "mo:core/Map";
import List "mo:core/List";
import Types "../types/mmksi";

module {
  // --- Products ---
  public func addProduct(
    products : Map.Map<Nat, Types.MmksiProduct>,
    nextId : { var val : Nat },
    name : Text,
    slug : Text,
    category : Types.MmksiCategory,
    description : Text,
    heroType : Types.HeroType,
    heroMediaId : ?Text,
    titleImageId : ?Text,
    brochureId : ?Text,
    isActive : Bool,
    displayOrder : Nat,
    now : Int,
  ) : Types.MmksiProduct {
    let id = nextId.val;
    nextId.val += 1;
    let p : Types.MmksiProduct = { id; name; slug; category; description; heroType; heroMediaId; titleImageId; brochureId; isActive; displayOrder; createdAt = now; updatedAt = now };
    products.add(id, p);
    p;
  };

  public func getProduct(products : Map.Map<Nat, Types.MmksiProduct>, id : Nat) : ?Types.MmksiProduct {
    products.get(id);
  };

  public func getProductBySlug(products : Map.Map<Nat, Types.MmksiProduct>, slug : Text) : ?Types.MmksiProduct {
    products.values().find(func(p) { p.slug == slug });
  };

  public func listProducts(products : Map.Map<Nat, Types.MmksiProduct>) : [Types.MmksiProduct] {
    products.values().toArray();
  };

  public func updateProduct(
    products : Map.Map<Nat, Types.MmksiProduct>,
    id : Nat,
    name : Text,
    slug : Text,
    category : Types.MmksiCategory,
    description : Text,
    heroType : Types.HeroType,
    heroMediaId : ?Text,
    titleImageId : ?Text,
    brochureId : ?Text,
    isActive : Bool,
    displayOrder : Nat,
    now : Int,
  ) : ?Types.MmksiProduct {
    switch (products.get(id)) {
      case null null;
      case (?existing) {
        let updated = { existing with name; slug; category; description; heroType; heroMediaId; titleImageId; brochureId; isActive; displayOrder; updatedAt = now };
        products.add(id, updated);
        ?updated;
      };
    };
  };

  public func deleteProduct(products : Map.Map<Nat, Types.MmksiProduct>, id : Nat) : Bool {
    switch (products.get(id)) {
      case null false;
      case _ { products.remove(id); true };
    };
  };

  public func reorderProducts(products : Map.Map<Nat, Types.MmksiProduct>, orderedIds : [Nat]) : Bool {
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

  // --- Variants ---
  public func addVariant(
    variants : Map.Map<Nat, Types.MmksiVariant>,
    variantsByProduct : Map.Map<Nat, List.List<Nat>>,
    nextId : { var val : Nat },
    productId : Nat,
    name : Text,
    isPremium : Bool,
    thumbnailId : ?Text,
    price : Nat,
    displayOrder : Nat,
  ) : Types.MmksiVariant {
    let id = nextId.val;
    nextId.val += 1;
    let v : Types.MmksiVariant = { id; productId; name; isPremium; thumbnailId; price; displayOrder };
    variants.add(id, v);
    let list = switch (variantsByProduct.get(productId)) {
      case (?l) l;
      case null { let l = List.empty<Nat>(); variantsByProduct.add(productId, l); l };
    };
    list.add(id);
    v;
  };

  public func getVariant(variants : Map.Map<Nat, Types.MmksiVariant>, id : Nat) : ?Types.MmksiVariant {
    variants.get(id);
  };

  public func listVariantsByProduct(
    variants : Map.Map<Nat, Types.MmksiVariant>,
    variantsByProduct : Map.Map<Nat, List.List<Nat>>,
    productId : Nat,
  ) : [Types.MmksiVariant] {
    switch (variantsByProduct.get(productId)) {
      case null [];
      case (?ids) {
        let result = List.empty<Types.MmksiVariant>();
        for (id in ids.values()) {
          switch (variants.get(id)) {
            case (?v) result.add(v);
            case null {};
          };
        };
        result.toArray();
      };
    };
  };

  public func updateVariant(
    variants : Map.Map<Nat, Types.MmksiVariant>,
    id : Nat,
    name : Text,
    isPremium : Bool,
    thumbnailId : ?Text,
    price : Nat,
    displayOrder : Nat,
  ) : ?Types.MmksiVariant {
    switch (variants.get(id)) {
      case null null;
      case (?existing) {
        let updated = { existing with name; isPremium; thumbnailId; price; displayOrder };
        variants.add(id, updated);
        ?updated;
      };
    };
  };

  public func deleteVariant(
    variants : Map.Map<Nat, Types.MmksiVariant>,
    variantsByProduct : Map.Map<Nat, List.List<Nat>>,
    id : Nat,
  ) : Bool {
    switch (variants.get(id)) {
      case null false;
      case (?v) {
        variants.remove(id);
        switch (variantsByProduct.get(v.productId)) {
          case null {};
          case (?list) {
            let filtered = List.empty<Nat>();
            for (eid in list.values()) {
              if (eid != id) filtered.add(eid);
            };
            variantsByProduct.add(v.productId, filtered);
          };
        };
        true;
      };
    };
  };

  // --- Variant Colors ---
  public func addVariantColor(
    colors : Map.Map<Nat, Types.MmksiVariantColor>,
    colorsByVariant : Map.Map<Nat, List.List<Nat>>,
    nextId : { var val : Nat },
    variantId : Nat,
    colorName : Text,
    price : Nat,
    swatchImageId : ?Text,
    carImageId : ?Text,
  ) : Types.MmksiVariantColor {
    let id = nextId.val;
    nextId.val += 1;
    let c : Types.MmksiVariantColor = { id; variantId; colorName; price; swatchImageId; carImageId };
    colors.add(id, c);
    let list = switch (colorsByVariant.get(variantId)) {
      case (?l) l;
      case null { let l = List.empty<Nat>(); colorsByVariant.add(variantId, l); l };
    };
    list.add(id);
    c;
  };

  public func listColorsByVariant(
    colors : Map.Map<Nat, Types.MmksiVariantColor>,
    colorsByVariant : Map.Map<Nat, List.List<Nat>>,
    variantId : Nat,
  ) : [Types.MmksiVariantColor] {
    switch (colorsByVariant.get(variantId)) {
      case null [];
      case (?ids) {
        let result = List.empty<Types.MmksiVariantColor>();
        for (id in ids.values()) {
          switch (colors.get(id)) {
            case (?c) result.add(c);
            case null {};
          };
        };
        result.toArray();
      };
    };
  };

  public func updateVariantColor(
    colors : Map.Map<Nat, Types.MmksiVariantColor>,
    id : Nat,
    colorName : Text,
    price : Nat,
    swatchImageId : ?Text,
    carImageId : ?Text,
  ) : ?Types.MmksiVariantColor {
    switch (colors.get(id)) {
      case null null;
      case (?existing) {
        let updated = { existing with colorName; price; swatchImageId; carImageId };
        colors.add(id, updated);
        ?updated;
      };
    };
  };

  public func deleteVariantColor(
    colors : Map.Map<Nat, Types.MmksiVariantColor>,
    colorsByVariant : Map.Map<Nat, List.List<Nat>>,
    id : Nat,
  ) : Bool {
    switch (colors.get(id)) {
      case null false;
      case (?c) {
        colors.remove(id);
        switch (colorsByVariant.get(c.variantId)) {
          case null {};
          case (?list) {
            let filtered = List.empty<Nat>();
            for (eid in list.values()) {
              if (eid != id) filtered.add(eid);
            };
            colorsByVariant.add(c.variantId, filtered);
          };
        };
        true;
      };
    };
  };

  // --- Specs ---
  public func addSpec(
    specs : Map.Map<Nat, Types.MmksiSpec>,
    specsByProduct : Map.Map<Nat, List.List<Nat>>,
    nextId : { var val : Nat },
    productId : Nat,
    specKey : Text,
    specValue : Text,
    displayOrder : Nat,
  ) : Types.MmksiSpec {
    let id = nextId.val;
    nextId.val += 1;
    let s : Types.MmksiSpec = { id; productId; specKey; specValue; displayOrder };
    specs.add(id, s);
    let list = switch (specsByProduct.get(productId)) {
      case (?l) l;
      case null { let l = List.empty<Nat>(); specsByProduct.add(productId, l); l };
    };
    list.add(id);
    s;
  };

  public func listSpecsByProduct(
    specs : Map.Map<Nat, Types.MmksiSpec>,
    specsByProduct : Map.Map<Nat, List.List<Nat>>,
    productId : Nat,
  ) : [Types.MmksiSpec] {
    switch (specsByProduct.get(productId)) {
      case null [];
      case (?ids) {
        let result = List.empty<Types.MmksiSpec>();
        for (id in ids.values()) {
          switch (specs.get(id)) {
            case (?s) result.add(s);
            case null {};
          };
        };
        result.toArray();
      };
    };
  };

  public func deleteSpec(
    specs : Map.Map<Nat, Types.MmksiSpec>,
    specsByProduct : Map.Map<Nat, List.List<Nat>>,
    id : Nat,
  ) : Bool {
    switch (specs.get(id)) {
      case null false;
      case (?s) {
        specs.remove(id);
        switch (specsByProduct.get(s.productId)) {
          case null {};
          case (?list) {
            let filtered = List.empty<Nat>();
            for (eid in list.values()) {
              if (eid != id) filtered.add(eid);
            };
            specsByProduct.add(s.productId, filtered);
          };
        };
        true;
      };
    };
  };

  // --- Footnotes ---
  public func addFootnote(
    footnotes : Map.Map<Nat, Types.MmksiFootnote>,
    footnotesByProduct : Map.Map<Nat, List.List<Nat>>,
    nextId : { var val : Nat },
    productId : Nat,
    note : Text,
    displayOrder : Nat,
  ) : Types.MmksiFootnote {
    let id = nextId.val;
    nextId.val += 1;
    let f : Types.MmksiFootnote = { id; productId; note; displayOrder };
    footnotes.add(id, f);
    let list = switch (footnotesByProduct.get(productId)) {
      case (?l) l;
      case null { let l = List.empty<Nat>(); footnotesByProduct.add(productId, l); l };
    };
    list.add(id);
    f;
  };

  public func listFootnotesByProduct(
    footnotes : Map.Map<Nat, Types.MmksiFootnote>,
    footnotesByProduct : Map.Map<Nat, List.List<Nat>>,
    productId : Nat,
  ) : [Types.MmksiFootnote] {
    switch (footnotesByProduct.get(productId)) {
      case null [];
      case (?ids) {
        let result = List.empty<Types.MmksiFootnote>();
        for (id in ids.values()) {
          switch (footnotes.get(id)) {
            case (?f) result.add(f);
            case null {};
          };
        };
        result.toArray();
      };
    };
  };

  public func deleteFootnote(
    footnotes : Map.Map<Nat, Types.MmksiFootnote>,
    footnotesByProduct : Map.Map<Nat, List.List<Nat>>,
    id : Nat,
  ) : Bool {
    switch (footnotes.get(id)) {
      case null false;
      case (?f) {
        footnotes.remove(id);
        switch (footnotesByProduct.get(f.productId)) {
          case null {};
          case (?list) {
            let filtered = List.empty<Nat>();
            for (eid in list.values()) {
              if (eid != id) filtered.add(eid);
            };
            footnotesByProduct.add(f.productId, filtered);
          };
        };
        true;
      };
    };
  };

  // --- Feature Images ---
  public func addFeatureImage(
    images : Map.Map<Nat, Types.MmksiFeatureImage>,
    nextId : { var val : Nat },
    productId : Nat,
    imageId : ?Text,
    title : Text,
    description : Text,
    displayOrder : Nat,
  ) : Types.MmksiFeatureImage {
    let id = nextId.val;
    nextId.val += 1;
    let img : Types.MmksiFeatureImage = { id; productId; imageId; title; description; displayOrder };
    images.add(id, img);
    img;
  };

  public func listFeatureImagesByProduct(
    images : Map.Map<Nat, Types.MmksiFeatureImage>,
    productId : Nat,
  ) : [Types.MmksiFeatureImage] {
    images.values().filter(func(img) { img.productId == productId }).toArray();
  };

  public func deleteFeatureImage(
    images : Map.Map<Nat, Types.MmksiFeatureImage>,
    id : Nat,
  ) : Bool {
    switch (images.get(id)) {
      case null false;
      case _ { images.remove(id); true };
    };
  };

  // --- After Sale Images ---
  public func setAfterSaleImage(
    afterSaleImages : Map.Map<Nat, Types.MmksiAfterSaleImage>,
    nextId : { var val : Nat },
    productId : Nat,
    imageId : ?Text,
    slot : Nat,
  ) : Types.MmksiAfterSaleImage {
    // Find existing for this productId + slot
    var existingId : ?Nat = null;
    for ((k, v) in afterSaleImages.entries()) {
      if (v.productId == productId and v.slot == slot) { existingId := ?k };
    };
    let id = switch (existingId) {
      case (?eid) eid;
      case null { let i = nextId.val; nextId.val += 1; i };
    };
    let img : Types.MmksiAfterSaleImage = { id; productId; imageId; slot };
    afterSaleImages.add(id, img);
    img;
  };

  public func listAfterSaleImagesByProduct(
    afterSaleImages : Map.Map<Nat, Types.MmksiAfterSaleImage>,
    productId : Nat,
  ) : [Types.MmksiAfterSaleImage] {
    afterSaleImages.values().filter(func(img) { img.productId == productId }).toArray();
  };
};
