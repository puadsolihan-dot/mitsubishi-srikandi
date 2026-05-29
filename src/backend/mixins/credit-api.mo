// Credit settings public API mixin
import Map "mo:core/Map";
import AccessControl "mo:caffeineai-authorization/access-control";
import Runtime "mo:core/Runtime";
import CreditLib "../lib/credit";
import Types "../types/credit";

mixin (
  accessControlState : AccessControl.AccessControlState,
  creditSettings : { var creditSettings : Types.CreditSettings },
  creditRequirements : Map.Map<Nat, Types.CreditRequirement>,
  creditState : { var nextCreditReqId : Nat },
) {
  public query func getCreditSettings() : async Types.CreditSettings {
    CreditLib.getCreditSettings(creditSettings);
  };

  public shared ({ caller }) func updateCreditSettings(
    adminFee : Nat, interestRate : Float, insuranceRate : Float,
    provisionRate : Float, footnotes : [Text],
  ) : async Types.CreditSettings {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    CreditLib.updateCreditSettings(creditSettings, adminFee, interestRate, insuranceRate, provisionRate, footnotes);
  };

  public shared ({ caller }) func addCreditRequirement(title : Text, items : [Text]) : async Types.CreditRequirement {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    let nextId = { var val = creditState.nextCreditReqId };
    let result = CreditLib.addCreditRequirement(creditRequirements, nextId, title, items);
    creditState.nextCreditReqId := nextId.val;
    result;
  };

  public query func listCreditRequirements() : async [Types.CreditRequirement] {
    CreditLib.listCreditRequirements(creditRequirements);
  };

  public shared ({ caller }) func updateCreditRequirement(id : Nat, title : Text, items : [Text]) : async ?Types.CreditRequirement {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    CreditLib.updateCreditRequirement(creditRequirements, id, title, items);
  };

  public shared ({ caller }) func deleteCreditRequirement(id : Nat) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    CreditLib.deleteCreditRequirement(creditRequirements, id);
  };
};
