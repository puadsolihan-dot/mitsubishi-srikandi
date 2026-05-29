// Testimonial public API mixin
import Map "mo:core/Map";
import AccessControl "mo:caffeineai-authorization/access-control";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import TestimonialLib "../lib/testimonial";
import Types "../types/testimonial";

mixin (
  accessControlState : AccessControl.AccessControlState,
  testimonials : Map.Map<Nat, Types.Testimonial>,
  testimonialState : { var nextTestimonialId : Nat },
) {
  public shared ({ caller }) func addTestimonial(
    name : Text, city : Text, vehicle : Text, purchaseDate : Text,
    rating : Nat, content : Text, photoId : ?Text, isActive : Bool, displayOrder : Nat,
  ) : async Types.Testimonial {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    let nextId = { var val = testimonialState.nextTestimonialId };
    let result = TestimonialLib.addTestimonial(testimonials, nextId, name, city, vehicle, purchaseDate, rating, content, photoId, isActive, displayOrder, Time.now());
    testimonialState.nextTestimonialId := nextId.val;
    result;
  };

  public query func getTestimonial(id : Nat) : async ?Types.Testimonial {
    TestimonialLib.getTestimonial(testimonials, id);
  };

  public query func listTestimonials() : async [Types.Testimonial] {
    TestimonialLib.listTestimonials(testimonials);
  };

  public shared ({ caller }) func updateTestimonial(
    id : Nat, name : Text, city : Text, vehicle : Text, purchaseDate : Text,
    rating : Nat, content : Text, photoId : ?Text, isActive : Bool, displayOrder : Nat,
  ) : async ?Types.Testimonial {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    TestimonialLib.updateTestimonial(testimonials, id, name, city, vehicle, purchaseDate, rating, content, photoId, isActive, displayOrder);
  };

  public shared ({ caller }) func deleteTestimonial(id : Nat) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    TestimonialLib.deleteTestimonial(testimonials, id);
  };

  public shared ({ caller }) func reorderTestimonials(orderedIds : [Nat]) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    TestimonialLib.reorderTestimonials(testimonials, orderedIds);
  };
};
