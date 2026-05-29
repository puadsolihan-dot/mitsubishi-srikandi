// Blog public API mixin
import Map "mo:core/Map";
import List "mo:core/List";
import AccessControl "mo:caffeineai-authorization/access-control";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import BlogLib "../lib/blog";
import Types "../types/blog";

mixin (
  accessControlState : AccessControl.AccessControlState,
  blogCategories : Map.Map<Nat, Types.BlogCategory>,
  blogPosts : Map.Map<Nat, Types.BlogPost>,
  blogComments : Map.Map<Nat, Types.BlogComment>,
  commentLikes : Map.Map<Nat, Types.CommentLike>,
  commentReports : Map.Map<Nat, Types.CommentReport>,
  blogByCategory : Map.Map<Nat, List.List<Nat>>,
  commentsByPost : Map.Map<Nat, List.List<Nat>>,
  repliesByComment : Map.Map<Nat, List.List<Nat>>,
  blogState : { var nextCategoryId : Nat; var nextPostId : Nat; var nextCommentId : Nat; var nextLikeId : Nat; var nextReportId : Nat },
) {
  // Categories
  public shared ({ caller }) func addBlogCategory(name : Text, slug : Text) : async Types.BlogCategory {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    let nextId = { var val = blogState.nextCategoryId };
    let result = BlogLib.addBlogCategory(blogCategories, nextId, name, slug);
    blogState.nextCategoryId := nextId.val;
    result;
  };

  public query func listBlogCategories() : async [Types.BlogCategory] {
    BlogLib.listBlogCategories(blogCategories);
  };

  public shared ({ caller }) func deleteBlogCategory(id : Nat) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    BlogLib.deleteBlogCategory(blogCategories, id);
  };

  // Posts
  public shared ({ caller }) func addBlogPost(
    title : Text, slug : Text, categoryId : Nat, author : Text, summary : Text,
    content : Text, coverId : ?Text, isActive : Bool, displayOrder : Nat,
  ) : async Types.BlogPost {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    let nextId = { var val = blogState.nextPostId };
    let result = BlogLib.addBlogPost(blogPosts, blogByCategory, nextId, title, slug, categoryId, author, summary, content, coverId, isActive, displayOrder, Time.now());
    blogState.nextPostId := nextId.val;
    result;
  };

  public query func getBlogPost(id : Nat) : async ?Types.BlogPost {
    BlogLib.getBlogPost(blogPosts, id);
  };

  public query func getBlogPostBySlug(slug : Text) : async ?Types.BlogPost {
    BlogLib.getBlogPostBySlug(blogPosts, slug);
  };

  public query func listBlogPosts() : async [Types.BlogPost] {
    BlogLib.listBlogPosts(blogPosts);
  };

  public query func listBlogPostsByCategory(categoryId : Nat) : async [Types.BlogPost] {
    BlogLib.listBlogPostsByCategory(blogPosts, blogByCategory, categoryId);
  };

  public shared ({ caller }) func updateBlogPost(
    id : Nat, title : Text, slug : Text, categoryId : Nat, author : Text, summary : Text,
    content : Text, coverId : ?Text, isActive : Bool, displayOrder : Nat,
  ) : async ?Types.BlogPost {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    BlogLib.updateBlogPost(blogPosts, id, title, slug, categoryId, author, summary, content, coverId, isActive, displayOrder, Time.now());
  };

  public shared ({ caller }) func deleteBlogPost(id : Nat) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    BlogLib.deleteBlogPost(blogPosts, id);
  };

  // Comments (public)
  public shared func addBlogComment(
    postId : Nat, parentId : ?Nat, name : Text, email : Text, content : Text,
  ) : async Types.BlogComment {
    let level : Nat = switch (parentId) { case null 0; case _ 1 };
    let nextId = { var val = blogState.nextCommentId };
    let result = BlogLib.addComment(blogComments, commentsByPost, repliesByComment, nextId, postId, parentId, name, email, content, level, Time.now());
    blogState.nextCommentId := nextId.val;
    result;
  };

  public query func listCommentsByPost(postId : Nat) : async [Types.BlogComment] {
    BlogLib.listCommentsByPost(blogComments, commentsByPost, postId);
  };

  public query func listRepliesByComment(commentId : Nat) : async [Types.BlogComment] {
    BlogLib.listRepliesByComment(blogComments, repliesByComment, commentId);
  };

  // Comment moderation (admin)
  public shared ({ caller }) func approveComment(id : Nat) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    BlogLib.approveComment(blogComments, id);
  };

  public shared ({ caller }) func deleteComment(id : Nat) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    BlogLib.deleteComment(blogComments, id);
  };

  public query ({ caller }) func listAllComments() : async [Types.BlogComment] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    blogComments.values().toArray();
  };

  // Likes (public)
  public shared func likeComment(commentId : Nat, userIdentifier : Text) : async Bool {
    let nextId = { var val = blogState.nextLikeId };
    let result = BlogLib.addCommentLike(commentLikes, nextId, commentId, userIdentifier, Time.now());
    blogState.nextLikeId := nextId.val;
    result;
  };

  public shared func unlikeComment(commentId : Nat, userIdentifier : Text) : async Bool {
    BlogLib.removeCommentLike(commentLikes, commentId, userIdentifier);
  };

  // Reports (public)
  public shared func reportComment(commentId : Nat, reason : Text) : async Types.CommentReport {
    let nextId = { var val = blogState.nextReportId };
    let result = BlogLib.reportComment(commentReports, nextId, commentId, reason, Time.now());
    blogState.nextReportId := nextId.val;
    result;
  };

  public query ({ caller }) func listCommentReports() : async [Types.CommentReport] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    BlogLib.listReports(commentReports);
  };

  public shared ({ caller }) func deleteCommentReport(id : Nat) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    BlogLib.deleteReport(commentReports, id);
  };
};
