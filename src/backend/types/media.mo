// Media asset domain types
module {
  public type FileType = {
    #image;
    #video;
    #pdf;
  };

  public type MediaAsset = {
    id : Nat;
    fileName : Text;
    fileUrl : Text;
    fileType : FileType;
    fileSize : Nat;
    createdAt : Int;
  };
};
