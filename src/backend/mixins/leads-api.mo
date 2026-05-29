// Leads public API mixin
import Map "mo:core/Map";
import AccessControl "mo:caffeineai-authorization/access-control";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import LeadsLib "../lib/leads";
import Types "../types/leads";

mixin (
  accessControlState : AccessControl.AccessControlState,
  leads : Map.Map<Nat, Types.Lead>,
  leadsState : { var nextLeadId : Nat },
) {
  public shared func addLead(
    name : Text, address : Text, phone : Text, email : Text, vehicle : Text,
    otr : ?Nat, dp : ?Nat, tenor : ?Nat, source : Types.LeadSource, message : ?Text,
    vehicleContext : ?Text,
  ) : async Types.Lead {
    let nextId = { var val = leadsState.nextLeadId };
    let result = LeadsLib.addLead(leads, nextId, name, address, phone, email, vehicle, otr, dp, tenor, source, message, vehicleContext, Time.now());
    leadsState.nextLeadId := nextId.val;
    result;
  };

  public query ({ caller }) func getLead(id : Nat) : async ?Types.Lead {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    LeadsLib.getLead(leads, id);
  };

  public query ({ caller }) func listLeads() : async [Types.Lead] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    LeadsLib.listLeads(leads);
  };

  public shared ({ caller }) func deleteLead(id : Nat) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    LeadsLib.deleteLead(leads, id);
  };
};
