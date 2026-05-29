// Promo public API mixin
import Map "mo:core/Map";
import AccessControl "mo:caffeineai-authorization/access-control";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import PromoLib "../lib/promo";
import Types "../types/promo";

mixin (
  accessControlState : AccessControl.AccessControlState,
  promos : Map.Map<Nat, Types.Promo>,
  promoState : { var nextPromoId : Nat },
) {
  public shared ({ caller }) func addPromo(
    title : Text, slug : Text, bannerId : ?Text, description : Text,
    startDate : Int, endDate : Int, isActive : Bool, displayOrder : Nat,
  ) : async Types.Promo {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    let nextId = { var val = promoState.nextPromoId };
    let result = PromoLib.addPromo(promos, nextId, title, slug, bannerId, description, startDate, endDate, isActive, displayOrder, Time.now());
    promoState.nextPromoId := nextId.val;
    result;
  };

  public query func getPromo(id : Nat) : async ?Types.Promo {
    PromoLib.getPromo(promos, id);
  };

  public query func getPromoBySlug(slug : Text) : async ?Types.Promo {
    PromoLib.getPromoBySlug(promos, slug);
  };

  public query func listPromos() : async [Types.Promo] {
    PromoLib.listPromos(promos);
  };

  public shared ({ caller }) func updatePromo(
    id : Nat, title : Text, slug : Text, bannerId : ?Text, description : Text,
    startDate : Int, endDate : Int, isActive : Bool, displayOrder : Nat,
  ) : async ?Types.Promo {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    PromoLib.updatePromo(promos, id, title, slug, bannerId, description, startDate, endDate, isActive, displayOrder, Time.now());
  };

  public shared ({ caller }) func deletePromo(id : Nat) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    PromoLib.deletePromo(promos, id);
  };

  public shared ({ caller }) func reorderPromos(orderedIds : [Nat]) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    PromoLib.reorderPromos(promos, orderedIds);
  };
};
