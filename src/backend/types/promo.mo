// Promo domain types
module {
  public type Promo = {
    id : Nat;
    title : Text;
    slug : Text;
    bannerId : ?Text;
    description : Text;
    startDate : Int;
    endDate : Int;
    isActive : Bool;
    displayOrder : Nat;
    createdAt : Int;
    updatedAt : Int;
  };
};
