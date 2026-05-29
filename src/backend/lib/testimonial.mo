// Testimonial domain logic
import Map "mo:core/Map";
import Types "../types/testimonial";

module {
  public func addTestimonial(
    testimonials : Map.Map<Nat, Types.Testimonial>,
    nextId : { var val : Nat },
    name : Text,
    city : Text,
    vehicle : Text,
    purchaseDate : Text,
    rating : Nat,
    content : Text,
    photoId : ?Text,
    isActive : Bool,
    displayOrder : Nat,
    createdAt : Int,
  ) : Types.Testimonial {
    let id = nextId.val;
    nextId.val += 1;
    let t : Types.Testimonial = { id; name; city; vehicle; purchaseDate; rating; content; photoId; isActive; displayOrder; createdAt };
    testimonials.add(id, t);
    t;
  };

  public func getTestimonial(testimonials : Map.Map<Nat, Types.Testimonial>, id : Nat) : ?Types.Testimonial {
    testimonials.get(id);
  };

  public func listTestimonials(testimonials : Map.Map<Nat, Types.Testimonial>) : [Types.Testimonial] {
    testimonials.values().toArray();
  };

  public func updateTestimonial(
    testimonials : Map.Map<Nat, Types.Testimonial>,
    id : Nat,
    name : Text,
    city : Text,
    vehicle : Text,
    purchaseDate : Text,
    rating : Nat,
    content : Text,
    photoId : ?Text,
    isActive : Bool,
    displayOrder : Nat,
  ) : ?Types.Testimonial {
    switch (testimonials.get(id)) {
      case null null;
      case (?existing) {
        let updated = { existing with name; city; vehicle; purchaseDate; rating; content; photoId; isActive; displayOrder };
        testimonials.add(id, updated);
        ?updated;
      };
    };
  };

  public func deleteTestimonial(testimonials : Map.Map<Nat, Types.Testimonial>, id : Nat) : Bool {
    switch (testimonials.get(id)) {
      case null false;
      case _ { testimonials.remove(id); true };
    };
  };

  public func reorderTestimonials(testimonials : Map.Map<Nat, Types.Testimonial>, orderedIds : [Nat]) : Bool {
    var i = 0;
    for (id in orderedIds.values()) {
      switch (testimonials.get(id)) {
        case null {};
        case (?t) { testimonials.add(id, { t with displayOrder = i }) };
      };
      i += 1;
    };
    true;
  };
};
