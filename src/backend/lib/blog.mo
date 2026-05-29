// Blog domain logic
import Map "mo:core/Map";
import List "mo:core/List";
import Types "../types/blog";
import Array "mo:core/Array";
import Int "mo:core/Int";

module {
  // --- Categories ---
  public func addBlogCategory(
    categories : Map.Map<Nat, Types.BlogCategory>,
    nextId : { var val : Nat },
    name : Text,
    slug : Text,
  ) : Types.BlogCategory {
    let id = nextId.val;
    nextId.val += 1;
    let cat : Types.BlogCategory = { id; name; slug };
    categories.add(id, cat);
    cat;
  };

  public func listBlogCategories(categories : Map.Map<Nat, Types.BlogCategory>) : [Types.BlogCategory] {
    categories.values().toArray();
  };

  public func deleteBlogCategory(categories : Map.Map<Nat, Types.BlogCategory>, id : Nat) : Bool {
    switch (categories.get(id)) {
      case null false;
      case _ { categories.remove(id); true };
    };
  };

  // --- Posts ---
  public func addBlogPost(
    posts : Map.Map<Nat, Types.BlogPost>,
    blogByCategory : Map.Map<Nat, List.List<Nat>>,
    nextId : { var val : Nat },
    title : Text,
    slug : Text,
    categoryId : Nat,
    author : Text,
    summary : Text,
    content : Text,
    coverId : ?Text,
    isActive : Bool,
    displayOrder : Nat,
    now : Int,
  ) : Types.BlogPost {
    let id = nextId.val;
    nextId.val += 1;
    let post : Types.BlogPost = { id; title; slug; categoryId; author; summary; content; coverId; isActive; displayOrder; createdAt = now; updatedAt = now };
    posts.add(id, post);
    let catList = switch (blogByCategory.get(categoryId)) {
      case (?l) l;
      case null { let l = List.empty<Nat>(); blogByCategory.add(categoryId, l); l };
    };
    catList.add(id);
    post;
  };

  public func getBlogPost(posts : Map.Map<Nat, Types.BlogPost>, id : Nat) : ?Types.BlogPost {
    posts.get(id);
  };

  public func getBlogPostBySlug(posts : Map.Map<Nat, Types.BlogPost>, slug : Text) : ?Types.BlogPost {
    posts.values().find(func(p) { p.slug == slug });
  };

  public func listBlogPosts(posts : Map.Map<Nat, Types.BlogPost>) : [Types.BlogPost] {
    posts.values().toArray();
  };

  public func listBlogPostsByCategory(
    posts : Map.Map<Nat, Types.BlogPost>,
    blogByCategory : Map.Map<Nat, List.List<Nat>>,
    categoryId : Nat,
  ) : [Types.BlogPost] {
    switch (blogByCategory.get(categoryId)) {
      case null [];
      case (?ids) {
        let result = List.empty<Types.BlogPost>();
        for (id in ids.values()) {
          switch (posts.get(id)) {
            case (?p) result.add(p);
            case null {};
          };
        };
        result.toArray();
      };
    };
  };

  public func updateBlogPost(
    posts : Map.Map<Nat, Types.BlogPost>,
    id : Nat,
    title : Text,
    slug : Text,
    categoryId : Nat,
    author : Text,
    summary : Text,
    content : Text,
    coverId : ?Text,
    isActive : Bool,
    displayOrder : Nat,
    now : Int,
  ) : ?Types.BlogPost {
    switch (posts.get(id)) {
      case null null;
      case (?existing) {
        let updated = { existing with title; slug; categoryId; author; summary; content; coverId; isActive; displayOrder; updatedAt = now };
        posts.add(id, updated);
        ?updated;
      };
    };
  };

  public func deleteBlogPost(posts : Map.Map<Nat, Types.BlogPost>, id : Nat) : Bool {
    switch (posts.get(id)) {
      case null false;
      case _ { posts.remove(id); true };
    };
  };

  // --- Comments ---
  public func addComment(
    comments : Map.Map<Nat, Types.BlogComment>,
    commentsByPost : Map.Map<Nat, List.List<Nat>>,
    repliesByComment : Map.Map<Nat, List.List<Nat>>,
    nextId : { var val : Nat },
    postId : Nat,
    parentId : ?Nat,
    name : Text,
    email : Text,
    content : Text,
    level : Nat,
    createdAt : Int,
  ) : Types.BlogComment {
    let id = nextId.val;
    nextId.val += 1;
    let comment : Types.BlogComment = {
      id; postId; parentId; name; email; content; level;
      isApproved = false; isDeleted = false; likeCount = 0; createdAt;
    };
    comments.add(id, comment);
    // Index by post
    let postList = switch (commentsByPost.get(postId)) {
      case (?l) l;
      case null { let l = List.empty<Nat>(); commentsByPost.add(postId, l); l };
    };
    postList.add(id);
    // Index by parent (replies)
    switch (parentId) {
      case null {};
      case (?pid) {
        let replyList = switch (repliesByComment.get(pid)) {
          case (?l) l;
          case null { let l = List.empty<Nat>(); repliesByComment.add(pid, l); l };
        };
        replyList.add(id);
      };
    };
    comment;
  };

  public func getComment(comments : Map.Map<Nat, Types.BlogComment>, id : Nat) : ?Types.BlogComment {
    comments.get(id);
  };

  public func listCommentsByPost(
    comments : Map.Map<Nat, Types.BlogComment>,
    commentsByPost : Map.Map<Nat, List.List<Nat>>,
    postId : Nat,
  ) : [Types.BlogComment] {
    switch (commentsByPost.get(postId)) {
      case null [];
      case (?ids) {
        let result = List.empty<Types.BlogComment>();
        for (id in ids.values()) {
          switch (comments.get(id)) {
            case (?c) if (not c.isDeleted) result.add(c);
            case null {};
          };
        };
        result.toArray();
      };
    };
  };

  public func listRepliesByComment(
    comments : Map.Map<Nat, Types.BlogComment>,
    repliesByComment : Map.Map<Nat, List.List<Nat>>,
    commentId : Nat,
  ) : [Types.BlogComment] {
    switch (repliesByComment.get(commentId)) {
      case null [];
      case (?ids) {
        let result = List.empty<Types.BlogComment>();
        for (id in ids.values()) {
          switch (comments.get(id)) {
            case (?c) if (not c.isDeleted) result.add(c);
            case null {};
          };
        };
        result.toArray();
      };
    };
  };

  public func approveComment(comments : Map.Map<Nat, Types.BlogComment>, id : Nat) : Bool {
    switch (comments.get(id)) {
      case null false;
      case (?c) {
        comments.add(id, { c with isApproved = true });
        true;
      };
    };
  };

  public func deleteComment(comments : Map.Map<Nat, Types.BlogComment>, id : Nat) : Bool {
    switch (comments.get(id)) {
      case null false;
      case (?c) {
        comments.add(id, { c with isDeleted = true });
        true;
      };
    };
  };

  // --- Likes ---
  public func addCommentLike(
    likes : Map.Map<Nat, Types.CommentLike>,
    nextId : { var val : Nat },
    commentId : Nat,
    userIdentifier : Text,
    createdAt : Int,
  ) : Bool {
    // Check if already liked
    let alreadyLiked = likes.values().find(func(l) {
      l.commentId == commentId and l.userIdentifier == userIdentifier
    });
    switch (alreadyLiked) {
      case (?_) false;
      case null {
        let id = nextId.val;
        nextId.val += 1;
        likes.add(id, { id; commentId; userIdentifier; createdAt });
        true;
      };
    };
  };

  public func removeCommentLike(
    likes : Map.Map<Nat, Types.CommentLike>,
    commentId : Nat,
    userIdentifier : Text,
  ) : Bool {
    var found : ?Nat = null;
    for ((k, v) in likes.entries()) {
      if (v.commentId == commentId and v.userIdentifier == userIdentifier) {
        found := ?k;
      };
    };
    switch (found) {
      case null false;
      case (?k) { likes.remove(k); true };
    };
  };

  // --- Reports ---
  public func reportComment(
    reports : Map.Map<Nat, Types.CommentReport>,
    nextId : { var val : Nat },
    commentId : Nat,
    reason : Text,
    createdAt : Int,
  ) : Types.CommentReport {
    let id = nextId.val;
    nextId.val += 1;
    let report : Types.CommentReport = { id; commentId; reason; createdAt };
    reports.add(id, report);
    report;
  };

  public func listReports(reports : Map.Map<Nat, Types.CommentReport>) : [Types.CommentReport] {
    reports.values().toArray();
  };

  public func deleteReport(reports : Map.Map<Nat, Types.CommentReport>, id : Nat) : Bool {
    switch (reports.get(id)) {
      case null false;
      case _ { reports.remove(id); true };
    };
  };
};
