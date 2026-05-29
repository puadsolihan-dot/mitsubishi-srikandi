// Users & Auth public API mixin
import Map "mo:core/Map";
import Principal "mo:core/Principal";
import AccessControl "mo:caffeineai-authorization/access-control";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import UsersLib "../lib/users";
import Types "../types/users";

mixin (
  accessControlState : AccessControl.AccessControlState,
  users : Map.Map<Nat, Types.User>,
  usersState : { var nextUserId : Nat },
) {
  public shared ({ caller }) func addUser(principalId : Text, role : Types.UserRole) : async Types.User {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    let nextId = { var val = usersState.nextUserId };
    let result = UsersLib.addUser(users, nextId, principalId, role, Time.now());
    usersState.nextUserId := nextId.val;
    result;
  };

  public query func getUser(id : Nat) : async ?Types.User {
    UsersLib.getUser(users, id);
  };

  public query func listUsers() : async [Types.User] {
    UsersLib.listUsers(users);
  };

  public shared ({ caller }) func updateUser(id : Nat, role : Types.UserRole) : async ?Types.User {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    UsersLib.updateUser(users, id, role, Time.now());
  };

  public shared ({ caller }) func deleteUser(id : Nat) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    UsersLib.deleteUser(users, id);
  };

  public query ({ caller }) func getCallerPrincipal() : async Text {
    caller.toText();
  };
};
