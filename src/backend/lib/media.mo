// Media assets domain logic
import Debug "mo:core/Debug";
import Map "mo:core/Map";
import Types "../types/media";

module {
  public func addMediaAsset(
    assets : Map.Map<Nat, Types.MediaAsset>,
    nextId : { var val : Nat },
    fileName : Text,
    fileUrl : Text,
    fileType : Types.FileType,
    fileSize : Nat,
    createdAt : Int,
  ) : Types.MediaAsset {
    let id = nextId.val;
    nextId.val += 1;
    let asset : Types.MediaAsset = { id; fileName; fileUrl; fileType; fileSize; createdAt };
    assets.add(id, asset);
    asset;
  };

  public func getMediaAsset(assets : Map.Map<Nat, Types.MediaAsset>, id : Nat) : ?Types.MediaAsset {
    assets.get(id);
  };

  public func listMediaAssets(assets : Map.Map<Nat, Types.MediaAsset>) : [Types.MediaAsset] {
    assets.values().toArray();
  };

  public func deleteMediaAsset(assets : Map.Map<Nat, Types.MediaAsset>, id : Nat) : Bool {
    switch (assets.get(id)) {
      case null false;
      case _ { assets.remove(id); true };
    };
  };
};
