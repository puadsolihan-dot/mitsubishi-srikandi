// MMKSI product domain types
module {
  public type MmksiCategory = {
    #passenger;
    #commercial;
  };

  public type HeroType = {
    #image;
    #video;
  };

  public type MmksiProduct = {
    id : Nat;
    name : Text;
    slug : Text;
    category : MmksiCategory;
    description : Text;
    heroType : HeroType;
    heroMediaId : ?Text;
    titleImageId : ?Text;
    brochureId : ?Text;
    isActive : Bool;
    displayOrder : Nat;
    createdAt : Int;
    updatedAt : Int;
  };

  public type MmksiVariant = {
    id : Nat;
    productId : Nat;
    name : Text;
    isPremium : Bool;
    thumbnailId : ?Text;
    price : Nat;
    displayOrder : Nat;
  };

  public type MmksiVariantColor = {
    id : Nat;
    variantId : Nat;
    colorName : Text;
    price : Nat;
    swatchImageId : ?Text;
    carImageId : ?Text;
  };

  public type MmksiSpec = {
    id : Nat;
    productId : Nat;
    specKey : Text;
    specValue : Text;
    displayOrder : Nat;
  };

  public type MmksiFootnote = {
    id : Nat;
    productId : Nat;
    note : Text;
    displayOrder : Nat;
  };

  public type MmksiFeatureImage = {
    id : Nat;
    productId : Nat;
    imageId : ?Text;
    title : Text;
    description : Text;
    displayOrder : Nat;
  };

  public type MmksiAfterSaleImage = {
    id : Nat;
    productId : Nat;
    imageId : ?Text;
    slot : Nat;
  };
};
