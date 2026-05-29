// Fuso product domain types
module {
  public type FusoCategory = {
    #light_duty;
    #medium_duty;
    #tractor_head;
  };

  public type FusoImageType = {
    #chassis;
    #cabin;
    #karoseri;
  };

  public type FusoProduct = {
    id : Nat;
    name : Text;
    slug : Text;
    category : FusoCategory;
    subcategory : Text;
    priceChassisMin : ?Nat;
    description : Text;
    heroImageId : ?Text;
    mainImageId : ?Text;
    brochureId : ?Text;
    isActive : Bool;
    displayOrder : Nat;
    createdAt : Int;
    updatedAt : Int;
  };

  public type FusoImage = {
    id : Nat;
    productId : Nat;
    imageType : FusoImageType;
    title : Text;
    description : Text;
    mediaId : ?Text;
    displayOrder : Nat;
  };

  public type FusoSpec = {
    id : Nat;
    productId : Nat;
    specKey : Text;
    specValue : Text;
    displayOrder : Nat;
  };
};
