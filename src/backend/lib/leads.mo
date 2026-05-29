// Leads domain logic
import Map "mo:core/Map";
import Types "../types/leads";
import Array "mo:core/Array";
import Int "mo:core/Int";

module {
  public func addLead(
    leads : Map.Map<Nat, Types.Lead>,
    nextId : { var val : Nat },
    name : Text,
    address : Text,
    phone : Text,
    email : Text,
    vehicle : Text,
    otr : ?Nat,
    dp : ?Nat,
    tenor : ?Nat,
    source : Types.LeadSource,
    message : ?Text,
    vehicleContext : ?Text,
    createdAt : Int,
  ) : Types.Lead {
    let id = nextId.val;
    nextId.val += 1;
    let lead : Types.Lead = { id; name; address; phone; email; vehicle; otr; dp; tenor; source; message; vehicleContext; createdAt };
    leads.add(id, lead);
    lead;
  };

  public func getLead(leads : Map.Map<Nat, Types.Lead>, id : Nat) : ?Types.Lead {
    leads.get(id);
  };

  public func listLeads(leads : Map.Map<Nat, Types.Lead>) : [Types.Lead] {
    let all = leads.values().toArray();
    all.sort<Types.Lead>(func(a, b) { Int.compare(b.createdAt, a.createdAt) });
  };

  public func deleteLead(leads : Map.Map<Nat, Types.Lead>, id : Nat) : Bool {
    switch (leads.get(id)) {
      case null false;
      case _ { leads.remove(id); true };
    };
  };
};
