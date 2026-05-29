// Media assets public API mixin
import Map "mo:core/Map";
import AccessControl "mo:caffeineai-authorization/access-control";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import MediaLib "../lib/media";
import Types "../types/media";

mixin (
  accessControlState : AccessControl.AccessControlState,
  mediaAssets : Map.Map<Nat, Types.MediaAsset>,
  mediaState : { var nextMediaId : Nat },
) {
  public shared ({ caller }) func addMediaAsset(
    fileName : Text,
    fileUrl : Text,
    fileType : Types.FileType,
    fileSize : Nat,
  ) : async Types.MediaAsset {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    let nextId = { var val = mediaState.nextMediaId };
    let result = MediaLib.addMediaAsset(mediaAssets, nextId, fileName, fileUrl, fileType, fileSize, Time.now());
    mediaState.nextMediaId := nextId.val;
    result;
  };

  public query func getMediaAsset(id : Nat) : async ?Types.MediaAsset {
    MediaLib.getMediaAsset(mediaAssets, id);
  };

  public query func listMediaAssets() : async [Types.MediaAsset] {
    MediaLib.listMediaAssets(mediaAssets);
  };

  public shared ({ caller }) func deleteMediaAsset(id : Nat) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    MediaLib.deleteMediaAsset(mediaAssets, id);
  };
};
