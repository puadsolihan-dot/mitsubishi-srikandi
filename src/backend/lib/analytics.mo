// Analytics domain logic
import Map "mo:core/Map";
import Array "mo:core/Array";
import Int "mo:core/Int";
import Nat "mo:core/Nat";
import Time "mo:core/Time";
import Types "../types/analytics";

module {
  public func trackVisitor(
    visitors : Map.Map<Nat, Types.Visitor>,
    nextId : { var val : Nat },
    page : Text,
    createdAt : Int,
  ) : () {
    let id = nextId.val;
    nextId.val += 1;
    visitors.add(id, { id; page; createdAt });
  };

  public func trackEvent(
    events : Map.Map<Nat, Types.AnalyticsEvent>,
    nextId : { var val : Nat },
    eventType : Types.AnalyticsEventType,
    value : Text,
    createdAt : Int,
  ) : () {
    let id = nextId.val;
    nextId.val += 1;
    events.add(id, { id; eventType; value; createdAt });
  };

  public func resetAnalytics(
    visitors : Map.Map<Nat, Types.Visitor>,
    analyticsEvents : Map.Map<Nat, Types.AnalyticsEvent>,
    state : { var nextVisitorId : Nat; var nextEventId : Nat },
  ) : () {
    // Clear all visitor and event records
    let visitorIds = visitors.keys().toArray();
    for (id in visitorIds.vals()) { visitors.remove(id) };
    let eventIds = analyticsEvents.keys().toArray();
    for (id in eventIds.vals()) { analyticsEvents.remove(id) };
    state.nextVisitorId := 0;
    state.nextEventId := 0;
  };

  public func getVisitorStats(
    visitors : Map.Map<Nat, Types.Visitor>,
    now : Int,
  ) : Types.VisitorStats {
    let dayNs : Int = 86_400_000_000_000;
    let weekNs : Int = 7 * dayNs;
    let monthNs : Int = 30 * dayNs;
    let yearNs : Int = 365 * dayNs;
    let startOfToday = now - (now % dayNs);
    let startOfYesterday = startOfToday - dayNs;
    var total = 0;
    var today = 0;
    var yesterday = 0;
    var thisWeek = 0;
    var thisMonth = 0;
    var thisYear = 0;
    visitors.values().forEach(func(v) {
      total += 1;
      if (v.createdAt >= startOfToday) { today += 1 };
      if (v.createdAt >= startOfYesterday and v.createdAt < startOfToday) { yesterday += 1 };
      if (v.createdAt >= now - weekNs) { thisWeek += 1 };
      if (v.createdAt >= now - monthNs) { thisMonth += 1 };
      if (v.createdAt >= now - yearNs) { thisYear += 1 };
    });
    { total; today; yesterday; thisWeek; thisMonth; thisYear; online = 0 };
  };

  public func getTopPages(
    visitors : Map.Map<Nat, Types.Visitor>,
    limit : Nat,
  ) : [Types.PageViewEntry] {
    let pageCounts = Map.empty<Text, Nat>();
    visitors.values().forEach(func(v) {
      let current = switch (pageCounts.get(v.page)) { case (?n) n; case null 0 };
      pageCounts.add(v.page, current + 1);
    });
    let entries = pageCounts.entries().toArray();
    let sorted = entries.sort(func(a, b) { Nat.compare(b.1, a.1) });
    let result = sorted.map(func(e) { { page = e.0; views = e.1 } });
    if (result.size() <= limit) result else result.sliceToArray(0, limit);
  };

  public func getTrendData(
    visitors : Map.Map<Nat, Types.Visitor>,
    days : Nat,
    now : Int,
  ) : [Types.TrendEntry] {
    let dayNs : Int = 86_400_000_000_000;
    let startOfToday = now - (now % dayNs);
    let result = Array.tabulate(
      days,
      func(idx : Nat) : Types.TrendEntry {
        let daysAgo : Int = (days : Int) - 1 - (idx : Int);
        let dayStart = startOfToday - daysAgo * dayNs;
        let dayEnd = dayStart + dayNs;
        var count = 0;
        visitors.values().forEach(func(v) {
          if (v.createdAt >= dayStart and v.createdAt < dayEnd) { count += 1 };
        });
        let seconds = dayStart / 1_000_000_000;
        { date = seconds.toText(); count };
      }
    );
    result;
  };
};
