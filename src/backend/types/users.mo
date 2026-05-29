// User & auth domain types
module {
  public type UserRole = {
    #super_admin;
    #admin;
  };

  public type User = {
    id : Nat;
    principalId : Text;
    role : UserRole;
    createdAt : Int;
  };
};
