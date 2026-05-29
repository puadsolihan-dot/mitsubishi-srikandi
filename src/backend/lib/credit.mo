// Credit settings domain logic
import Map "mo:core/Map";
import Array "mo:core/Array";
import Int "mo:core/Int";
import Nat "mo:core/Nat";
import Types "../types/credit";

module {
  public func getCreditSettings(settings : { var creditSettings : Types.CreditSettings }) : Types.CreditSettings {
    settings.creditSettings;
  };

  public func updateCreditSettings(
    state : { var creditSettings : Types.CreditSettings },
    adminFee : Nat,
    interestRate : Float,
    insuranceRate : Float,
    provisionRate : Float,
    footnotes : [Text],
  ) : Types.CreditSettings {
    let updated : Types.CreditSettings = { adminFee; interestRate; insuranceRate; provisionRate; footnotes };
    state.creditSettings := updated;
    updated;
  };

  public func addCreditRequirement(
    requirements : Map.Map<Nat, Types.CreditRequirement>,
    nextId : { var val : Nat },
    title : Text,
    items : [Text],
  ) : Types.CreditRequirement {
    let id = nextId.val;
    nextId.val += 1;
    let req : Types.CreditRequirement = { id; title; items };
    requirements.add(id, req);
    req;
  };

  public func listCreditRequirements(requirements : Map.Map<Nat, Types.CreditRequirement>) : [Types.CreditRequirement] {
    requirements.values().toArray();
  };

  public func updateCreditRequirement(
    requirements : Map.Map<Nat, Types.CreditRequirement>,
    id : Nat,
    title : Text,
    items : [Text],
  ) : ?Types.CreditRequirement {
    switch (requirements.get(id)) {
      case null null;
      case (?existing) {
        let updated = { existing with title; items };
        requirements.add(id, updated);
        ?updated;
      };
    };
  };

  public func deleteCreditRequirement(requirements : Map.Map<Nat, Types.CreditRequirement>, id : Nat) : Bool {
    switch (requirements.get(id)) {
      case null false;
      case _ { requirements.remove(id); true };
    };
  };
};
