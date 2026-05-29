// Analytics domain types
module {
  public type AnalyticsEventType = {
    #whatsapp_click;
    #form_submit;
  };

  public type Visitor = {
    id : Nat;
    page : Text;
    createdAt : Int;
  };

  public type AnalyticsEvent = {
    id : Nat;
    eventType : AnalyticsEventType;
    value : Text;
    createdAt : Int;
  };

  public type VisitorStats = {
    total : Nat;
    today : Nat;
    yesterday : Nat;
    thisWeek : Nat;
    thisMonth : Nat;
    thisYear : Nat;
    online : Nat;
  };

  public type PageViewEntry = {
    page : Text;
    views : Nat;
  };

  public type TrendEntry = {
    date : Text;
    count : Nat;
  };
};
