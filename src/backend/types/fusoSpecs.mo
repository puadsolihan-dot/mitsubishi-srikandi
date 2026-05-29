// Fuso Vehicle Specification Types
module {
  // Tab (top-level grouping per vehicle)
  public type FusoSpecTab = {
    id : Nat;
    vehicleId : Nat;
    tabLabel : Text;
    tabIcon : Text;  // Font Awesome class, e.g. "fas fa-list-check"
    sortOrder : Nat;
    createdAt : Int;
    updatedAt : Int;
  };

  // Group / accordion within a tab
  public type FusoSpecGroup = {
    id : Nat;
    tabId : Nat;
    groupLabel : Text;
    groupIcon : Text;  // Font Awesome class, e.g. "fas fa-gear"
    isDefaultOpen : Bool;
    sortOrder : Nat;
    createdAt : Int;
    updatedAt : Int;
  };

  // Row within a group — rowType: "standard" | "merged"
  public type FusoSpecRow = {
    id : Nat;
    groupId : Nat;
    rowType : Text;
    sortOrder : Nat;
  };

  // Cell within a row — cellType: "label" | "unit" | "value"
  public type FusoSpecCell = {
    id : Nat;
    rowId : Nat;
    cellType : Text;
    cellContent : Text;
    isPrice : Bool;
    priceNote : Text;
    sortOrder : Nat;
  };

  // Nested data returned by getFusoSpecs
  public type FusoSpecCellData = {
    id : Nat;
    cellType : Text;
    cellContent : Text;
    isPrice : Bool;
    priceNote : Text;
    sortOrder : Nat;
  };

  public type FusoSpecRowData = {
    id : Nat;
    rowType : Text;
    sortOrder : Nat;
    cells : [FusoSpecCellData];
  };

  public type FusoSpecGroupData = {
    id : Nat;
    groupLabel : Text;
    groupIcon : Text;
    isDefaultOpen : Bool;
    sortOrder : Nat;
    rows : [FusoSpecRowData];
  };

  public type FusoSpecTabData = {
    id : Nat;
    tabLabel : Text;
    tabIcon : Text;
    sortOrder : Nat;
    groups : [FusoSpecGroupData];
  };

  // Top-level response for a vehicle's full spec data
  public type FusoSpecData = {
    vehicleId : Nat;
    tabs : [FusoSpecTabData];
  };
};
