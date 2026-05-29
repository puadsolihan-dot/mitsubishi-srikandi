// Testimonial domain types
module {
  public type Testimonial = {
    id : Nat;
    name : Text;
    city : Text;
    vehicle : Text;
    purchaseDate : Text;
    rating : Nat;
    content : Text;
    photoId : ?Text;
    isActive : Bool;
    displayOrder : Nat;
    createdAt : Int;
  };
};
