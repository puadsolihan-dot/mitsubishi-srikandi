import { createActor } from "@/backend";
import type {
  VehicleSpecCell,
  VehicleSpecColumn,
  VehicleSpecData,
  VehicleSpecHeader,
  VehicleSpecRow,
  VehicleSpecTab,
} from "@/backend";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate, useParams } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  ChevronRight,
  Copy,
  Eye,
  Pencil,
  Plus,
  Save,
  Trash2,
  X,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";

// ─── Local Types ──────────────────────────────────────────────────────────────

interface LocalColumn {
  id: string;
  name: string;
  sortOrder: number;
  isNew?: boolean;
}

interface LocalCell {
  columnId: string;
  value: string;
  colspan: number;
  merged: boolean; // UI only
}

interface LocalRow {
  id: string;
  label: string;
  sortOrder: number;
  cells: LocalCell[];
  isNew?: boolean;
}

interface LocalTab {
  id: string;
  name: string;
  sortOrder: number;
  isDefaultOpen: boolean;
  rows: LocalRow[];
  isNew?: boolean;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function buildSpecHtml(
  header: VehicleSpecHeader,
  columns: VehicleSpecColumn[],
  tabs: LocalTab[],
): string {
  const totalCols = columns.length + 1;
  const colPct =
    columns.length > 0 ? ((100 - 34) / columns.length).toFixed(1) : "22";
  const colgroup = `<col style="width:34%">${columns.map(() => `<col style="width:${colPct}%">`).join("")}`;

  const tabRows = tabs
    .map((tab) => {
      const isOpen = tab.isDefaultOpen;
      const rowCount = tab.rows.length;
      const dataRows = tab.rows
        .map((row, ri) => {
          const bg = ri % 2 === 0 ? "w" : "g";
          const hasLabel = row.label.trim() !== "";
          const singleMerge =
            !hasLabel &&
            row.cells.length === 1 &&
            row.cells[0].colspan === columns.length;
          if (singleMerge) {
            return `<tr class="dr ${bg}"><td colspan="${totalCols}">${row.cells[0].value}</td></tr>`;
          }
          const cellHtml = row.cells
            .filter((c) => c.value !== "__merged__")
            .map((c) =>
              c.colspan > 1
                ? `<td colspan="${c.colspan}">${c.value}</td>`
                : `<td>${c.value}</td>`,
            )
            .join("");
          return `<tr class="dr ${bg}"><td>${row.label}</td>${cellHtml}</tr>`;
        })
        .join("");

      return `<tr class="st${isOpen ? " on" : ""}" onclick="st(this)"><td colspan="${totalCols}"><div style="display:flex;align-items:center;justify-content:space-between"><div class="sl"><span class="sn">${tab.name}</span><div class="sb"></div></div><div class="sr"><svg class="sc" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg></div></div></td></tr><tr class="bw"><td colspan="${totalCols}"><div class="bd${isOpen ? " on" : ""}"${isOpen ? ` style="max-height:${rowCount * 38}px"` : ""}><table><colgroup>${colgroup}</colgroup><tbody>${dataRows}</tbody></table></div></td></tr>`;
    })
    .join("");

  const headerTh = `<th></th>${columns.map((c) => `<th>${c.name}</th>`).join("")}`;

  return `<div class="spec-wrap"><h2 style="font-weight:800;font-size:13px;letter-spacing:.15em;text-transform:uppercase;margin:0 0 10px;color:#1a1a1a">${header.title}</h2><div class="spec-scr"><table><colgroup>${colgroup}</colgroup><thead><tr class="sh">${headerTh}</tr></thead><tbody>${tabRows}</tbody></table></div><p style="font-size:11px;color:#888;font-style:italic;margin-top:6px">*Untuk spesifikasi lengkap hubungi sales atau download Brosur.</p></div>`;
}

const SPEC_CSS = `.spec-wrap{font-family:'Plus Jakarta Sans',system-ui,sans-serif}.spec-wrap table{border-collapse:collapse;width:100%;min-width:640px;font-size:13px}.spec-scr{overflow-x:auto;-webkit-overflow-scrolling:touch}.spec-scr::-webkit-scrollbar{display:none}.spec-scr{-ms-overflow-style:none;scrollbar-width:none}.spec-wrap .sh{background:#CC0000;color:#fff;box-shadow:0 3px 16px rgba(204,0,0,.25)}.spec-wrap .sh th{padding:8px 16px;font-weight:700;text-align:center;border-bottom:1px solid #990000}.spec-wrap .sh th:first-child{text-align:left}.spec-wrap .sh th+th{border-left:1px solid #990000}.spec-wrap .st{cursor:pointer;transition:background-color 250ms ease,color 250ms ease;border-bottom:1px solid #c8c8cc;background:#e5e5e7;color:#1a1a1a}.spec-wrap .st:hover{background:#dbdbdf}.spec-wrap .st.on{border-bottom-color:#e5e5e5;background:#1a1c1e;color:#fff;box-shadow:0 3px 12px rgba(0,0,0,.2)}.spec-wrap .st td{padding:8px 16px}.spec-wrap .sl{display:flex;align-items:center}.spec-wrap .sn{font-weight:700;font-size:13px;letter-spacing:.14em}.spec-wrap .sb{width:0;height:0;border-radius:2px;background:#CC0000;margin-left:0;flex-shrink:0;transition:width .25s cubic-bezier(.34,1.56,.64,1) .05s,height .25s cubic-bezier(.34,1.56,.64,1) .05s,margin .25s cubic-bezier(.34,1.56,.64,1) .05s}.spec-wrap .st.on .sb{width:6px;height:6px;margin-left:10px}.spec-wrap .sc{width:14px;height:14px;opacity:.35;transition:transform .35s cubic-bezier(.34,1.56,.64,1),opacity .25s ease}.spec-wrap .st.on .sc{transform:rotate(180deg);opacity:.6}.spec-wrap .bw{padding:0;border:0;background:transparent}.spec-wrap .bd{max-height:0;overflow:hidden;transition:max-height .5s cubic-bezier(.32,.72,0,1);opacity:0}.spec-wrap .bd.on{opacity:1}.spec-wrap .dr{opacity:0;transform:translateX(10px);transition:opacity .3s,transform .3s}.spec-wrap .dr.v{opacity:1;transform:translateX(0)}.spec-wrap .dr td{padding:8px 16px;color:#404040;border-left:1px solid #e5e5e5;text-align:center}.spec-wrap .dr td:first-child{padding-left:24px;text-align:left;color:#555;border-left:none}.spec-wrap .w{background:#fff}.spec-wrap .g{background:#f9fafb}.spec-wrap .dr+.dr{border-top:1px solid #f0f0f0}.spec-wrap .sr{display:flex;align-items:center;justify-content:flex-end}`;
const SPEC_JS = `function st(e){var a=e.classList.contains('on'),t=document.querySelectorAll('.spec-wrap .st'),b=document.querySelectorAll('.spec-wrap .bd'),r=document.querySelectorAll('.spec-wrap .dr');t.forEach(function(x){x.classList.remove('on')});b.forEach(function(x){x.classList.remove('on');x.style.maxHeight='0'});r.forEach(function(x){x.classList.remove('v')});if(!a){e.classList.add('on');var d=e.nextElementSibling.querySelector('.bd');d.classList.add('on');var rows=d.querySelectorAll('.dr');d.style.maxHeight=rows.length*38+'px';requestAnimationFrame(function(){requestAnimationFrame(function(){rows.forEach(function(x){x.classList.add('v')})})})}}`;

// ─── Row Editor Component ─────────────────────────────────────────────────────

function RowEditor({
  tab,
  columns,
  onSave,
  onCancel,
}: {
  tab: LocalTab;
  columns: LocalColumn[];
  onSave: (updated: LocalTab) => void;
  onCancel: () => void;
}) {
  const [rows, setRows] = useState<LocalRow[]>(tab.rows);

  const totalCols = columns.length;

  const addRow = () => {
    const newRow: LocalRow = {
      id: `new-${Date.now()}`,
      label: "",
      sortOrder: rows.length,
      cells: columns.map((c) => ({
        columnId: c.id,
        value: "",
        colspan: 1,
        merged: false,
      })),
      isNew: true,
    };
    setRows((r) => [...r, newRow]);
  };

  const deleteRow = (idx: number) =>
    setRows((r) => r.filter((_, i) => i !== idx));

  const moveRow = (idx: number, dir: -1 | 1) => {
    setRows((r) => {
      const arr = [...r];
      const target = idx + dir;
      if (target < 0 || target >= arr.length) return arr;
      [arr[idx], arr[target]] = [arr[target], arr[idx]];
      return arr.map((row, i) => ({ ...row, sortOrder: i }));
    });
  };

  const updateLabel = (idx: number, val: string) => {
    setRows((r) =>
      r.map((row, i) => (i === idx ? { ...row, label: val } : row)),
    );
  };

  const updateCell = (
    rowIdx: number,
    colIdx: number,
    field: keyof LocalCell,
    val: string | number | boolean,
  ) => {
    setRows((rows) =>
      rows.map((row, ri) => {
        if (ri !== rowIdx) return row;
        const cells = [...row.cells];
        cells[colIdx] = { ...cells[colIdx], [field]: val };

        // Handle merge checkbox logic
        if (field === "merged") {
          if (val) {
            // Set colspan to remaining columns, mark subsequent as __merged__
            const remaining = totalCols - colIdx;
            cells[colIdx] = {
              ...cells[colIdx],
              merged: true,
              colspan: remaining,
            };
            for (let i = colIdx + 1; i < totalCols; i++) {
              cells[i] = {
                ...cells[i],
                merged: true,
                value: "__merged__",
                colspan: 0,
              };
            }
          } else {
            cells[colIdx] = { ...cells[colIdx], merged: false, colspan: 1 };
            for (let i = colIdx + 1; i < totalCols; i++) {
              cells[i] = { ...cells[i], merged: false, value: "", colspan: 1 };
            }
          }
        }
        return { ...row, cells };
      }),
    );
  };

  const getCoverage = (row: LocalRow): number => {
    return row.cells
      .filter((c) => c.value !== "__merged__")
      .reduce((sum, c) => sum + (c.colspan || 1), 0);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="bg-white w-full sm:max-w-4xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#e5e7eb] bg-[#f9f9f9]">
          <div>
            <p className="text-xs text-[#888] uppercase tracking-wide font-medium">
              Edit Baris
            </p>
            <h3 className="font-bold text-[#1a1c1e] text-base">{tab.name}</h3>
          </div>
          <button
            type="button"
            onClick={onCancel}
            className="p-1.5 hover:bg-[#f0f0f0]"
            aria-label="Tutup"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Column headers */}
        <div className="px-5 py-2 border-b border-[#f0f0f0] bg-[#fdfdfd] text-xs font-semibold text-[#888] uppercase tracking-wide">
          <div className="flex gap-2">
            <span className="w-44 shrink-0">Nama Spesifikasi</span>
            {columns.map((c) => (
              <span key={c.id} className="flex-1 text-center">
                {c.name}
              </span>
            ))}
            <span className="w-16 shrink-0" />
          </div>
        </div>

        {/* Rows */}
        <div className="flex-1 overflow-y-auto px-5 py-3 space-y-3">
          {rows.length === 0 && (
            <div className="text-center text-[#888] py-10 text-sm">
              Belum ada baris. Klik "+ Tambah Baris" untuk mulai.
            </div>
          )}
          {rows.map((row, ri) => {
            const coverage = getCoverage(row);
            const valid = coverage === totalCols;
            return (
              <div
                key={row.id}
                className="border border-[#e5e7eb] p-3 bg-[#fafafa]"
                data-ocid={`mmksi_spec.row_editor.item.${ri + 1}`}
              >
                <div className="flex gap-2 items-start">
                  {/* Label */}
                  <input
                    type="text"
                    placeholder="Nama Spesifikasi"
                    value={row.label}
                    onChange={(e) => updateLabel(ri, e.target.value)}
                    className="w-44 shrink-0 border border-[#e5e7eb] px-2 py-1.5 text-sm focus:outline-none focus:border-[#CC0000]"
                  />

                  {/* Cells */}
                  {row.cells.map((cell, ci) => {
                    const isMergedOver = cell.value === "__merged__";
                    return (
                      <div
                        key={columns[ci]?.id ?? ci}
                        className="flex-1 flex flex-col gap-1"
                      >
                        <input
                          type="text"
                          placeholder={isMergedOver ? "(merged)" : "Nilai"}
                          value={isMergedOver ? "" : cell.value}
                          disabled={isMergedOver}
                          onChange={(e) =>
                            updateCell(ri, ci, "value", e.target.value)
                          }
                          className="border border-[#e5e7eb] px-2 py-1.5 text-sm w-full focus:outline-none focus:border-[#CC0000] disabled:bg-[#f0f0f0] disabled:text-[#aaa]"
                        />
                        <div className="flex items-center gap-1">
                          <input
                            type="number"
                            min={1}
                            max={totalCols}
                            value={isMergedOver ? "" : cell.colspan}
                            disabled={isMergedOver || cell.merged}
                            onChange={(e) =>
                              updateCell(
                                ri,
                                ci,
                                "colspan",
                                Number(e.target.value),
                              )
                            }
                            className="w-12 border border-[#e5e7eb] px-1.5 py-1 text-xs text-center focus:outline-none focus:border-[#CC0000] disabled:bg-[#f0f0f0]"
                          />
                          <label className="flex items-center gap-0.5 text-xs text-[#888] cursor-pointer">
                            <input
                              type="checkbox"
                              checked={cell.merged}
                              disabled={isMergedOver}
                              onChange={(e) =>
                                updateCell(ri, ci, "merged", e.target.checked)
                              }
                              className="accent-[#CC0000]"
                            />
                            Merge
                          </label>
                        </div>
                      </div>
                    );
                  })}

                  {/* Actions */}
                  <div className="w-16 shrink-0 flex flex-col gap-1 items-end">
                    <button
                      type="button"
                      onClick={() => moveRow(ri, -1)}
                      disabled={ri === 0}
                      className="p-1 hover:bg-[#f0f0f0] disabled:opacity-30"
                      aria-label="Geser ke atas"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveRow(ri, 1)}
                      disabled={ri === rows.length - 1}
                      className="p-1 hover:bg-[#f0f0f0] disabled:opacity-30"
                      aria-label="Geser ke bawah"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteRow(ri)}
                      className="p-1 hover:bg-red-50 text-red-500"
                      aria-label="Hapus baris"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Colspan validation */}
                <div
                  className={`mt-2 text-xs font-medium ${valid ? "text-green-600" : "text-red-500"}`}
                >
                  {valid ? "✓" : "✗"} Total colspan: {coverage} / {totalCols}
                  {!valid && (
                    <span className="ml-2">
                      {coverage < totalCols
                        ? `Kurang ${totalCols - coverage} kolom`
                        : `Kelebihan ${coverage - totalCols} kolom`}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="px-5 py-3 border-t border-[#e5e7eb] flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={addRow}
            className="flex items-center gap-1.5 text-sm text-[#CC0000] hover:text-[#aa0000] font-medium"
            data-ocid="mmksi_spec.add_row_button"
          >
            <Plus className="w-4 h-4" />
            Tambah Baris
          </button>
          <div className="flex gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onCancel}
            >
              Batal
            </Button>
            <Button
              type="button"
              size="sm"
              className="bg-[#CC0000] hover:bg-[#aa0000] text-white"
              onClick={() => onSave({ ...tab, rows })}
              data-ocid="mmksi_spec.save_rows_button"
            >
              <Save className="w-3.5 h-3.5 mr-1" />
              Simpan & Kembali
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function MmksiVehicleSpec() {
  const { vehicleId } = useParams({ strict: false });
  const navigate = useNavigate();
  const { actor, isFetching } = useActor(createActor);
  const qc = useQueryClient();

  // ── State ──────────────────────────────────────────────────────────────
  const [showForm, setShowForm] = useState(false);
  const [editingHeaderId, setEditingHeaderId] = useState<string | null>(null);
  const [headerTitle, setHeaderTitle] = useState("");
  const [columns, setColumns] = useState<LocalColumn[]>([]);
  const [tabs, setTabs] = useState<LocalTab[]>([]);
  const [editingTab, setEditingTab] = useState<LocalTab | null>(null);
  const [previewHeader, setPreviewHeader] = useState<{
    header: VehicleSpecHeader;
    cols: VehicleSpecColumn[];
    localTabs: LocalTab[];
  } | null>(null);
  const [isDirty, setIsDirty] = useState(false);
  const autoSaveRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // ── Queries ────────────────────────────────────────────────────────────
  const {
    data: specDataList,
    isLoading,
    refetch,
  } = useQuery<VehicleSpecData[] | null>({
    queryKey: ["vehicleSpecs", vehicleId],
    queryFn: async () => {
      if (!actor) return null;
      const r = await actor.getVehicleSpecs(vehicleId ?? "");
      if ("err" in r) return null;
      // Backend returns a single VehicleSpecData. Wrap in array for UI.
      return [r.ok];
    },
    enabled: !!actor && !isFetching,
  });

  // ── Mutations ──────────────────────────────────────────────────────────
  const createHeader = useMutation({
    mutationFn: async (title: string) => {
      if (!actor) throw new Error("Actor not ready");
      const r = await actor.createSpecHeader(vehicleId ?? "", title);
      if ("err" in r) throw new Error(r.err);
      return r.ok;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["vehicleSpecs", vehicleId] });
      refetch();
    },
  });

  const _updateHeader = useMutation({
    mutationFn: async ({ id, title }: { id: string; title: string }) => {
      if (!actor) throw new Error("Actor not ready");
      const r = await actor.updateSpecHeader(id, title);
      if ("err" in r) throw new Error(r.err);
      return r.ok;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["vehicleSpecs", vehicleId] });
      refetch();
    },
  });

  const deleteHeader = useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error("Actor not ready");
      const r = await actor.deleteSpecHeader(id);
      if ("err" in r) throw new Error(r.err);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["vehicleSpecs", vehicleId] });
      refetch();
    },
  });

  const duplicateHeader = useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error("Actor not ready");
      const r = await actor.duplicateSpecHeader(id, vehicleId ?? "");
      if ("err" in r) throw new Error(r.err);
      return r.ok;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["vehicleSpecs", vehicleId] });
      refetch();
    },
  });

  // ── Auto-save ──────────────────────────────────────────────────────────
  const handleSave = useCallback(async () => {
    if (!actor || !editingHeaderId) return;
    setIsDirty(false);

    try {
      // 1. Update header title
      await actor.updateSpecHeader(editingHeaderId, headerTitle);

      // 2. Sync columns (new ones)
      const existingColIds = new Set<string>();
      for (const col of columns) {
        if (col.isNew) {
          const r = await actor.addSpecColumn(editingHeaderId, col.name);
          if ("ok" in r) existingColIds.add(r.ok.id);
        } else {
          await actor.updateSpecColumn(col.id, col.name, BigInt(col.sortOrder));
          existingColIds.add(col.id);
        }
      }

      // 3. Sync tabs & rows
      for (const tab of tabs) {
        let tabId = tab.id;
        if (tab.isNew) {
          const r = await actor.addSpecTab(
            editingHeaderId,
            tab.name,
            tab.isDefaultOpen,
          );
          if ("ok" in r) tabId = r.ok.id;
        } else {
          await actor.updateSpecTab(
            tab.id,
            tab.name,
            BigInt(tab.sortOrder),
            tab.isDefaultOpen,
          );
        }

        for (const row of tab.rows) {
          let rowId = row.id;
          if (row.isNew) {
            const r = await actor.addSpecRow(tabId, row.label);
            if ("ok" in r) rowId = r.ok.id;
          } else {
            await actor.updateSpecRow(row.id, row.label, BigInt(row.sortOrder));
          }

          for (const cell of row.cells.filter(
            (c) => c.value !== "__merged__",
          )) {
            await actor.addSpecCell(
              rowId,
              cell.columnId,
              cell.value,
              BigInt(cell.colspan),
            );
          }
        }
      }

      toast.success("Tersimpan");
      refetch();
    } catch (e) {
      toast.error(
        `Gagal menyimpan: ${e instanceof Error ? e.message : "Unknown error"}`,
      );
    }
  }, [actor, editingHeaderId, headerTitle, columns, tabs, refetch]);

  useEffect(() => {
    if (isDirty) {
      autoSaveRef.current = setInterval(() => {
        if (isDirty) handleSave();
      }, 30000);
    }
    return () => {
      if (autoSaveRef.current) clearInterval(autoSaveRef.current);
    };
  }, [isDirty, handleSave]);

  // ── Open form from existing ────────────────────────────────────────────
  const openEdit = (specData: VehicleSpecData) => {
    setEditingHeaderId(specData.header.id);
    setHeaderTitle(specData.header.title);
    setColumns(
      specData.columns
        .sort((a, b) => Number(a.sortOrder) - Number(b.sortOrder))
        .map((c) => ({
          id: c.id,
          name: c.name,
          sortOrder: Number(c.sortOrder),
        })),
    );
    setTabs(
      specData.tabs
        .sort((a, b) => Number(a.tab.sortOrder) - Number(b.tab.sortOrder))
        .map((td) => ({
          id: td.tab.id,
          name: td.tab.name,
          sortOrder: Number(td.tab.sortOrder),
          isDefaultOpen: td.tab.isDefaultOpen,
          rows: td.rows
            .sort((a, b) => Number(a.row.sortOrder) - Number(b.row.sortOrder))
            .map((rd) => ({
              id: rd.row.id,
              label: rd.row.rowLabel,
              sortOrder: Number(rd.row.sortOrder),
              cells: rd.cells.map((cell) => ({
                columnId: cell.columnId,
                value: cell.value,
                colspan: Number(cell.colspan),
                merged: Number(cell.colspan) > 1,
              })),
            })),
        })),
    );
    setShowForm(true);
    setIsDirty(false);
  };

  const openCreate = () => {
    setEditingHeaderId(null);
    setHeaderTitle("");
    setColumns([]);
    setTabs([]);
    setShowForm(true);
    setIsDirty(false);
  };

  const handleCreateNew = async () => {
    if (!headerTitle.trim()) {
      toast.error("Judul wajib diisi");
      return;
    }
    if (columns.length === 0) {
      toast.error("Minimal 1 kolom varian harus ada");
      return;
    }
    if (tabs.length === 0) {
      toast.error("Minimal 1 tab harus ada");
      return;
    }
    try {
      const r = await createHeader.mutateAsync(headerTitle);
      setEditingHeaderId(r.id);
      await handleSave();
      toast.success("Spesifikasi berhasil dibuat");
      setShowForm(false);
    } catch (e) {
      toast.error(`Gagal: ${e instanceof Error ? e.message : "Error"}`);
    }
  };

  // ── Column helpers ─────────────────────────────────────────────────────
  const addColumn = () => {
    setIsDirty(true);
    setColumns((cols) => [
      ...cols,
      {
        id: `new-col-${Date.now()}`,
        name: "",
        sortOrder: cols.length,
        isNew: true,
      },
    ]);
    // Rebuild cells in all tabs
    setTabs((tabs) =>
      tabs.map((tab) => ({
        ...tab,
        rows: tab.rows.map((row) => ({
          ...row,
          cells: [
            ...row.cells,
            {
              columnId: `new-col-${Date.now()}`,
              value: "",
              colspan: 1,
              merged: false,
            },
          ],
        })),
      })),
    );
  };

  const removeColumn = (idx: number) => {
    setIsDirty(true);
    setColumns((cols) => cols.filter((_, i) => i !== idx));
    setTabs((tabs) =>
      tabs.map((tab) => ({
        ...tab,
        rows: tab.rows.map((row) => ({
          ...row,
          cells: row.cells.filter((_, i) => i !== idx),
        })),
      })),
    );
  };

  const moveColumn = (idx: number, dir: -1 | 1) => {
    setIsDirty(true);
    setColumns((cols) => {
      const arr = [...cols];
      const t = idx + dir;
      if (t < 0 || t >= arr.length) return arr;
      [arr[idx], arr[t]] = [arr[t], arr[idx]];
      return arr.map((c, i) => ({ ...c, sortOrder: i }));
    });
  };

  // ── Tab helpers ────────────────────────────────────────────────────────
  const addTab = () => {
    setIsDirty(true);
    setTabs((ts) => [
      ...ts,
      {
        id: `new-tab-${Date.now()}`,
        name: "",
        sortOrder: ts.length,
        isDefaultOpen: ts.length === 0,
        rows: [],
        isNew: true,
      },
    ]);
  };

  const removeTab = (idx: number) => {
    if (
      !window.confirm(
        "Hapus tab ini? Semua baris di dalamnya akan ikut terhapus.",
      )
    )
      return;
    setIsDirty(true);
    setTabs((ts) => ts.filter((_, i) => i !== idx));
  };

  const moveTab = (idx: number, dir: -1 | 1) => {
    setIsDirty(true);
    setTabs((ts) => {
      const arr = [...ts];
      const t = idx + dir;
      if (t < 0 || t >= arr.length) return arr;
      [arr[idx], arr[t]] = [arr[t], arr[idx]];
      return arr.map((tb, i) => ({ ...tb, sortOrder: i }));
    });
  };

  const setDefaultTab = (idx: number) => {
    setIsDirty(true);
    setTabs((ts) => ts.map((tb, i) => ({ ...tb, isDefaultOpen: i === idx })));
  };

  // ── Preview ────────────────────────────────────────────────────────────
  const openPreview = (
    specData: VehicleSpecData,
    localTabsOverride?: LocalTab[],
  ) => {
    const localTabs =
      localTabsOverride ??
      specData.tabs.map((td) => ({
        id: td.tab.id,
        name: td.tab.name,
        sortOrder: Number(td.tab.sortOrder),
        isDefaultOpen: td.tab.isDefaultOpen,
        rows: td.rows.map((rd) => ({
          id: rd.row.id,
          label: rd.row.rowLabel,
          sortOrder: Number(rd.row.sortOrder),
          cells: rd.cells.map((c) => ({
            columnId: c.columnId,
            value: c.value,
            colspan: Number(c.colspan),
            merged: false,
          })),
        })),
      }));
    setPreviewHeader({
      header: specData.header,
      cols: specData.columns.sort(
        (a, b) => Number(a.sortOrder) - Number(b.sortOrder),
      ),
      localTabs,
    });
  };

  // ── Render ─────────────────────────────────────────────────────────────
  const specList = specDataList ?? [];

  return (
    <div className="max-w-4xl mx-auto">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 mb-4 text-sm text-[#888]">
        <button
          type="button"
          onClick={() => navigate({ to: "/admin/mmksi" })}
          className="flex items-center gap-1 hover:text-[#CC0000] transition-colors"
          data-ocid="mmksi_spec.back_button"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>MMKSI</span>
        </button>
        <ChevronRight className="w-3 h-3" />
        <span className="font-mono text-xs">{vehicleId}</span>
        <ChevronRight className="w-3 h-3" />
        <span className="text-[#1a1c1e] font-semibold">Spesifikasi</span>
      </div>

      {/* Page Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-[#262729]">
            Spesifikasi Kendaraan
          </h1>
          <p className="text-sm text-[#888] mt-0.5">
            Kelola tabel spesifikasi MMKSI
          </p>
        </div>
        <Button
          onClick={openCreate}
          className="bg-[#CC0000] hover:bg-[#aa0000] text-white"
          type="button"
          data-ocid="mmksi_spec.add_button"
        >
          <Plus className="w-4 h-4 mr-1" />
          Tambah Spesifikasi Baru
        </Button>
      </div>

      {/* List */}
      {isLoading ? (
        <div className="bg-white p-12 flex items-center justify-center">
          <div className="animate-spin w-8 h-8 border-4 border-[#CC0000] border-t-transparent rounded-full" />
        </div>
      ) : specList.length === 0 ? (
        <div
          className="bg-white p-12 text-center"
          data-ocid="mmksi_spec.empty_state"
        >
          <p className="text-[#888] text-sm">
            Belum ada spesifikasi. Klik "Tambah Spesifikasi Baru" untuk mulai.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {specList.map((spec, si) => (
            <div
              key={spec.header.id}
              className="bg-white border border-[#e5e7eb] p-5"
              data-ocid={`mmksi_spec.item.${si + 1}`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-bold text-[#1a1c1e] text-base">
                    {spec.header.title}
                  </h3>
                  <p className="text-xs text-[#888] mt-1">
                    {spec.columns.length} kolom · {spec.tabs.length} tab
                  </p>
                </div>
                <div className="flex gap-2 flex-shrink-0 flex-wrap justify-end">
                  <button
                    type="button"
                    onClick={() => openPreview(spec)}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-xs border border-[#e5e7eb] hover:bg-[#f9f9f9] transition-colors"
                    data-ocid={`mmksi_spec.preview_button.${si + 1}`}
                  >
                    <Eye className="w-3.5 h-3.5" />
                    Preview
                  </button>
                  <button
                    type="button"
                    onClick={() => duplicateHeader.mutate(spec.header.id)}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-xs border border-[#e5e7eb] hover:bg-[#f9f9f9] transition-colors"
                    data-ocid={`mmksi_spec.duplicate_button.${si + 1}`}
                  >
                    <Copy className="w-3.5 h-3.5" />
                    Duplikat
                  </button>
                  <button
                    type="button"
                    onClick={() => openEdit(spec)}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-xs border border-[#e5e7eb] hover:bg-[#f9f9f9] transition-colors"
                    data-ocid={`mmksi_spec.edit_button.${si + 1}`}
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (
                        window.confirm(
                          `Hapus spesifikasi "${spec.header.title}"? Data tidak bisa dikembalikan.`,
                        )
                      ) {
                        deleteHeader.mutate(spec.header.id);
                      }
                    }}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-xs bg-red-50 text-red-600 border border-red-200 hover:bg-red-100 transition-colors"
                    data-ocid={`mmksi_spec.delete_button.${si + 1}`}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Hapus
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create / Edit Form */}
      {showForm && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-white w-full sm:max-w-3xl max-h-[90vh] flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#e5e7eb] bg-[#f9f9f9]">
              <h2 className="font-bold text-[#1a1c1e] text-base">
                {editingHeaderId
                  ? "Edit Spesifikasi"
                  : "Tambah Spesifikasi Baru"}
              </h2>
              <div className="flex items-center gap-2">
                {isDirty && (
                  <span className="text-xs text-amber-600 font-medium">
                    Belum tersimpan
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="p-1.5 hover:bg-[#f0f0f0]"
                  aria-label="Tutup"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-6">
              {/* Title */}
              <div>
                <Label className="text-xs font-semibold uppercase tracking-wide text-[#888]">
                  Judul Spesifikasi
                </Label>
                <Input
                  value={headerTitle}
                  onChange={(e) => {
                    setHeaderTitle(e.target.value);
                    setIsDirty(true);
                  }}
                  placeholder="Contoh: DESTINATOR SPESIFICATION"
                  className="mt-1"
                  data-ocid="mmksi_spec.title_input"
                />
              </div>

              {/* Columns */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <Label className="text-xs font-semibold uppercase tracking-wide text-[#888]">
                    Kolom Varian
                  </Label>
                  <button
                    type="button"
                    onClick={addColumn}
                    className="text-xs text-[#CC0000] flex items-center gap-1 hover:text-[#aa0000]"
                    data-ocid="mmksi_spec.add_column_button"
                  >
                    <Plus className="w-3.5 h-3.5" /> Tambah Kolom
                  </button>
                </div>
                {columns.length === 0 && (
                  <p className="text-xs text-[#aaa] py-2">
                    Belum ada kolom. Minimal 1 kolom varian harus ada.
                  </p>
                )}
                <div className="space-y-2">
                  {columns.map((col, ci) => (
                    <div key={col.id} className="flex items-center gap-2">
                      <span className="text-xs text-[#888] w-5 text-center">
                        {ci + 1}
                      </span>
                      <Input
                        value={col.name}
                        onChange={(e) => {
                          setIsDirty(true);
                          setColumns((cols) =>
                            cols.map((c, i) =>
                              i === ci ? { ...c, name: e.target.value } : c,
                            ),
                          );
                        }}
                        placeholder="Nama kolom varian"
                        className="flex-1 text-sm h-8"
                        data-ocid={`mmksi_spec.column_input.${ci + 1}`}
                      />
                      <button
                        type="button"
                        onClick={() => moveColumn(ci, -1)}
                        disabled={ci === 0}
                        className="p-1 hover:bg-[#f0f0f0] disabled:opacity-30"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveColumn(ci, 1)}
                        disabled={ci === columns.length - 1}
                        className="p-1 hover:bg-[#f0f0f0] disabled:opacity-30"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeColumn(ci)}
                        className="p-1 hover:bg-red-50 text-red-500"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tabs */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <Label className="text-xs font-semibold uppercase tracking-wide text-[#888]">
                    Tab Seksi
                  </Label>
                  <button
                    type="button"
                    onClick={addTab}
                    className="text-xs text-[#CC0000] flex items-center gap-1 hover:text-[#aa0000]"
                    data-ocid="mmksi_spec.add_tab_button"
                  >
                    <Plus className="w-3.5 h-3.5" /> Tambah Tab
                  </button>
                </div>
                {tabs.length === 0 && (
                  <p className="text-xs text-[#aaa] py-2">
                    Belum ada tab. Minimal 1 tab harus ada.
                  </p>
                )}
                <div className="space-y-2">
                  {tabs.map((tab, ti) => (
                    <div
                      key={tab.id}
                      className="border border-[#e5e7eb] p-3"
                      data-ocid={`mmksi_spec.tab.${ti + 1}`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-[#888] w-5 text-center">
                          {ti + 1}
                        </span>
                        <Input
                          value={tab.name}
                          onChange={(e) => {
                            setIsDirty(true);
                            setTabs((ts) =>
                              ts.map((t, i) =>
                                i === ti ? { ...t, name: e.target.value } : t,
                              ),
                            );
                          }}
                          placeholder="Nama tab"
                          className="flex-1 text-sm h-8"
                          data-ocid={`mmksi_spec.tab_name_input.${ti + 1}`}
                        />
                        <label className="flex items-center gap-1.5 text-xs text-[#666] cursor-pointer whitespace-nowrap">
                          <input
                            type="checkbox"
                            checked={tab.isDefaultOpen}
                            onChange={() => setDefaultTab(ti)}
                            className="accent-[#CC0000]"
                          />
                          Buka default
                        </label>
                        <button
                          type="button"
                          onClick={() => setEditingTab(tab)}
                          className="text-xs flex items-center gap-1 px-2 py-1 border border-[#CC0000] text-[#CC0000] hover:bg-red-50"
                          data-ocid={`mmksi_spec.edit_rows_button.${ti + 1}`}
                        >
                          <Pencil className="w-3 h-3" /> Edit Baris
                        </button>
                        <button
                          type="button"
                          onClick={() => moveTab(ti, -1)}
                          disabled={ti === 0}
                          className="p-1 hover:bg-[#f0f0f0] disabled:opacity-30"
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => moveTab(ti, 1)}
                          disabled={ti === tabs.length - 1}
                          className="p-1 hover:bg-[#f0f0f0] disabled:opacity-30"
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => removeTab(ti)}
                          className="p-1 hover:bg-red-50 text-red-500"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      {tab.rows.length > 0 && (
                        <p className="text-xs text-[#888] mt-1.5 ml-7">
                          {tab.rows.length} baris data
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="px-5 py-3 border-t border-[#e5e7eb] flex justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setShowForm(false)}
              >
                Batal
              </Button>
              {editingHeaderId ? (
                <Button
                  type="button"
                  className="bg-[#CC0000] hover:bg-[#aa0000] text-white"
                  onClick={handleSave}
                  disabled={!actor || isFetching}
                  data-ocid="mmksi_spec.save_button"
                >
                  <Save className="w-4 h-4 mr-1" /> Simpan
                </Button>
              ) : (
                <Button
                  type="button"
                  className="bg-[#CC0000] hover:bg-[#aa0000] text-white"
                  onClick={handleCreateNew}
                  data-ocid="mmksi_spec.create_button"
                >
                  <Plus className="w-4 h-4 mr-1" /> Buat Spesifikasi
                </Button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Row Editor */}
      {editingTab && (
        <RowEditor
          tab={editingTab}
          columns={columns}
          onSave={(updated) => {
            setTabs((ts) => ts.map((t) => (t.id === updated.id ? updated : t)));
            setEditingTab(null);
            setIsDirty(true);
          }}
          onCancel={() => setEditingTab(null)}
        />
      )}

      {/* Preview Modal */}
      {previewHeader && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <div className="bg-[#f2f2f2] w-full max-w-3xl max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between px-4 py-3 bg-white border-b border-[#e5e7eb]">
              <span className="font-semibold text-sm">Preview Spesifikasi</span>
              <button
                type="button"
                onClick={() => setPreviewHeader(null)}
                className="p-1.5 hover:bg-[#f0f0f0]"
                aria-label="Tutup"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-auto p-4">
              <style>{SPEC_CSS}</style>
              <div
                // biome-ignore lint/security/noDangerouslySetInnerHtml: intentional preview render
                dangerouslySetInnerHTML={{
                  __html: buildSpecHtml(
                    previewHeader.header,
                    previewHeader.cols,
                    previewHeader.localTabs,
                  ),
                }}
              />
              <script
                // biome-ignore lint/security/noDangerouslySetInnerHtml: intentional
                dangerouslySetInnerHTML={{ __html: SPEC_JS }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
