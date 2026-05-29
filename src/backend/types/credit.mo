// Credit settings domain types
module {
  public type CreditSettings = {
    adminFee : Nat;
    interestRate : Float;
    insuranceRate : Float;
    provisionRate : Float;
    footnotes : [Text];
  };

  public type CreditRequirement = {
    id : Nat;
    title : Text;
    items : [Text];
  };
};
