// Leads domain types
module {
  public type LeadSource = {
    #simulasi;
    #kontak;
    #cta;
  };

  public type Lead = {
    id : Nat;
    name : Text;
    address : Text;
    phone : Text;
    email : Text;
    vehicle : Text;
    otr : ?Nat;
    dp : ?Nat;
    tenor : ?Nat;
    source : LeadSource;
    message : ?Text;
    vehicleContext : ?Text; // JSON string: {vehicleName, otrPrice, sourcePage}
    createdAt : Int;
  };
};
