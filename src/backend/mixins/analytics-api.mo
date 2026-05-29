// Analytics public API mixin
import Map "mo:core/Map";
import AccessControl "mo:caffeineai-authorization/access-control";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import AnalyticsLib "../lib/analytics";
import Types "../types/analytics";

mixin (
  accessControlState : AccessControl.AccessControlState,
  visitors : Map.Map<Nat, Types.Visitor>,
  analyticsEvents : Map.Map<Nat, Types.AnalyticsEvent>,
  analyticsState : { var nextVisitorId : Nat; var nextEventId : Nat },
) {
  public shared func trackVisitor(page : Text) : async () {
    let nextId = { var val = analyticsState.nextVisitorId };
    AnalyticsLib.trackVisitor(visitors, nextId, page, Time.now());
    analyticsState.nextVisitorId := nextId.val;
  };

  public shared func trackEvent(eventType : Types.AnalyticsEventType, value : Text) : async () {
    let nextId = { var val = analyticsState.nextEventId };
    AnalyticsLib.trackEvent(analyticsEvents, nextId, eventType, value, Time.now());
    analyticsState.nextEventId := nextId.val;
  };

  public query ({ caller }) func getVisitorStats() : async Types.VisitorStats {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    AnalyticsLib.getVisitorStats(visitors, Time.now());
  };

  public query ({ caller }) func getTopPages(limit : Nat) : async [Types.PageViewEntry] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    AnalyticsLib.getTopPages(visitors, limit);
  };

  public query ({ caller }) func getTrendData(days : Nat) : async [Types.TrendEntry] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized");
    };
    AnalyticsLib.getTrendData(visitors, days, Time.now());
  };
};
