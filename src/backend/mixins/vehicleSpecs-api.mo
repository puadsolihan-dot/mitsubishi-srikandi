// MMKSI Vehicle Specification public API mixin
import Map "mo:core/Map";
import List "mo:core/List";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import VehicleSpecTypes "../types/vehicleSpecs";
import VehicleSpecsLib "../lib/vehicleSpecs";

mixin (
  accessControlState : AccessControl.AccessControlState,
  vehicleSpecHeaders : Map.Map<Text, VehicleSpecTypes.VehicleSpecHeader>,
  vehicleSpecColumns : Map.Map<Text, VehicleSpecTypes.VehicleSpecColumn>,
  vehicleSpecTabs : Map.Map<Text, VehicleSpecTypes.VehicleSpecTab>,
  vehicleSpecRows : Map.Map<Text, VehicleSpecTypes.VehicleSpecRow>,
  vehicleSpecCells : Map.Map<Text, VehicleSpecTypes.VehicleSpecCell>,
  vehicleSpecHeadersByVehicle : Map.Map<Text, List.List<Text>>,
  vehicleSpecColumnsByHeader : Map.Map<Text, List.List<Text>>,
  vehicleSpecTabsByHeader : Map.Map<Text, List.List<Text>>,
  vehicleSpecRowsByTab : Map.Map<Text, List.List<Text>>,
  vehicleSpecCellsByRow : Map.Map<Text, List.List<Text>>,
  vehicleSpecCounter : { var val : Nat }
) {
  // ── Query ─────────────────────────────────────────────────────────────────────
  public query func getVehicleSpecs(vehicleId : Text) : async { #ok : VehicleSpecTypes.VehicleSpecData; #err : Text } {
    switch (
      VehicleSpecsLib.getVehicleSpecs(
        vehicleSpecHeaders, vehicleSpecColumns, vehicleSpecTabs,
        vehicleSpecRows, vehicleSpecCells,
        vehicleSpecHeadersByVehicle, vehicleSpecColumnsByHeader,
        vehicleSpecTabsByHeader, vehicleSpecRowsByTab, vehicleSpecCellsByRow,
        vehicleId
      )
    ) {
      case null { #err ("No spec found for vehicle: " # vehicleId) };
      case (?data) { #ok data };
    };
  };

  // ── Header mutations ──────────────────────────────────────────────────────────
  public shared ({ caller }) func createSpecHeader(vehicleId : Text, title : Text) : async { #ok : VehicleSpecTypes.VehicleSpecHeader; #err : Text } {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    if (title == "") return #err "Title is required";
    let header = VehicleSpecsLib.createHeader(
      vehicleSpecHeaders, vehicleSpecHeadersByVehicle, vehicleSpecCounter, vehicleId, title
    );
    #ok header;
  };

  public shared ({ caller }) func updateSpecHeader(headerId : Text, title : Text) : async { #ok : VehicleSpecTypes.VehicleSpecHeader; #err : Text } {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    if (title == "") return #err "Title is required";
    switch (VehicleSpecsLib.updateHeader(vehicleSpecHeaders, headerId, title)) {
      case null { #err "Header not found" };
      case (?h) { #ok h };
    };
  };

  public shared ({ caller }) func deleteSpecHeader(headerId : Text) : async { #ok : (); #err : Text } {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    if (
      VehicleSpecsLib.deleteHeader(
        vehicleSpecHeaders, vehicleSpecColumns, vehicleSpecTabs,
        vehicleSpecRows, vehicleSpecCells,
        vehicleSpecColumnsByHeader, vehicleSpecTabsByHeader,
        vehicleSpecRowsByTab, vehicleSpecCellsByRow,
        vehicleSpecHeadersByVehicle, headerId
      )
    ) { #ok () } else { #err "Header not found" };
  };

  // ── Column mutations ──────────────────────────────────────────────────────────
  public shared ({ caller }) func addSpecColumn(headerId : Text, name : Text) : async { #ok : VehicleSpecTypes.VehicleSpecColumn; #err : Text } {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    if (name == "") return #err "Column name is required";
    switch (VehicleSpecsLib.addColumn(vehicleSpecColumns, vehicleSpecColumnsByHeader, vehicleSpecCounter, headerId, name)) {
      case null { #err "Duplicate column name or header not found" };
      case (?col) { #ok col };
    };
  };

  public shared ({ caller }) func updateSpecColumn(columnId : Text, name : Text, sortOrder : Nat) : async { #ok : VehicleSpecTypes.VehicleSpecColumn; #err : Text } {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    switch (VehicleSpecsLib.updateColumn(vehicleSpecColumns, columnId, name, sortOrder)) {
      case null { #err "Column not found" };
      case (?col) { #ok col };
    };
  };

  public shared ({ caller }) func deleteSpecColumn(columnId : Text) : async { #ok : (); #err : Text } {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    if (
      VehicleSpecsLib.deleteColumn(
        vehicleSpecColumns, vehicleSpecCells,
        vehicleSpecColumnsByHeader, vehicleSpecCellsByRow, columnId
      )
    ) { #ok () } else { #err "Column not found" };
  };

  public shared ({ caller }) func reorderSpecColumns(headerId : Text, columnIds : [Text]) : async { #ok : (); #err : Text } {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    if (
      VehicleSpecsLib.reorderColumns(vehicleSpecColumns, vehicleSpecColumnsByHeader, headerId, columnIds)
    ) { #ok () } else { #err "Header not found" };
  };

  // ── Tab mutations ─────────────────────────────────────────────────────────────
  public shared ({ caller }) func addSpecTab(headerId : Text, name : Text, isDefaultOpen : Bool) : async { #ok : VehicleSpecTypes.VehicleSpecTab; #err : Text } {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    if (name == "") return #err "Tab name is required";
    switch (VehicleSpecsLib.addTab(vehicleSpecTabs, vehicleSpecTabsByHeader, vehicleSpecCounter, headerId, name, isDefaultOpen)) {
      case null { #err "Duplicate tab name" };
      case (?tab) { #ok tab };
    };
  };

  public shared ({ caller }) func updateSpecTab(tabId : Text, name : Text, sortOrder : Nat, isDefaultOpen : Bool) : async { #ok : VehicleSpecTypes.VehicleSpecTab; #err : Text } {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    switch (VehicleSpecsLib.updateTab(vehicleSpecTabs, vehicleSpecTabsByHeader, tabId, name, sortOrder, isDefaultOpen)) {
      case null { #err "Tab not found" };
      case (?tab) { #ok tab };
    };
  };

  public shared ({ caller }) func deleteSpecTab(tabId : Text) : async { #ok : (); #err : Text } {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    if (
      VehicleSpecsLib.deleteTab(
        vehicleSpecTabs, vehicleSpecRows, vehicleSpecCells,
        vehicleSpecTabsByHeader, vehicleSpecRowsByTab, vehicleSpecCellsByRow, tabId
      )
    ) { #ok () } else { #err "Tab not found" };
  };

  public shared ({ caller }) func reorderSpecTabs(headerId : Text, tabIds : [Text]) : async { #ok : (); #err : Text } {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    if (
      VehicleSpecsLib.reorderTabs(vehicleSpecTabs, vehicleSpecTabsByHeader, headerId, tabIds)
    ) { #ok () } else { #err "Header not found" };
  };

  // ── Row mutations ─────────────────────────────────────────────────────────────
  public shared ({ caller }) func addSpecRow(tabId : Text, rowLabel : Text) : async { #ok : VehicleSpecTypes.VehicleSpecRow; #err : Text } {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    switch (VehicleSpecsLib.addRow(vehicleSpecRows, vehicleSpecRowsByTab, vehicleSpecCounter, tabId, rowLabel)) {
      case null { #err "Tab not found" };
      case (?row) { #ok row };
    };
  };

  public shared ({ caller }) func updateSpecRow(rowId : Text, rowLabel : Text, sortOrder : Nat) : async { #ok : VehicleSpecTypes.VehicleSpecRow; #err : Text } {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    switch (VehicleSpecsLib.updateRow(vehicleSpecRows, rowId, rowLabel, sortOrder)) {
      case null { #err "Row not found" };
      case (?row) { #ok row };
    };
  };

  public shared ({ caller }) func deleteSpecRow(rowId : Text) : async { #ok : (); #err : Text } {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    if (
      VehicleSpecsLib.deleteRow(
        vehicleSpecRows, vehicleSpecCells,
        vehicleSpecRowsByTab, vehicleSpecCellsByRow, rowId
      )
    ) { #ok () } else { #err "Row not found" };
  };

  public shared ({ caller }) func reorderSpecRows(tabId : Text, rowIds : [Text]) : async { #ok : (); #err : Text } {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    if (
      VehicleSpecsLib.reorderRows(vehicleSpecRows, vehicleSpecRowsByTab, tabId, rowIds)
    ) { #ok () } else { #err "Tab not found" };
  };

  // ── Cell mutations ────────────────────────────────────────────────────────────
  public shared ({ caller }) func addSpecCell(rowId : Text, columnId : Text, value : Text, colspan : Nat) : async { #ok : VehicleSpecTypes.VehicleSpecCell; #err : Text } {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    if (colspan == 0) return #err "colspan must be >= 1";
    switch (
      VehicleSpecsLib.addCell(
        vehicleSpecCells, vehicleSpecCellsByRow,
        vehicleSpecColumns, vehicleSpecRows,
        vehicleSpecCounter, rowId, columnId, value, colspan
      )
    ) {
      case null { #err "Invalid cell: colspan must be >= 1" };
      case (?cell) { #ok cell };
    };
  };

  public shared ({ caller }) func updateSpecCell(cellId : Text, value : Text, colspan : Nat) : async { #ok : VehicleSpecTypes.VehicleSpecCell; #err : Text } {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    if (colspan == 0) return #err "colspan must be >= 1";
    switch (
      VehicleSpecsLib.updateCell(
        vehicleSpecCells, vehicleSpecColumns, vehicleSpecRows,
        cellId, value, colspan
      )
    ) {
      case null { #err "Cell not found or invalid colspan" };
      case (?cell) { #ok cell };
    };
  };

  public shared ({ caller }) func deleteSpecCell(cellId : Text) : async { #ok : (); #err : Text } {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    if (VehicleSpecsLib.deleteCell(vehicleSpecCells, vehicleSpecCellsByRow, cellId)) {
      #ok ()
    } else {
      #err "Cell not found"
    };
  };

  // ── Duplicate operations ──────────────────────────────────────────────────────
  public shared ({ caller }) func duplicateSpecHeader(headerId : Text, newVehicleId : Text) : async { #ok : VehicleSpecTypes.VehicleSpecHeader; #err : Text } {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    switch (
      VehicleSpecsLib.duplicateHeader(
        vehicleSpecHeaders, vehicleSpecColumns, vehicleSpecTabs,
        vehicleSpecRows, vehicleSpecCells,
        vehicleSpecColumnsByHeader, vehicleSpecTabsByHeader,
        vehicleSpecRowsByTab, vehicleSpecCellsByRow,
        vehicleSpecHeadersByVehicle, vehicleSpecCounter, headerId, newVehicleId
      )
    ) {
      case null { #err "Header not found" };
      case (?h) { #ok h };
    };
  };

  public shared ({ caller }) func duplicateSpecTab(tabId : Text) : async { #ok : VehicleSpecTypes.VehicleSpecTab; #err : Text } {
    if (not AccessControl.isAdmin(accessControlState, caller)) { Runtime.trap("Unauthorized") };
    switch (
      VehicleSpecsLib.duplicateTab(
        vehicleSpecTabs, vehicleSpecRows, vehicleSpecCells,
        vehicleSpecTabsByHeader, vehicleSpecRowsByTab, vehicleSpecCellsByRow,
        vehicleSpecCounter, tabId
      )
    ) {
      case null { #err "Tab not found" };
      case (?tab) { #ok tab };
    };
  };
};
