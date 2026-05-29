// MMKSI Vehicle Specification domain types
module {
  // ── Core entity types ────────────────────────────────────────────────────────
  public type VehicleSpecHeader = {
    id : Text;
    vehicleId : Text;
    title : Text;
    createdAt : Int;
    updatedAt : Int;
  };

  public type VehicleSpecColumn = {
    id : Text;
    headerId : Text;
    name : Text;
    sortOrder : Nat;
    createdAt : Int;
  };

  public type VehicleSpecTab = {
    id : Text;
    headerId : Text;
    name : Text;
    sortOrder : Nat;
    isDefaultOpen : Bool;
    createdAt : Int;
  };

  public type VehicleSpecRow = {
    id : Text;
    tabId : Text;
    rowLabel : Text;
    sortOrder : Nat;
    createdAt : Int;
  };

  public type VehicleSpecCell = {
    id : Text;
    rowId : Text;
    columnId : Text;
    value : Text;
    colspan : Nat;
    createdAt : Int;
  };

  // ── Nested read model ─────────────────────────────────────────────────────────
  public type VehicleSpecRowData = {
    row : VehicleSpecRow;
    cells : [VehicleSpecCell];
  };

  public type VehicleSpecTabData = {
    tab : VehicleSpecTab;
    rows : [VehicleSpecRowData];
  };

  public type VehicleSpecData = {
    header : VehicleSpecHeader;
    columns : [VehicleSpecColumn];
    tabs : [VehicleSpecTabData];
  };
};
