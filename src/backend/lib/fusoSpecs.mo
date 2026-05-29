// Fuso Vehicle Specification Domain Logic
import Map "mo:core/Map";
import List "mo:core/List";
import FusoSpecTypes "../types/fusoSpecs";
import Nat "mo:core/Nat";
import Runtime "mo:core/Runtime";

module {

  // ── Tabs ──────────────────────────────────────────────────────────────────

  public func getFusoSpecs(
    tabs : Map.Map<Nat, FusoSpecTypes.FusoSpecTab>,
    groups : Map.Map<Nat, FusoSpecTypes.FusoSpecGroup>,
    rows : Map.Map<Nat, FusoSpecTypes.FusoSpecRow>,
    cells : Map.Map<Nat, FusoSpecTypes.FusoSpecCell>,
    vehicleId : Nat,
  ) : FusoSpecTypes.FusoSpecData {
    // Collect tabs for this vehicle, sorted by sortOrder
    let vehicleTabs = tabs.values()
      .filter(func(t) { t.vehicleId == vehicleId })
      .sort(func(a, b) { Nat.compare(a.sortOrder, b.sortOrder) })
      .toArray();

    let tabDataArr = vehicleTabs.map(func(tab) {
      let tabGroups = groups.values()
        .filter(func(g) { g.tabId == tab.id })
        .sort(func(a, b) { Nat.compare(a.sortOrder, b.sortOrder) })
        .toArray();

      let groupDataArr = tabGroups.map(func(grp) {
        let grpRows = rows.values()
          .filter(func(r) { r.groupId == grp.id })
          .sort(func(a, b) { Nat.compare(a.sortOrder, b.sortOrder) })
          .toArray();

        let rowDataArr = grpRows.map(func(row) {
          let rowCells = cells.values()
            .filter(func(c) { c.rowId == row.id })
            .sort(func(a, b) { Nat.compare(a.sortOrder, b.sortOrder) })
            .toArray();

          let cellDataArr = rowCells.map(func(cell) {
            {
              id = cell.id;
              cellType = cell.cellType;
              cellContent = cell.cellContent;
              isPrice = cell.isPrice;
              priceNote = cell.priceNote;
              sortOrder = cell.sortOrder;
            };
          });

          { id = row.id; rowType = row.rowType; sortOrder = row.sortOrder; cells = cellDataArr };
        });

        {
          id = grp.id;
          groupLabel = grp.groupLabel;
          groupIcon = grp.groupIcon;
          isDefaultOpen = grp.isDefaultOpen;
          sortOrder = grp.sortOrder;
          rows = rowDataArr;
        };
      });

      { id = tab.id; tabLabel = tab.tabLabel; tabIcon = tab.tabIcon; sortOrder = tab.sortOrder; groups = groupDataArr };
    });

    { vehicleId; tabs = tabDataArr };
  };

  public func createFusoSpecTab(
    tabs : Map.Map<Nat, FusoSpecTypes.FusoSpecTab>,
    ctr : { var val : Nat },
    vehicleId : Nat,
    tabLabel : Text,
    tabIcon : Text,
    sortOrder : Nat,
    now : Int,
  ) : FusoSpecTypes.FusoSpecTab {
    let id = ctr.val;
    ctr.val += 1;
    let tab : FusoSpecTypes.FusoSpecTab = { id; vehicleId; tabLabel; tabIcon; sortOrder; createdAt = now; updatedAt = now };
    tabs.add(id, tab);
    tab;
  };

  public func updateFusoSpecTab(
    tabs : Map.Map<Nat, FusoSpecTypes.FusoSpecTab>,
    tabId : Nat,
    tabLabel : Text,
    tabIcon : Text,
    sortOrder : Nat,
    now : Int,
  ) : FusoSpecTypes.FusoSpecTab {
    let existing = switch (tabs.get(tabId)) {
      case (?t) t;
      case null Runtime.trap("Tab not found");
    };
    let updated = { existing with tabLabel; tabIcon; sortOrder; updatedAt = now };
    tabs.add(tabId, updated);
    updated;
  };

  // Cascade-deletes groups, rows, cells
  public func deleteFusoSpecTab(
    tabs : Map.Map<Nat, FusoSpecTypes.FusoSpecTab>,
    groups : Map.Map<Nat, FusoSpecTypes.FusoSpecGroup>,
    rows : Map.Map<Nat, FusoSpecTypes.FusoSpecRow>,
    cells : Map.Map<Nat, FusoSpecTypes.FusoSpecCell>,
    tabsByVehicle : Map.Map<Nat, List.List<Nat>>,
    groupsByTab : Map.Map<Nat, List.List<Nat>>,
    rowsByGroup : Map.Map<Nat, List.List<Nat>>,
    cellsByRow : Map.Map<Nat, List.List<Nat>>,
    tabId : Nat,
  ) : Bool {
    switch (tabs.get(tabId)) {
      case null false;
      case (?tab) {
        // Cascade: delete all groups belonging to this tab
        let groupIds = switch (groupsByTab.get(tabId)) {
          case null [];
          case (?ids) ids.toArray();
        };
        for (gid in groupIds.values()) {
          let rowIds = switch (rowsByGroup.get(gid)) {
            case null [];
            case (?ids) ids.toArray();
          };
          for (rid in rowIds.values()) {
            // Delete cells for this row
            switch (cellsByRow.get(rid)) {
              case null {};
              case (?cids) {
                for (cid in cids.values()) { cells.remove(cid) };
              };
            };
            cellsByRow.remove(rid);
            rows.remove(rid);
          };
          rowsByGroup.remove(gid);
          groups.remove(gid);
        };
        groupsByTab.remove(tabId);
        // Remove tab from tabsByVehicle index
        switch (tabsByVehicle.get(tab.vehicleId)) {
          case null {};
          case (?ids) {
            let filtered = ids.filter(func(id) { id != tabId });
            tabsByVehicle.add(tab.vehicleId, filtered);
          };
        };
        tabs.remove(tabId);
        true;
      };
    };
  };

  // ── Groups ────────────────────────────────────────────────────────────────

  public func createFusoSpecGroup(
    groups : Map.Map<Nat, FusoSpecTypes.FusoSpecGroup>,
    groupsByTab : Map.Map<Nat, List.List<Nat>>,
    ctr : { var val : Nat },
    tabId : Nat,
    groupLabel : Text,
    groupIcon : Text,
    isDefaultOpen : Bool,
    sortOrder : Nat,
    now : Int,
  ) : FusoSpecTypes.FusoSpecGroup {
    let id = ctr.val;
    ctr.val += 1;
    let grp : FusoSpecTypes.FusoSpecGroup = { id; tabId; groupLabel; groupIcon; isDefaultOpen; sortOrder; createdAt = now; updatedAt = now };
    groups.add(id, grp);
    let existing = switch (groupsByTab.get(tabId)) {
      case (?ids) ids;
      case null List.empty<Nat>();
    };
    existing.add(id);
    groupsByTab.add(tabId, existing);
    grp;
  };

  public func updateFusoSpecGroup(
    groups : Map.Map<Nat, FusoSpecTypes.FusoSpecGroup>,
    groupId : Nat,
    groupLabel : Text,
    groupIcon : Text,
    isDefaultOpen : Bool,
    sortOrder : Nat,
    now : Int,
  ) : FusoSpecTypes.FusoSpecGroup {
    let existing = switch (groups.get(groupId)) {
      case (?g) g;
      case null Runtime.trap("Group not found");
    };
    let updated = { existing with groupLabel; groupIcon; isDefaultOpen; sortOrder; updatedAt = now };
    groups.add(groupId, updated);
    updated;
  };

  // Cascade-deletes rows and cells
  public func deleteFusoSpecGroup(
    groups : Map.Map<Nat, FusoSpecTypes.FusoSpecGroup>,
    rows : Map.Map<Nat, FusoSpecTypes.FusoSpecRow>,
    cells : Map.Map<Nat, FusoSpecTypes.FusoSpecCell>,
    groupsByTab : Map.Map<Nat, List.List<Nat>>,
    rowsByGroup : Map.Map<Nat, List.List<Nat>>,
    cellsByRow : Map.Map<Nat, List.List<Nat>>,
    groupId : Nat,
  ) : Bool {
    switch (groups.get(groupId)) {
      case null false;
      case (?grp) {
        // Cascade: delete all rows for this group
        let rowIds = switch (rowsByGroup.get(groupId)) {
          case null [];
          case (?ids) ids.toArray();
        };
        for (rid in rowIds.values()) {
          switch (cellsByRow.get(rid)) {
            case null {};
            case (?cids) {
              for (cid in cids.values()) { cells.remove(cid) };
            };
          };
          cellsByRow.remove(rid);
          rows.remove(rid);
        };
        rowsByGroup.remove(groupId);
        // Remove from groupsByTab index
        switch (groupsByTab.get(grp.tabId)) {
          case null {};
          case (?ids) {
            let filtered = ids.filter(func(id) { id != groupId });
            groupsByTab.add(grp.tabId, filtered);
          };
        };
        groups.remove(groupId);
        true;
      };
    };
  };

  // ── Rows ──────────────────────────────────────────────────────────────────

  public func addFusoSpecRow(
    rows : Map.Map<Nat, FusoSpecTypes.FusoSpecRow>,
    rowsByGroup : Map.Map<Nat, List.List<Nat>>,
    ctr : { var val : Nat },
    groupId : Nat,
    rowType : Text,
    sortOrder : Nat,
  ) : FusoSpecTypes.FusoSpecRow {
    let id = ctr.val;
    ctr.val += 1;
    let row : FusoSpecTypes.FusoSpecRow = { id; groupId; rowType; sortOrder };
    rows.add(id, row);
    let existing = switch (rowsByGroup.get(groupId)) {
      case (?ids) ids;
      case null List.empty<Nat>();
    };
    existing.add(id);
    rowsByGroup.add(groupId, existing);
    row;
  };

  public func updateFusoSpecRow(
    rows : Map.Map<Nat, FusoSpecTypes.FusoSpecRow>,
    rowId : Nat,
    sortOrder : Nat,
  ) : FusoSpecTypes.FusoSpecRow {
    let existing = switch (rows.get(rowId)) {
      case (?r) r;
      case null Runtime.trap("Row not found");
    };
    let updated = { existing with sortOrder };
    rows.add(rowId, updated);
    updated;
  };

  // Cascade-deletes cells
  public func deleteFusoSpecRow(
    rows : Map.Map<Nat, FusoSpecTypes.FusoSpecRow>,
    cells : Map.Map<Nat, FusoSpecTypes.FusoSpecCell>,
    rowsByGroup : Map.Map<Nat, List.List<Nat>>,
    cellsByRow : Map.Map<Nat, List.List<Nat>>,
    rowId : Nat,
  ) : Bool {
    switch (rows.get(rowId)) {
      case null false;
      case (?row) {
        // Cascade: delete all cells for this row
        switch (cellsByRow.get(rowId)) {
          case null {};
          case (?cids) {
            for (cid in cids.values()) { cells.remove(cid) };
          };
        };
        cellsByRow.remove(rowId);
        // Remove from rowsByGroup index
        switch (rowsByGroup.get(row.groupId)) {
          case null {};
          case (?ids) {
            let filtered = ids.filter(func(id) { id != rowId });
            rowsByGroup.add(row.groupId, filtered);
          };
        };
        rows.remove(rowId);
        true;
      };
    };
  };

  // ── Cells ─────────────────────────────────────────────────────────────────

  public func addFusoSpecCell(
    cells : Map.Map<Nat, FusoSpecTypes.FusoSpecCell>,
    cellsByRow : Map.Map<Nat, List.List<Nat>>,
    rows : Map.Map<Nat, FusoSpecTypes.FusoSpecRow>,
    ctr : { var val : Nat },
    rowId : Nat,
    cellType : Text,
    cellContent : Text,
    isPrice : Bool,
    priceNote : Text,
    sortOrder : Nat,
  ) : FusoSpecTypes.FusoSpecCell {
    // Validate row exists
    let row = switch (rows.get(rowId)) {
      case (?r) r;
      case null Runtime.trap("Row not found");
    };
    // Validation: price cells must contain only digits (with optional leading minus)
    if (isPrice) {
      let chars = cellContent.chars();
      var first = true;
      for (c in chars) {
        if (first and c == '-') { first := false }
        else if (c < '0' or c > '9') { Runtime.trap("Nilai harga hanya boleh berisi angka") };
        first := false;
      };
    };
    // Check cell count constraints based on rowType
    let existingCells = switch (cellsByRow.get(rowId)) {
      case (?ids) ids;
      case null List.empty<Nat>();
    };
    let currentCount = existingCells.size();
    if (row.rowType == "standard" and currentCount >= 3) {
      Runtime.trap("Baris standard wajib memiliki 3 kolom: Label, Satuan, Nilai");
    };
    if (row.rowType == "merged" and currentCount >= 1) {
      Runtime.trap("Baris gabungan wajib memiliki 1 kolom Nilai");
    };
    let id = ctr.val;
    ctr.val += 1;
    let cell : FusoSpecTypes.FusoSpecCell = { id; rowId; cellType; cellContent; isPrice; priceNote; sortOrder };
    cells.add(id, cell);
    existingCells.add(id);
    cellsByRow.add(rowId, existingCells);
    cell;
  };

  public func updateFusoSpecCell(
    cells : Map.Map<Nat, FusoSpecTypes.FusoSpecCell>,
    cellId : Nat,
    cellContent : Text,
    isPrice : Bool,
    priceNote : Text,
  ) : FusoSpecTypes.FusoSpecCell {
    let existing = switch (cells.get(cellId)) {
      case (?c) c;
      case null Runtime.trap("Cell not found");
    };
    // Validation: price cells must contain only digits
    if (isPrice) {
      let chars = cellContent.chars();
      var first = true;
      for (c in chars) {
        if (first and c == '-') { first := false }
        else if (c < '0' or c > '9') { Runtime.trap("Nilai harga hanya boleh berisi angka") };
        first := false;
      };
    };
    let updated = { existing with cellContent; isPrice; priceNote };
    cells.add(cellId, updated);
    updated;
  };

  public func deleteFusoSpecCell(
    cells : Map.Map<Nat, FusoSpecTypes.FusoSpecCell>,
    cellsByRow : Map.Map<Nat, List.List<Nat>>,
    cellId : Nat,
  ) : Bool {
    switch (cells.get(cellId)) {
      case null false;
      case (?cell) {
        switch (cellsByRow.get(cell.rowId)) {
          case null {};
          case (?ids) {
            let filtered = ids.filter(func(id) { id != cellId });
            cellsByRow.add(cell.rowId, filtered);
          };
        };
        cells.remove(cellId);
        true;
      };
    };
  };

  // ── Reorder helpers ───────────────────────────────────────────────────────

  public func reorderFusoSpecTabs(
    tabs : Map.Map<Nat, FusoSpecTypes.FusoSpecTab>,
    vehicleId : Nat,
    tabIds : [Nat],
  ) : Bool {
    ignore vehicleId;
    var order : Nat = 0;
    for (id in tabIds.values()) {
      switch (tabs.get(id)) {
        case null {};
        case (?tab) {
          tabs.add(id, { tab with sortOrder = order });
          order += 1;
        };
      };
    };
    true;
  };

  public func reorderFusoSpecGroups(
    groups : Map.Map<Nat, FusoSpecTypes.FusoSpecGroup>,
    tabId : Nat,
    groupIds : [Nat],
  ) : Bool {
    ignore tabId;
    var order : Nat = 0;
    for (id in groupIds.values()) {
      switch (groups.get(id)) {
        case null {};
        case (?grp) {
          groups.add(id, { grp with sortOrder = order });
          order += 1;
        };
      };
    };
    true;
  };

  public func reorderFusoSpecRows(
    rows : Map.Map<Nat, FusoSpecTypes.FusoSpecRow>,
    groupId : Nat,
    rowIds : [Nat],
  ) : Bool {
    ignore groupId;
    var order : Nat = 0;
    for (id in rowIds.values()) {
      switch (rows.get(id)) {
        case null {};
        case (?row) {
          rows.add(id, { row with sortOrder = order });
          order += 1;
        };
      };
    };
    true;
  };

};
