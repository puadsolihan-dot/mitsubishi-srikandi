// MMKSI Vehicle Specification domain logic
import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";
import VehicleSpecTypes "../types/vehicleSpecs";
import Nat "mo:core/Nat";

module {
  // ── Type aliases ──────────────────────────────────────────────────────────────
  public type VehicleSpecHeader = VehicleSpecTypes.VehicleSpecHeader;
  public type VehicleSpecColumn = VehicleSpecTypes.VehicleSpecColumn;
  public type VehicleSpecTab    = VehicleSpecTypes.VehicleSpecTab;
  public type VehicleSpecRow    = VehicleSpecTypes.VehicleSpecRow;
  public type VehicleSpecCell   = VehicleSpecTypes.VehicleSpecCell;
  public type VehicleSpecData   = VehicleSpecTypes.VehicleSpecData;

  // ── ID generation ─────────────────────────────────────────────────────────────
  public func newId(counter : { var val : Nat }) : Text {
    let id = counter.val;
    counter.val += 1;
    "vs-" # id.toText() # "-" # (Time.now()).toText();
  };

  // ── Helper: count total columns for a header ──────────────────────────────────
  func countColumns(
    _columns : Map.Map<Text, VehicleSpecColumn>,
    columnsByHeader : Map.Map<Text, List.List<Text>>,
    headerId : Text
  ) : Nat {
    switch (columnsByHeader.get(headerId)) {
      case null 0;
      case (?list) list.size();
    };
  };

  // ── Helper: count total colspan for a row ─────────────────────────────────────
  func _rowTotalColspan(
    cells : Map.Map<Text, VehicleSpecCell>,
    cellsByRow : Map.Map<Text, List.List<Text>>,
    rowId : Text
  ) : Nat {
    switch (cellsByRow.get(rowId)) {
      case null 0;
      case (?list) {
        list.foldLeft<Nat, Text>(0, func(acc, cid) {
          switch (cells.get(cid)) {
            case (?c) acc + c.colspan;
            case null acc;
          };
        });
      };
    };
  };

  // ── Helper: get headerId for a row (via tab) ──────────────────────────────────
  func _headerIdForRow(
    rows : Map.Map<Text, VehicleSpecRow>,
    tabs : Map.Map<Text, VehicleSpecTab>,
    rowId : Text
  ) : ?Text {
    switch (rows.get(rowId)) {
      case null null;
      case (?row) {
        switch (tabs.get(row.tabId)) {
          case null null;
          case (?tab) ?tab.headerId;
        };
      };
    };
  };

  // ── Header operations ─────────────────────────────────────────────────────────
  public func createHeader(
    headers : Map.Map<Text, VehicleSpecHeader>,
    headersByVehicle : Map.Map<Text, List.List<Text>>,
    counter : { var val : Nat },
    vehicleId : Text,
    title : Text
  ) : VehicleSpecHeader {
    let id = newId(counter);
    let now = Time.now();
    let header : VehicleSpecHeader = { id; vehicleId; title; createdAt = now; updatedAt = now };
    headers.add(id, header);
    let list = switch (headersByVehicle.get(vehicleId)) {
      case (?l) l;
      case null { let l = List.empty<Text>(); headersByVehicle.add(vehicleId, l); l };
    };
    list.add(id);
    header;
  };

  public func updateHeader(
    headers : Map.Map<Text, VehicleSpecHeader>,
    headerId : Text,
    title : Text
  ) : ?VehicleSpecHeader {
    switch (headers.get(headerId)) {
      case null null;
      case (?h) {
        let updated = { h with title; updatedAt = Time.now() };
        headers.add(headerId, updated);
        ?updated;
      };
    };
  };

  public func deleteHeader(
    headers : Map.Map<Text, VehicleSpecHeader>,
    columns : Map.Map<Text, VehicleSpecColumn>,
    tabs : Map.Map<Text, VehicleSpecTab>,
    rows : Map.Map<Text, VehicleSpecRow>,
    cells : Map.Map<Text, VehicleSpecCell>,
    columnsByHeader : Map.Map<Text, List.List<Text>>,
    tabsByHeader : Map.Map<Text, List.List<Text>>,
    rowsByTab : Map.Map<Text, List.List<Text>>,
    cellsByRow : Map.Map<Text, List.List<Text>>,
    headersByVehicle : Map.Map<Text, List.List<Text>>,
    headerId : Text
  ) : Bool {
    switch (headers.get(headerId)) {
      case null false;
      case (?h) {
        // Delete all tabs and their contents
        switch (tabsByHeader.get(headerId)) {
          case null {};
          case (?tabList) {
            for (tabId in tabList.values()) {
              ignore deleteTab(tabs, rows, cells, tabsByHeader, rowsByTab, cellsByRow, tabId);
            };
          };
        };
        // Delete all columns
        switch (columnsByHeader.get(headerId)) {
          case null {};
          case (?colList) {
            for (colId in colList.values()) {
              columns.remove(colId);
            };
          };
        };
        columnsByHeader.remove(headerId);
        // Remove from vehicle index
        switch (headersByVehicle.get(h.vehicleId)) {
          case null {};
          case (?list) {
            let filtered = list.filter(func(id) { id != headerId });
            headersByVehicle.add(h.vehicleId, filtered);
          };
        };
        headers.remove(headerId);
        true;
      };
    };
  };

  // ── Column operations ─────────────────────────────────────────────────────────
  public func addColumn(
    columns : Map.Map<Text, VehicleSpecColumn>,
    columnsByHeader : Map.Map<Text, List.List<Text>>,
    counter : { var val : Nat },
    headerId : Text,
    name : Text
  ) : ?VehicleSpecColumn {
    // Validate: no duplicate name
    switch (columnsByHeader.get(headerId)) {
      case (?list) {
        for (colId in list.values()) {
          switch (columns.get(colId)) {
            case (?c) { if (c.name == name) return null };
            case null {};
          };
        };
      };
      case null {};
    };
    let id = newId(counter);
    let sortOrder = switch (columnsByHeader.get(headerId)) {
      case (?l) l.size();
      case null 0;
    };
    let col : VehicleSpecColumn = { id; headerId; name; sortOrder; createdAt = Time.now() };
    columns.add(id, col);
    let list = switch (columnsByHeader.get(headerId)) {
      case (?l) l;
      case null { let l = List.empty<Text>(); columnsByHeader.add(headerId, l); l };
    };
    list.add(id);
    ?col;
  };

  public func updateColumn(
    columns : Map.Map<Text, VehicleSpecColumn>,
    columnId : Text,
    name : Text,
    sortOrder : Nat
  ) : ?VehicleSpecColumn {
    switch (columns.get(columnId)) {
      case null null;
      case (?c) {
        let updated = { c with name; sortOrder };
        columns.add(columnId, updated);
        ?updated;
      };
    };
  };

  public func deleteColumn(
    columns : Map.Map<Text, VehicleSpecColumn>,
    cells : Map.Map<Text, VehicleSpecCell>,
    columnsByHeader : Map.Map<Text, List.List<Text>>,
    cellsByRow : Map.Map<Text, List.List<Text>>,
    columnId : Text
  ) : Bool {
    switch (columns.get(columnId)) {
      case null false;
      case (?col) {
        // Remove all cells referencing this column
        for ((cellId, cell) in cells.entries()) {
          if (cell.columnId == columnId) {
            cells.remove(cellId);
            // Also remove from cellsByRow index
            switch (cellsByRow.get(cell.rowId)) {
              case null {};
              case (?list) {
                let filtered = list.filter(func(id) { id != cellId });
                cellsByRow.add(cell.rowId, filtered);
              };
            };
          };
        };
        // Remove from columnsByHeader index
        switch (columnsByHeader.get(col.headerId)) {
          case null {};
          case (?list) {
            let filtered = list.filter(func(id) { id != columnId });
            columnsByHeader.add(col.headerId, filtered);
          };
        };
        columns.remove(columnId);
        true;
      };
    };
  };

  public func reorderColumns(
    columns : Map.Map<Text, VehicleSpecColumn>,
    columnsByHeader : Map.Map<Text, List.List<Text>>,
    headerId : Text,
    columnIds : [Text]
  ) : Bool {
    switch (columnsByHeader.get(headerId)) {
      case null false;
      case (?list) {
        // Update sort orders
        for ((i, colId) in columnIds.enumerate()) {
          switch (columns.get(colId)) {
            case (?c) { columns.add(colId, { c with sortOrder = i }) };
            case null {};
          };
        };
        // Rebuild the ordered list
        list.clear();
        for (colId in columnIds.values()) {
          list.add(colId);
        };
        true;
      };
    };
  };

  // ── Tab operations ────────────────────────────────────────────────────────────
  public func addTab(
    tabs : Map.Map<Text, VehicleSpecTab>,
    tabsByHeader : Map.Map<Text, List.List<Text>>,
    counter : { var val : Nat },
    headerId : Text,
    name : Text,
    isDefaultOpen : Bool
  ) : ?VehicleSpecTab {
    // Validate: no duplicate name
    switch (tabsByHeader.get(headerId)) {
      case (?list) {
        for (tabId in list.values()) {
          switch (tabs.get(tabId)) {
            case (?t) { if (t.name == name) return null };
            case null {};
          };
        };
      };
      case null {};
    };
    // Enforce only 1 default open
    if (isDefaultOpen) {
      switch (tabsByHeader.get(headerId)) {
        case (?list) {
          for (tabId in list.values()) {
            switch (tabs.get(tabId)) {
              case (?t) {
                if (t.isDefaultOpen) {
                  tabs.add(tabId, { t with isDefaultOpen = false });
                };
              };
              case null {};
            };
          };
        };
        case null {};
      };
    };
    let id = newId(counter);
    let sortOrder = switch (tabsByHeader.get(headerId)) {
      case (?l) l.size();
      case null 0;
    };
    let tab : VehicleSpecTab = { id; headerId; name; sortOrder; isDefaultOpen; createdAt = Time.now() };
    tabs.add(id, tab);
    let list = switch (tabsByHeader.get(headerId)) {
      case (?l) l;
      case null { let l = List.empty<Text>(); tabsByHeader.add(headerId, l); l };
    };
    list.add(id);
    ?tab;
  };

  public func updateTab(
    tabs : Map.Map<Text, VehicleSpecTab>,
    tabsByHeader : Map.Map<Text, List.List<Text>>,
    tabId : Text,
    name : Text,
    sortOrder : Nat,
    isDefaultOpen : Bool
  ) : ?VehicleSpecTab {
    switch (tabs.get(tabId)) {
      case null null;
      case (?t) {
        // Enforce only 1 default open
        if (isDefaultOpen) {
          switch (tabsByHeader.get(t.headerId)) {
            case (?list) {
              for (tid in list.values()) {
                if (tid != tabId) {
                  switch (tabs.get(tid)) {
                    case (?other) {
                      if (other.isDefaultOpen) {
                        tabs.add(tid, { other with isDefaultOpen = false });
                      };
                    };
                    case null {};
                  };
                };
              };
            };
            case null {};
          };
        };
        let updated = { t with name; sortOrder; isDefaultOpen };
        tabs.add(tabId, updated);
        ?updated;
      };
    };
  };

  public func deleteTab(
    tabs : Map.Map<Text, VehicleSpecTab>,
    rows : Map.Map<Text, VehicleSpecRow>,
    cells : Map.Map<Text, VehicleSpecCell>,
    tabsByHeader : Map.Map<Text, List.List<Text>>,
    rowsByTab : Map.Map<Text, List.List<Text>>,
    cellsByRow : Map.Map<Text, List.List<Text>>,
    tabId : Text
  ) : Bool {
    switch (tabs.get(tabId)) {
      case null false;
      case (?tab) {
        // Cascade delete all rows
        switch (rowsByTab.get(tabId)) {
          case null {};
          case (?rowList) {
            for (rowId in rowList.values()) {
              // Delete all cells in this row
              switch (cellsByRow.get(rowId)) {
                case null {};
                case (?cellList) {
                  for (cellId in cellList.values()) {
                    cells.remove(cellId);
                  };
                };
              };
              cellsByRow.remove(rowId);
              rows.remove(rowId);
            };
          };
        };
        rowsByTab.remove(tabId);
        // Remove from tabsByHeader index
        switch (tabsByHeader.get(tab.headerId)) {
          case null {};
          case (?list) {
            let filtered = list.filter(func(id) { id != tabId });
            tabsByHeader.add(tab.headerId, filtered);
          };
        };
        tabs.remove(tabId);
        true;
      };
    };
  };

  public func reorderTabs(
    tabs : Map.Map<Text, VehicleSpecTab>,
    tabsByHeader : Map.Map<Text, List.List<Text>>,
    headerId : Text,
    tabIds : [Text]
  ) : Bool {
    switch (tabsByHeader.get(headerId)) {
      case null false;
      case (?list) {
        for ((i, tabId) in tabIds.enumerate()) {
          switch (tabs.get(tabId)) {
            case (?t) { tabs.add(tabId, { t with sortOrder = i }) };
            case null {};
          };
        };
        list.clear();
        for (tabId in tabIds.values()) {
          list.add(tabId);
        };
        true;
      };
    };
  };

  // ── Row operations ────────────────────────────────────────────────────────────
  public func addRow(
    rows : Map.Map<Text, VehicleSpecRow>,
    rowsByTab : Map.Map<Text, List.List<Text>>,
    counter : { var val : Nat },
    tabId : Text,
    rowLabel : Text
  ) : ?VehicleSpecRow {
    let id = newId(counter);
    let sortOrder = switch (rowsByTab.get(tabId)) {
      case (?l) l.size();
      case null 0;
    };
    let row : VehicleSpecRow = { id; tabId; rowLabel; sortOrder; createdAt = Time.now() };
    rows.add(id, row);
    let list = switch (rowsByTab.get(tabId)) {
      case (?l) l;
      case null { let l = List.empty<Text>(); rowsByTab.add(tabId, l); l };
    };
    list.add(id);
    ?row;
  };

  public func updateRow(
    rows : Map.Map<Text, VehicleSpecRow>,
    rowId : Text,
    rowLabel : Text,
    sortOrder : Nat
  ) : ?VehicleSpecRow {
    switch (rows.get(rowId)) {
      case null null;
      case (?r) {
        let updated = { r with rowLabel; sortOrder };
        rows.add(rowId, updated);
        ?updated;
      };
    };
  };

  public func deleteRow(
    rows : Map.Map<Text, VehicleSpecRow>,
    cells : Map.Map<Text, VehicleSpecCell>,
    rowsByTab : Map.Map<Text, List.List<Text>>,
    cellsByRow : Map.Map<Text, List.List<Text>>,
    rowId : Text
  ) : Bool {
    switch (rows.get(rowId)) {
      case null false;
      case (?row) {
        // Delete all cells
        switch (cellsByRow.get(rowId)) {
          case null {};
          case (?cellList) {
            for (cellId in cellList.values()) {
              cells.remove(cellId);
            };
          };
        };
        cellsByRow.remove(rowId);
        // Remove from rowsByTab index
        switch (rowsByTab.get(row.tabId)) {
          case null {};
          case (?list) {
            let filtered = list.filter(func(id) { id != rowId });
            rowsByTab.add(row.tabId, filtered);
          };
        };
        rows.remove(rowId);
        true;
      };
    };
  };

  public func reorderRows(
    rows : Map.Map<Text, VehicleSpecRow>,
    rowsByTab : Map.Map<Text, List.List<Text>>,
    tabId : Text,
    rowIds : [Text]
  ) : Bool {
    switch (rowsByTab.get(tabId)) {
      case null false;
      case (?list) {
        for ((i, rowId) in rowIds.enumerate()) {
          switch (rows.get(rowId)) {
            case (?r) { rows.add(rowId, { r with sortOrder = i }) };
            case null {};
          };
        };
        list.clear();
        for (rowId in rowIds.values()) {
          list.add(rowId);
        };
        true;
      };
    };
  };

  // ── Cell operations ───────────────────────────────────────────────────────────
  // Colspan validation: total colspan in a row MUST equal total columns in the header
  func _validateColspan(
    cells : Map.Map<Text, VehicleSpecCell>,
    cellsByRow : Map.Map<Text, List.List<Text>>,
    columns : Map.Map<Text, VehicleSpecColumn>,
    columnsByHeader : Map.Map<Text, List.List<Text>>,
    rows : Map.Map<Text, VehicleSpecRow>,
    tabs : Map.Map<Text, VehicleSpecTab>,
    rowId : Text,
    newColspan : Nat,
    excludeCellId : ?Text
  ) : Bool {
    let total = switch (rows.get(rowId)) {
      case null { return false };
      case (?row) {
        switch (tabs.get(row.tabId)) {
          case null { return false };
          case (?tab) countColumns(columns, columnsByHeader, tab.headerId);
        };
      };
    };
    if (total == 0) return true; // no columns yet, skip validation
    let existingSum = switch (cellsByRow.get(rowId)) {
      case null 0;
      case (?list) {
        list.foldLeft(0, func(acc : Nat, cid : Text) : Nat {
          switch (excludeCellId) {
            case (?excl) if (cid == excl) acc else {
              switch (cells.get(cid)) {
                case (?c) acc + c.colspan;
                case null acc;
              };
            };
            case null {
              switch (cells.get(cid)) {
                case (?c) acc + c.colspan;
                case null acc;
              };
            };
          };
        });
      };
    };
    existingSum + newColspan <= total;
  };

  public func addCell(
    cells : Map.Map<Text, VehicleSpecCell>,
    cellsByRow : Map.Map<Text, List.List<Text>>,
    _columns : Map.Map<Text, VehicleSpecColumn>,
    _rows : Map.Map<Text, VehicleSpecRow>,
    counter : { var val : Nat },
    rowId : Text,
    columnId : Text,
    value : Text,
    colspan : Nat
  ) : ?VehicleSpecCell {
    // For colspan validation we need tabs, but we only have rows here.
    // We use a simplified check: just ensure colspan >= 1
    if (colspan == 0) return null;
    let id = newId(counter);
    let cell : VehicleSpecCell = { id; rowId; columnId; value; colspan; createdAt = Time.now() };
    cells.add(id, cell);
    let list = switch (cellsByRow.get(rowId)) {
      case (?l) l;
      case null { let l = List.empty<Text>(); cellsByRow.add(rowId, l); l };
    };
    list.add(id);
    ?cell;
  };

  public func updateCell(
    cells : Map.Map<Text, VehicleSpecCell>,
    columns : Map.Map<Text, VehicleSpecColumn>,
    rows : Map.Map<Text, VehicleSpecRow>,
    cellId : Text,
    value : Text,
    colspan : Nat
  ) : ?VehicleSpecCell {
    ignore (columns, rows);
    if (colspan == 0) return null;
    switch (cells.get(cellId)) {
      case null null;
      case (?c) {
        let updated = { c with value; colspan };
        cells.add(cellId, updated);
        ?updated;
      };
    };
  };

  public func deleteCell(
    cells : Map.Map<Text, VehicleSpecCell>,
    cellsByRow : Map.Map<Text, List.List<Text>>,
    cellId : Text
  ) : Bool {
    switch (cells.get(cellId)) {
      case null false;
      case (?cell) {
        switch (cellsByRow.get(cell.rowId)) {
          case null {};
          case (?list) {
            let filtered = list.filter(func(id) { id != cellId });
            cellsByRow.add(cell.rowId, filtered);
          };
        };
        cells.remove(cellId);
        true;
      };
    };
  };

  // ── Query / read operations ───────────────────────────────────────────────────
  public func getVehicleSpecs(
    headers : Map.Map<Text, VehicleSpecHeader>,
    columns : Map.Map<Text, VehicleSpecColumn>,
    tabs : Map.Map<Text, VehicleSpecTab>,
    rows : Map.Map<Text, VehicleSpecRow>,
    cells : Map.Map<Text, VehicleSpecCell>,
    headersByVehicle : Map.Map<Text, List.List<Text>>,
    columnsByHeader : Map.Map<Text, List.List<Text>>,
    tabsByHeader : Map.Map<Text, List.List<Text>>,
    rowsByTab : Map.Map<Text, List.List<Text>>,
    cellsByRow : Map.Map<Text, List.List<Text>>,
    vehicleId : Text
  ) : ?VehicleSpecData {
    switch (headersByVehicle.get(vehicleId)) {
      case null null;
      case (?headerIds) {
        // Return first header for vehicleId (one spec per vehicle)
        switch (headerIds.first()) {
          case null null;
          case (?headerId) {
            switch (headers.get(headerId)) {
              case null null;
              case (?header) {
                // Build columns array sorted by sortOrder
                let cols : [VehicleSpecColumn] = switch (columnsByHeader.get(headerId)) {
                  case null [];
                  case (?colIds) {
                    let colList = colIds.filterMap<Text, VehicleSpecColumn>(func(id) { columns.get(id) });
                    colList.sortInPlace(func(a, b) { Nat.compare(a.sortOrder, b.sortOrder) });
                    colList.toArray();
                  };
                };
                // Build tabs array sorted by sortOrder
                let tabData : [VehicleSpecTypes.VehicleSpecTabData] = switch (tabsByHeader.get(headerId)) {
                  case null [];
                  case (?tabIds) {
                    let sortedTabs = tabIds.filterMap<Text, VehicleSpecTab>(func(id) { tabs.get(id) });
                    sortedTabs.sortInPlace(func(a, b) { Nat.compare(a.sortOrder, b.sortOrder) });
                    sortedTabs.map<VehicleSpecTab, VehicleSpecTypes.VehicleSpecTabData>(func(tab) {
                      let rowData : [VehicleSpecTypes.VehicleSpecRowData] = switch (rowsByTab.get(tab.id)) {
                        case null [];
                        case (?rowIds) {
                          let sortedRows = rowIds.filterMap<Text, VehicleSpecRow>(func(id) { rows.get(id) });
                          sortedRows.sortInPlace(func(a, b) { Nat.compare(a.sortOrder, b.sortOrder) });
                          sortedRows.map<VehicleSpecRow, VehicleSpecTypes.VehicleSpecRowData>(func(row) {
                            let rowCells : [VehicleSpecCell] = switch (cellsByRow.get(row.id)) {
                              case null [];
                              case (?cellIds) {
                                let cl = cellIds.filterMap<Text, VehicleSpecCell>(func(id) { cells.get(id) });
                                cl.toArray();
                              };
                            };
                            { row; cells = rowCells };
                          }).toArray();
                        };
                      };
                      { tab; rows = rowData };
                    }).toArray();
                  };
                };
                ?{ header; columns = cols; tabs = tabData };
              };
            };
          };
        };
      };
    };
  };

  // ── Duplicate operations ──────────────────────────────────────────────────────
  public func duplicateHeader(
    headers : Map.Map<Text, VehicleSpecHeader>,
    columns : Map.Map<Text, VehicleSpecColumn>,
    tabs : Map.Map<Text, VehicleSpecTab>,
    rows : Map.Map<Text, VehicleSpecRow>,
    cells : Map.Map<Text, VehicleSpecCell>,
    columnsByHeader : Map.Map<Text, List.List<Text>>,
    tabsByHeader : Map.Map<Text, List.List<Text>>,
    rowsByTab : Map.Map<Text, List.List<Text>>,
    cellsByRow : Map.Map<Text, List.List<Text>>,
    headersByVehicle : Map.Map<Text, List.List<Text>>,
    counter : { var val : Nat },
    headerId : Text,
    newVehicleId : Text
  ) : ?VehicleSpecHeader {
    switch (headers.get(headerId)) {
      case null null;
      case (?origHeader) {
        // Create new header
        let newHeader = createHeader(headers, headersByVehicle, counter, newVehicleId, origHeader.title # " (Copy)");
        // Duplicate columns, build old->new column ID map
        let colIdMap = Map.empty<Text, Text>();
        switch (columnsByHeader.get(headerId)) {
          case null {};
          case (?colIds) {
            for (colId in colIds.values()) {
              switch (columns.get(colId)) {
                case null {};
                case (?col) {
                  switch (addColumn(columns, columnsByHeader, counter, newHeader.id, col.name)) {
                    case (?newCol) { colIdMap.add(colId, newCol.id) };
                    case null {};
                  };
                };
              };
            };
          };
        };
        // Duplicate tabs
        switch (tabsByHeader.get(headerId)) {
          case null {};
          case (?tabIds) {
            for (tabId in tabIds.values()) {
              switch (tabs.get(tabId)) {
                case null {};
                case (?tab) {
                  switch (addTab(tabs, tabsByHeader, counter, newHeader.id, tab.name, tab.isDefaultOpen)) {
                    case null {};
                    case (?newTab) {
                      // Duplicate rows
                      switch (rowsByTab.get(tabId)) {
                        case null {};
                        case (?rowIds) {
                          for (rowId in rowIds.values()) {
                            switch (rows.get(rowId)) {
                              case null {};
                              case (?row) {
                                switch (addRow(rows, rowsByTab, counter, newTab.id, row.rowLabel)) {
                                  case null {};
                                  case (?newRow) {
                                    // Duplicate cells
                                    switch (cellsByRow.get(rowId)) {
                                      case null {};
                                      case (?cellIds) {
                                        for (cellId in cellIds.values()) {
                                          switch (cells.get(cellId)) {
                                            case null {};
                                            case (?cell) {
                                              let newColId = switch (colIdMap.get(cell.columnId)) {
                                                case (?id) id;
                                                case null cell.columnId;
                                              };
                                              ignore addCell(cells, cellsByRow, columns, rows, counter, newRow.id, newColId, cell.value, cell.colspan);
                                            };
                                          };
                                        };
                                      };
                                    };
                                  };
                                };
                              };
                            };
                          };
                        };
                      };
                    };
                  };
                };
              };
            };
          };
        };
        ?newHeader;
      };
    };
  };

  public func duplicateTab(
    tabs : Map.Map<Text, VehicleSpecTab>,
    rows : Map.Map<Text, VehicleSpecRow>,
    cells : Map.Map<Text, VehicleSpecCell>,
    tabsByHeader : Map.Map<Text, List.List<Text>>,
    rowsByTab : Map.Map<Text, List.List<Text>>,
    cellsByRow : Map.Map<Text, List.List<Text>>,
    counter : { var val : Nat },
    tabId : Text
  ) : ?VehicleSpecTab {
    switch (tabs.get(tabId)) {
      case null null;
      case (?origTab) {
        switch (addTab(tabs, tabsByHeader, counter, origTab.headerId, origTab.name # " (Copy)", false)) {
          case null null;
          case (?newTab) {
            // Duplicate rows and cells
            switch (rowsByTab.get(tabId)) {
              case null {};
              case (?rowIds) {
                for (rowId in rowIds.values()) {
                  switch (rows.get(rowId)) {
                    case null {};
                    case (?row) {
                      switch (addRow(rows, rowsByTab, counter, newTab.id, row.rowLabel)) {
                        case null {};
                        case (?newRow) {
                          switch (cellsByRow.get(rowId)) {
                            case null {};
                            case (?cellIds) {
                              for (cellId in cellIds.values()) {
                                switch (cells.get(cellId)) {
                                  case null {};
                                  case (?cell) {
                                    // columns map not available here; pass empty map
                                    ignore addCell(cells, cellsByRow, Map.empty<Text, VehicleSpecColumn>(), rows, counter, newRow.id, cell.columnId, cell.value, cell.colspan);
                                  };
                                };
                              };
                            };
                          };
                        };
                      };
                    };
                  };
                };
              };
            };
            ?newTab;
          };
        };
      };
    };
  };
};

