// Blog domain types
module {
  public type BlogCategory = {
    id : Nat;
    name : Text;
    slug : Text;
  };

  public type BlogPost = {
    id : Nat;
    title : Text;
    slug : Text;
    categoryId : Nat;
    author : Text;
    summary : Text;
    content : Text;
    coverId : ?Text;
    isActive : Bool;
    displayOrder : Nat;
    createdAt : Int;
    updatedAt : Int;
  };

  public type BlogComment = {
    id : Nat;
    postId : Nat;
    parentId : ?Nat;
    name : Text;
    email : Text;
    content : Text;
    level : Nat;
    isApproved : Bool;
    isDeleted : Bool;
    likeCount : Nat;
    createdAt : Int;
  };

  public type CommentLike = {
    id : Nat;
    commentId : Nat;
    userIdentifier : Text;
    createdAt : Int;
  };

  public type CommentReport = {
    id : Nat;
    commentId : Nat;
    reason : Text;
    createdAt : Int;
  };
};
