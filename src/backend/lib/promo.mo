// Promo domain logic
import Map "mo:core/Map";
import Types "../types/promo";

module {
  public func addPromo(
    promos : Map.Map<Nat, Types.Promo>,
    nextId : { var val : Nat },
    title : Text,
    slug : Text,
    bannerId : ?Text,
    description : Text,
    startDate : Int,
    endDate : Int,
    isActive : Bool,
    displayOrder : Nat,
    now : Int,
  ) : Types.Promo {
    let id = nextId.val;
    nextId.val += 1;
    let p : Types.Promo = { id; title; slug; bannerId; description; startDate; endDate; isActive; displayOrder; createdAt = now; updatedAt = now };
    promos.add(id, p);
    p;
  };

  public func getPromo(promos : Map.Map<Nat, Types.Promo>, id : Nat) : ?Types.Promo {
    promos.get(id);
  };

  public func getPromoBySlug(promos : Map.Map<Nat, Types.Promo>, slug : Text) : ?Types.Promo {
    promos.values().find(func(p) { p.slug == slug });
  };

  public func listPromos(promos : Map.Map<Nat, Types.Promo>) : [Types.Promo] {
    promos.values().toArray();
  };

  public func updatePromo(
    promos : Map.Map<Nat, Types.Promo>,
    id : Nat,
    title : Text,
    slug : Text,
    bannerId : ?Text,
    description : Text,
    startDate : Int,
    endDate : Int,
    isActive : Bool,
    displayOrder : Nat,
    now : Int,
  ) : ?Types.Promo {
    switch (promos.get(id)) {
      case null null;
      case (?existing) {
        let updated = { existing with title; slug; bannerId; description; startDate; endDate; isActive; displayOrder; updatedAt = now };
        promos.add(id, updated);
        ?updated;
      };
    };
  };

  public func deletePromo(promos : Map.Map<Nat, Types.Promo>, id : Nat) : Bool {
    switch (promos.get(id)) {
      case null false;
      case _ { promos.remove(id); true };
    };
  };

  public func reorderPromos(promos : Map.Map<Nat, Types.Promo>, orderedIds : [Nat]) : Bool {
    var i = 0;
    for (id in orderedIds.values()) {
      switch (promos.get(id)) {
        case null {};
        case (?p) { promos.add(id, { p with displayOrder = i }) };
      };
      i += 1;
    };
    true;
  };
};
