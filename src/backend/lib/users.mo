// Users domain logic
import Debug "mo:core/Debug";
import Map "mo:core/Map";
import List "mo:core/List";
import Principal "mo:core/Principal";
import Types "../types/users";

module {
  public func addUser(
    users : Map.Map<Nat, Types.User>,
    nextId : { var val : Nat },
    principalId : Text,
    role : Types.UserRole,
    createdAt : Int,
  ) : Types.User {
    let id = nextId.val;
    nextId.val += 1;
    let user : Types.User = { id; principalId; role; createdAt };
    users.add(id, user);
    user;
  };

  public func getUser(users : Map.Map<Nat, Types.User>, id : Nat) : ?Types.User {
    users.get(id);
  };

  public func getUserByPrincipal(users : Map.Map<Nat, Types.User>, principalId : Text) : ?Types.User {
    users.values().find(func(u) { u.principalId == principalId });
  };

  public func listUsers(users : Map.Map<Nat, Types.User>) : [Types.User] {
    users.values().toArray();
  };

  public func updateUser(
    users : Map.Map<Nat, Types.User>,
    id : Nat,
    role : Types.UserRole,
    updatedAt : Int,
  ) : ?Types.User {
    ignore updatedAt;
    switch (users.get(id)) {
      case null null;
      case (?existing) {
        let updated = { existing with role };
        users.add(id, updated);
        ?updated;
      };
    };
  };

  public func deleteUser(users : Map.Map<Nat, Types.User>, id : Nat) : Bool {
    switch (users.get(id)) {
      case null false;
      case _ { users.remove(id); true };
    };
  };
};
