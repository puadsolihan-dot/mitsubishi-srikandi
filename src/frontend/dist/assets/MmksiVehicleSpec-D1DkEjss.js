import { b as useParams, d as useNavigate, e as useQueryClient, r as reactExports, j as jsxRuntimeExports } from "./index-CCHKn2xg.js";
import { u as useActor, a as useQuery, d as useMutation, c as createActor } from "./backend-CjLMck42.js";
import { B as Button } from "./button-B1km2g8v.js";
import { I as Input } from "./input-Bb2-9rsO.js";
import { L as Label } from "./label-DDwnP0Qo.js";
import { u as ue } from "./index-p-DJzLLc.js";
import { A as ArrowLeft } from "./arrow-left-Bsxo4Jvz.js";
import { C as ChevronRight } from "./chevron-right-DS5KIWzN.js";
import { P as Plus } from "./plus-25Jw_v0P.js";
import { E as Eye } from "./eye-CMNMqCKY.js";
import { C as Copy } from "./copy-C5JFC6ck.js";
import { P as Pencil } from "./pencil-CmGDymy5.js";
import { T as Trash2 } from "./trash-2-b0KBPQuY.js";
import { X } from "./x-DbQKukdp.js";
import { A as ArrowUp, a as ArrowDown } from "./arrow-up-DJ7F2sur.js";
import { S as Save } from "./save-YR08dd3K.js";
import "./utils-2v2HxlWs.js";
import "./createLucideIcon-DNEW2LbA.js";
function buildSpecHtml(header, columns, tabs) {
  const totalCols = columns.length + 1;
  const colPct = columns.length > 0 ? ((100 - 34) / columns.length).toFixed(1) : "22";
  const colgroup = `<col style="width:34%">${columns.map(() => `<col style="width:${colPct}%">`).join("")}`;
  const tabRows = tabs.map((tab) => {
    const isOpen = tab.isDefaultOpen;
    const rowCount = tab.rows.length;
    const dataRows = tab.rows.map((row, ri) => {
      const bg = ri % 2 === 0 ? "w" : "g";
      const hasLabel = row.label.trim() !== "";
      const singleMerge = !hasLabel && row.cells.length === 1 && row.cells[0].colspan === columns.length;
      if (singleMerge) {
        return `<tr class="dr ${bg}"><td colspan="${totalCols}">${row.cells[0].value}</td></tr>`;
      }
      const cellHtml = row.cells.filter((c) => c.value !== "__merged__").map(
        (c) => c.colspan > 1 ? `<td colspan="${c.colspan}">${c.value}</td>` : `<td>${c.value}</td>`
      ).join("");
      return `<tr class="dr ${bg}"><td>${row.label}</td>${cellHtml}</tr>`;
    }).join("");
    return `<tr class="st${isOpen ? " on" : ""}" onclick="st(this)"><td colspan="${totalCols}"><div style="display:flex;align-items:center;justify-content:space-between"><div class="sl"><span class="sn">${tab.name}</span><div class="sb"></div></div><div class="sr"><svg class="sc" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg></div></div></td></tr><tr class="bw"><td colspan="${totalCols}"><div class="bd${isOpen ? " on" : ""}"${isOpen ? ` style="max-height:${rowCount * 38}px"` : ""}><table><colgroup>${colgroup}</colgroup><tbody>${dataRows}</tbody></table></div></td></tr>`;
  }).join("");
  const headerTh = `<th></th>${columns.map((c) => `<th>${c.name}</th>`).join("")}`;
  return `<div class="spec-wrap"><h2 style="font-weight:800;font-size:13px;letter-spacing:.15em;text-transform:uppercase;margin:0 0 10px;color:#1a1a1a">${header.title}</h2><div class="spec-scr"><table><colgroup>${colgroup}</colgroup><thead><tr class="sh">${headerTh}</tr></thead><tbody>${tabRows}</tbody></table></div><p style="font-size:11px;color:#888;font-style:italic;margin-top:6px">*Untuk spesifikasi lengkap hubungi sales atau download Brosur.</p></div>`;
}
const SPEC_CSS = `.spec-wrap{font-family:'Plus Jakarta Sans',system-ui,sans-serif}.spec-wrap table{border-collapse:collapse;width:100%;min-width:640px;font-size:13px}.spec-scr{overflow-x:auto;-webkit-overflow-scrolling:touch}.spec-scr::-webkit-scrollbar{display:none}.spec-scr{-ms-overflow-style:none;scrollbar-width:none}.spec-wrap .sh{background:#CC0000;color:#fff;box-shadow:0 3px 16px rgba(204,0,0,.25)}.spec-wrap .sh th{padding:8px 16px;font-weight:700;text-align:center;border-bottom:1px solid #990000}.spec-wrap .sh th:first-child{text-align:left}.spec-wrap .sh th+th{border-left:1px solid #990000}.spec-wrap .st{cursor:pointer;transition:background-color 250ms ease,color 250ms ease;border-bottom:1px solid #c8c8cc;background:#e5e5e7;color:#1a1a1a}.spec-wrap .st:hover{background:#dbdbdf}.spec-wrap .st.on{border-bottom-color:#e5e5e5;background:#1a1c1e;color:#fff;box-shadow:0 3px 12px rgba(0,0,0,.2)}.spec-wrap .st td{padding:8px 16px}.spec-wrap .sl{display:flex;align-items:center}.spec-wrap .sn{font-weight:700;font-size:13px;letter-spacing:.14em}.spec-wrap .sb{width:0;height:0;border-radius:2px;background:#CC0000;margin-left:0;flex-shrink:0;transition:width .25s cubic-bezier(.34,1.56,.64,1) .05s,height .25s cubic-bezier(.34,1.56,.64,1) .05s,margin .25s cubic-bezier(.34,1.56,.64,1) .05s}.spec-wrap .st.on .sb{width:6px;height:6px;margin-left:10px}.spec-wrap .sc{width:14px;height:14px;opacity:.35;transition:transform .35s cubic-bezier(.34,1.56,.64,1),opacity .25s ease}.spec-wrap .st.on .sc{transform:rotate(180deg);opacity:.6}.spec-wrap .bw{padding:0;border:0;background:transparent}.spec-wrap .bd{max-height:0;overflow:hidden;transition:max-height .5s cubic-bezier(.32,.72,0,1);opacity:0}.spec-wrap .bd.on{opacity:1}.spec-wrap .dr{opacity:0;transform:translateX(10px);transition:opacity .3s,transform .3s}.spec-wrap .dr.v{opacity:1;transform:translateX(0)}.spec-wrap .dr td{padding:8px 16px;color:#404040;border-left:1px solid #e5e5e5;text-align:center}.spec-wrap .dr td:first-child{padding-left:24px;text-align:left;color:#555;border-left:none}.spec-wrap .w{background:#fff}.spec-wrap .g{background:#f9fafb}.spec-wrap .dr+.dr{border-top:1px solid #f0f0f0}.spec-wrap .sr{display:flex;align-items:center;justify-content:flex-end}`;
const SPEC_JS = `function st(e){var a=e.classList.contains('on'),t=document.querySelectorAll('.spec-wrap .st'),b=document.querySelectorAll('.spec-wrap .bd'),r=document.querySelectorAll('.spec-wrap .dr');t.forEach(function(x){x.classList.remove('on')});b.forEach(function(x){x.classList.remove('on');x.style.maxHeight='0'});r.forEach(function(x){x.classList.remove('v')});if(!a){e.classList.add('on');var d=e.nextElementSibling.querySelector('.bd');d.classList.add('on');var rows=d.querySelectorAll('.dr');d.style.maxHeight=rows.length*38+'px';requestAnimationFrame(function(){requestAnimationFrame(function(){rows.forEach(function(x){x.classList.add('v')})})})}}`;
function RowEditor({
  tab,
  columns,
  onSave,
  onCancel
}) {
  const [rows, setRows] = reactExports.useState(tab.rows);
  const totalCols = columns.length;
  const addRow = () => {
    const newRow = {
      id: `new-${Date.now()}`,
      label: "",
      sortOrder: rows.length,
      cells: columns.map((c) => ({
        columnId: c.id,
        value: "",
        colspan: 1,
        merged: false
      })),
      isNew: true
    };
    setRows((r) => [...r, newRow]);
  };
  const deleteRow = (idx) => setRows((r) => r.filter((_, i) => i !== idx));
  const moveRow = (idx, dir) => {
    setRows((r) => {
      const arr = [...r];
      const target = idx + dir;
      if (target < 0 || target >= arr.length) return arr;
      [arr[idx], arr[target]] = [arr[target], arr[idx]];
      return arr.map((row, i) => ({ ...row, sortOrder: i }));
    });
  };
  const updateLabel = (idx, val) => {
    setRows(
      (r) => r.map((row, i) => i === idx ? { ...row, label: val } : row)
    );
  };
  const updateCell = (rowIdx, colIdx, field, val) => {
    setRows(
      (rows2) => rows2.map((row, ri) => {
        if (ri !== rowIdx) return row;
        const cells = [...row.cells];
        cells[colIdx] = { ...cells[colIdx], [field]: val };
        if (field === "merged") {
          if (val) {
            const remaining = totalCols - colIdx;
            cells[colIdx] = {
              ...cells[colIdx],
              merged: true,
              colspan: remaining
            };
            for (let i = colIdx + 1; i < totalCols; i++) {
              cells[i] = {
                ...cells[i],
                merged: true,
                value: "__merged__",
                colspan: 0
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
      })
    );
  };
  const getCoverage = (row) => {
    return row.cells.filter((c) => c.value !== "__merged__").reduce((sum, c) => sum + (c.colspan || 1), 0);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 bg-black/60 flex items-end sm:items-center justify-center p-0 sm:p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white w-full sm:max-w-4xl max-h-[90vh] flex flex-col", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-5 py-4 border-b border-[#e5e7eb] bg-[#f9f9f9]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-[#888] uppercase tracking-wide font-medium", children: "Edit Baris" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-bold text-[#1a1c1e] text-base", children: tab.name })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: onCancel,
          className: "p-1.5 hover:bg-[#f0f0f0]",
          "aria-label": "Tutup",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-5 h-5" })
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-5 py-2 border-b border-[#f0f0f0] bg-[#fdfdfd] text-xs font-semibold text-[#888] uppercase tracking-wide", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-44 shrink-0", children: "Nama Spesifikasi" }),
      columns.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1 text-center", children: c.name }, c.id)),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-16 shrink-0" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 overflow-y-auto px-5 py-3 space-y-3", children: [
      rows.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center text-[#888] py-10 text-sm", children: 'Belum ada baris. Klik "+ Tambah Baris" untuk mulai.' }),
      rows.map((row, ri) => {
        const coverage = getCoverage(row);
        const valid = coverage === totalCols;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "border border-[#e5e7eb] p-3 bg-[#fafafa]",
            "data-ocid": `mmksi_spec.row_editor.item.${ri + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 items-start", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    type: "text",
                    placeholder: "Nama Spesifikasi",
                    value: row.label,
                    onChange: (e) => updateLabel(ri, e.target.value),
                    className: "w-44 shrink-0 border border-[#e5e7eb] px-2 py-1.5 text-sm focus:outline-none focus:border-[#CC0000]"
                  }
                ),
                row.cells.map((cell, ci) => {
                  var _a;
                  const isMergedOver = cell.value === "__merged__";
                  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "flex-1 flex flex-col gap-1",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "input",
                          {
                            type: "text",
                            placeholder: isMergedOver ? "(merged)" : "Nilai",
                            value: isMergedOver ? "" : cell.value,
                            disabled: isMergedOver,
                            onChange: (e) => updateCell(ri, ci, "value", e.target.value),
                            className: "border border-[#e5e7eb] px-2 py-1.5 text-sm w-full focus:outline-none focus:border-[#CC0000] disabled:bg-[#f0f0f0] disabled:text-[#aaa]"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "input",
                            {
                              type: "number",
                              min: 1,
                              max: totalCols,
                              value: isMergedOver ? "" : cell.colspan,
                              disabled: isMergedOver || cell.merged,
                              onChange: (e) => updateCell(
                                ri,
                                ci,
                                "colspan",
                                Number(e.target.value)
                              ),
                              className: "w-12 border border-[#e5e7eb] px-1.5 py-1 text-xs text-center focus:outline-none focus:border-[#CC0000] disabled:bg-[#f0f0f0]"
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-0.5 text-xs text-[#888] cursor-pointer", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "input",
                              {
                                type: "checkbox",
                                checked: cell.merged,
                                disabled: isMergedOver,
                                onChange: (e) => updateCell(ri, ci, "merged", e.target.checked),
                                className: "accent-[#CC0000]"
                              }
                            ),
                            "Merge"
                          ] })
                        ] })
                      ]
                    },
                    ((_a = columns[ci]) == null ? void 0 : _a.id) ?? ci
                  );
                }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-16 shrink-0 flex flex-col gap-1 items-end", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => moveRow(ri, -1),
                      disabled: ri === 0,
                      className: "p-1 hover:bg-[#f0f0f0] disabled:opacity-30",
                      "aria-label": "Geser ke atas",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUp, { className: "w-3.5 h-3.5" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => moveRow(ri, 1),
                      disabled: ri === rows.length - 1,
                      className: "p-1 hover:bg-[#f0f0f0] disabled:opacity-30",
                      "aria-label": "Geser ke bawah",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowDown, { className: "w-3.5 h-3.5" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => deleteRow(ri),
                      className: "p-1 hover:bg-red-50 text-red-500",
                      "aria-label": "Hapus baris",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5" })
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: `mt-2 text-xs font-medium ${valid ? "text-green-600" : "text-red-500"}`,
                  children: [
                    valid ? "✓" : "✗",
                    " Total colspan: ",
                    coverage,
                    " / ",
                    totalCols,
                    !valid && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-2", children: coverage < totalCols ? `Kurang ${totalCols - coverage} kolom` : `Kelebihan ${coverage - totalCols} kolom` })
                  ]
                }
              )
            ]
          },
          row.id
        );
      })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 py-3 border-t border-[#e5e7eb] flex items-center justify-between gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: addRow,
          className: "flex items-center gap-1.5 text-sm text-[#CC0000] hover:text-[#aa0000] font-medium",
          "data-ocid": "mmksi_spec.add_row_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
            "Tambah Baris"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            variant: "outline",
            size: "sm",
            onClick: onCancel,
            children: "Batal"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            type: "button",
            size: "sm",
            className: "bg-[#CC0000] hover:bg-[#aa0000] text-white",
            onClick: () => onSave({ ...tab, rows }),
            "data-ocid": "mmksi_spec.save_rows_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { className: "w-3.5 h-3.5 mr-1" }),
              "Simpan & Kembali"
            ]
          }
        )
      ] })
    ] })
  ] }) });
}
function MmksiVehicleSpec() {
  const { vehicleId } = useParams({ strict: false });
  const navigate = useNavigate();
  const { actor, isFetching } = useActor(createActor);
  const qc = useQueryClient();
  const [showForm, setShowForm] = reactExports.useState(false);
  const [editingHeaderId, setEditingHeaderId] = reactExports.useState(null);
  const [headerTitle, setHeaderTitle] = reactExports.useState("");
  const [columns, setColumns] = reactExports.useState([]);
  const [tabs, setTabs] = reactExports.useState([]);
  const [editingTab, setEditingTab] = reactExports.useState(null);
  const [previewHeader, setPreviewHeader] = reactExports.useState(null);
  const [isDirty, setIsDirty] = reactExports.useState(false);
  const autoSaveRef = reactExports.useRef(null);
  const {
    data: specDataList,
    isLoading,
    refetch
  } = useQuery({
    queryKey: ["vehicleSpecs", vehicleId],
    queryFn: async () => {
      if (!actor) return null;
      const r = await actor.getVehicleSpecs(vehicleId ?? "");
      if ("err" in r) return null;
      return [r.ok];
    },
    enabled: !!actor && !isFetching
  });
  const createHeader = useMutation({
    mutationFn: async (title) => {
      if (!actor) throw new Error("Actor not ready");
      const r = await actor.createSpecHeader(vehicleId ?? "", title);
      if ("err" in r) throw new Error(r.err);
      return r.ok;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["vehicleSpecs", vehicleId] });
      refetch();
    }
  });
  useMutation({
    mutationFn: async ({ id, title }) => {
      if (!actor) throw new Error("Actor not ready");
      const r = await actor.updateSpecHeader(id, title);
      if ("err" in r) throw new Error(r.err);
      return r.ok;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["vehicleSpecs", vehicleId] });
      refetch();
    }
  });
  const deleteHeader = useMutation({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Actor not ready");
      const r = await actor.deleteSpecHeader(id);
      if ("err" in r) throw new Error(r.err);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["vehicleSpecs", vehicleId] });
      refetch();
    }
  });
  const duplicateHeader = useMutation({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Actor not ready");
      const r = await actor.duplicateSpecHeader(id, vehicleId ?? "");
      if ("err" in r) throw new Error(r.err);
      return r.ok;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["vehicleSpecs", vehicleId] });
      refetch();
    }
  });
  const handleSave = reactExports.useCallback(async () => {
    if (!actor || !editingHeaderId) return;
    setIsDirty(false);
    try {
      await actor.updateSpecHeader(editingHeaderId, headerTitle);
      const existingColIds = /* @__PURE__ */ new Set();
      for (const col of columns) {
        if (col.isNew) {
          const r = await actor.addSpecColumn(editingHeaderId, col.name);
          if ("ok" in r) existingColIds.add(r.ok.id);
        } else {
          await actor.updateSpecColumn(col.id, col.name, BigInt(col.sortOrder));
          existingColIds.add(col.id);
        }
      }
      for (const tab of tabs) {
        let tabId = tab.id;
        if (tab.isNew) {
          const r = await actor.addSpecTab(
            editingHeaderId,
            tab.name,
            tab.isDefaultOpen
          );
          if ("ok" in r) tabId = r.ok.id;
        } else {
          await actor.updateSpecTab(
            tab.id,
            tab.name,
            BigInt(tab.sortOrder),
            tab.isDefaultOpen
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
            (c) => c.value !== "__merged__"
          )) {
            await actor.addSpecCell(
              rowId,
              cell.columnId,
              cell.value,
              BigInt(cell.colspan)
            );
          }
        }
      }
      ue.success("Tersimpan");
      refetch();
    } catch (e) {
      ue.error(
        `Gagal menyimpan: ${e instanceof Error ? e.message : "Unknown error"}`
      );
    }
  }, [actor, editingHeaderId, headerTitle, columns, tabs, refetch]);
  reactExports.useEffect(() => {
    if (isDirty) {
      autoSaveRef.current = setInterval(() => {
        if (isDirty) handleSave();
      }, 3e4);
    }
    return () => {
      if (autoSaveRef.current) clearInterval(autoSaveRef.current);
    };
  }, [isDirty, handleSave]);
  const openEdit = (specData) => {
    setEditingHeaderId(specData.header.id);
    setHeaderTitle(specData.header.title);
    setColumns(
      specData.columns.sort((a, b) => Number(a.sortOrder) - Number(b.sortOrder)).map((c) => ({
        id: c.id,
        name: c.name,
        sortOrder: Number(c.sortOrder)
      }))
    );
    setTabs(
      specData.tabs.sort((a, b) => Number(a.tab.sortOrder) - Number(b.tab.sortOrder)).map((td) => ({
        id: td.tab.id,
        name: td.tab.name,
        sortOrder: Number(td.tab.sortOrder),
        isDefaultOpen: td.tab.isDefaultOpen,
        rows: td.rows.sort((a, b) => Number(a.row.sortOrder) - Number(b.row.sortOrder)).map((rd) => ({
          id: rd.row.id,
          label: rd.row.rowLabel,
          sortOrder: Number(rd.row.sortOrder),
          cells: rd.cells.map((cell) => ({
            columnId: cell.columnId,
            value: cell.value,
            colspan: Number(cell.colspan),
            merged: Number(cell.colspan) > 1
          }))
        }))
      }))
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
      ue.error("Judul wajib diisi");
      return;
    }
    if (columns.length === 0) {
      ue.error("Minimal 1 kolom varian harus ada");
      return;
    }
    if (tabs.length === 0) {
      ue.error("Minimal 1 tab harus ada");
      return;
    }
    try {
      const r = await createHeader.mutateAsync(headerTitle);
      setEditingHeaderId(r.id);
      await handleSave();
      ue.success("Spesifikasi berhasil dibuat");
      setShowForm(false);
    } catch (e) {
      ue.error(`Gagal: ${e instanceof Error ? e.message : "Error"}`);
    }
  };
  const addColumn = () => {
    setIsDirty(true);
    setColumns((cols) => [
      ...cols,
      {
        id: `new-col-${Date.now()}`,
        name: "",
        sortOrder: cols.length,
        isNew: true
      }
    ]);
    setTabs(
      (tabs2) => tabs2.map((tab) => ({
        ...tab,
        rows: tab.rows.map((row) => ({
          ...row,
          cells: [
            ...row.cells,
            {
              columnId: `new-col-${Date.now()}`,
              value: "",
              colspan: 1,
              merged: false
            }
          ]
        }))
      }))
    );
  };
  const removeColumn = (idx) => {
    setIsDirty(true);
    setColumns((cols) => cols.filter((_, i) => i !== idx));
    setTabs(
      (tabs2) => tabs2.map((tab) => ({
        ...tab,
        rows: tab.rows.map((row) => ({
          ...row,
          cells: row.cells.filter((_, i) => i !== idx)
        }))
      }))
    );
  };
  const moveColumn = (idx, dir) => {
    setIsDirty(true);
    setColumns((cols) => {
      const arr = [...cols];
      const t = idx + dir;
      if (t < 0 || t >= arr.length) return arr;
      [arr[idx], arr[t]] = [arr[t], arr[idx]];
      return arr.map((c, i) => ({ ...c, sortOrder: i }));
    });
  };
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
        isNew: true
      }
    ]);
  };
  const removeTab = (idx) => {
    if (!window.confirm(
      "Hapus tab ini? Semua baris di dalamnya akan ikut terhapus."
    ))
      return;
    setIsDirty(true);
    setTabs((ts) => ts.filter((_, i) => i !== idx));
  };
  const moveTab = (idx, dir) => {
    setIsDirty(true);
    setTabs((ts) => {
      const arr = [...ts];
      const t = idx + dir;
      if (t < 0 || t >= arr.length) return arr;
      [arr[idx], arr[t]] = [arr[t], arr[idx]];
      return arr.map((tb, i) => ({ ...tb, sortOrder: i }));
    });
  };
  const setDefaultTab = (idx) => {
    setIsDirty(true);
    setTabs((ts) => ts.map((tb, i) => ({ ...tb, isDefaultOpen: i === idx })));
  };
  const openPreview = (specData, localTabsOverride) => {
    const localTabs = specData.tabs.map((td) => ({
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
          merged: false
        }))
      }))
    }));
    setPreviewHeader({
      header: specData.header,
      cols: specData.columns.sort(
        (a, b) => Number(a.sortOrder) - Number(b.sortOrder)
      ),
      localTabs
    });
  };
  const specList = specDataList ?? [];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-4 text-sm text-[#888]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => navigate({ to: "/admin/mmksi" }),
          className: "flex items-center gap-1 hover:text-[#CC0000] transition-colors",
          "data-ocid": "mmksi_spec.back_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "MMKSI" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-3 h-3" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs", children: vehicleId }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-3 h-3" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#1a1c1e] font-semibold", children: "Spesifikasi" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-bold text-[#262729]", children: "Spesifikasi Kendaraan" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-[#888] mt-0.5", children: "Kelola tabel spesifikasi MMKSI" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          onClick: openCreate,
          className: "bg-[#CC0000] hover:bg-[#aa0000] text-white",
          type: "button",
          "data-ocid": "mmksi_spec.add_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 mr-1" }),
            "Tambah Spesifikasi Baru"
          ]
        }
      )
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-white p-12 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "animate-spin w-8 h-8 border-4 border-[#CC0000] border-t-transparent rounded-full" }) }) : specList.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "bg-white p-12 text-center",
        "data-ocid": "mmksi_spec.empty_state",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[#888] text-sm", children: 'Belum ada spesifikasi. Klik "Tambah Spesifikasi Baru" untuk mulai.' })
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: specList.map((spec, si) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "bg-white border border-[#e5e7eb] p-5",
        "data-ocid": `mmksi_spec.item.${si + 1}`,
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-bold text-[#1a1c1e] text-base", children: spec.header.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-[#888] mt-1", children: [
              spec.columns.length,
              " kolom · ",
              spec.tabs.length,
              " tab"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 flex-shrink-0 flex-wrap justify-end", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => openPreview(spec),
                className: "flex items-center gap-1.5 px-3 py-1.5 text-xs border border-[#e5e7eb] hover:bg-[#f9f9f9] transition-colors",
                "data-ocid": `mmksi_spec.preview_button.${si + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-3.5 h-3.5" }),
                  "Preview"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => duplicateHeader.mutate(spec.header.id),
                className: "flex items-center gap-1.5 px-3 py-1.5 text-xs border border-[#e5e7eb] hover:bg-[#f9f9f9] transition-colors",
                "data-ocid": `mmksi_spec.duplicate_button.${si + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "w-3.5 h-3.5" }),
                  "Duplikat"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => openEdit(spec),
                className: "flex items-center gap-1.5 px-3 py-1.5 text-xs border border-[#e5e7eb] hover:bg-[#f9f9f9] transition-colors",
                "data-ocid": `mmksi_spec.edit_button.${si + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "w-3.5 h-3.5" }),
                  "Edit"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => {
                  if (window.confirm(
                    `Hapus spesifikasi "${spec.header.title}"? Data tidak bisa dikembalikan.`
                  )) {
                    deleteHeader.mutate(spec.header.id);
                  }
                },
                className: "flex items-center gap-1.5 px-3 py-1.5 text-xs bg-red-50 text-red-600 border border-red-200 hover:bg-red-100 transition-colors",
                "data-ocid": `mmksi_spec.delete_button.${si + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5" }),
                  "Hapus"
                ]
              }
            )
          ] })
        ] })
      },
      spec.header.id
    )) }),
    showForm && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 bg-black/60 flex items-end sm:items-center justify-center p-0 sm:p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white w-full sm:max-w-3xl max-h-[90vh] flex flex-col", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-5 py-4 border-b border-[#e5e7eb] bg-[#f9f9f9]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-bold text-[#1a1c1e] text-base", children: editingHeaderId ? "Edit Spesifikasi" : "Tambah Spesifikasi Baru" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          isDirty && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-amber-600 font-medium", children: "Belum tersimpan" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setShowForm(false),
              className: "p-1.5 hover:bg-[#f0f0f0]",
              "aria-label": "Tutup",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-5 h-5" })
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 overflow-y-auto px-5 py-4 space-y-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs font-semibold uppercase tracking-wide text-[#888]", children: "Judul Spesifikasi" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              value: headerTitle,
              onChange: (e) => {
                setHeaderTitle(e.target.value);
                setIsDirty(true);
              },
              placeholder: "Contoh: DESTINATOR SPESIFICATION",
              className: "mt-1",
              "data-ocid": "mmksi_spec.title_input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs font-semibold uppercase tracking-wide text-[#888]", children: "Kolom Varian" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: addColumn,
                className: "text-xs text-[#CC0000] flex items-center gap-1 hover:text-[#aa0000]",
                "data-ocid": "mmksi_spec.add_column_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-3.5 h-3.5" }),
                  " Tambah Kolom"
                ]
              }
            )
          ] }),
          columns.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-[#aaa] py-2", children: "Belum ada kolom. Minimal 1 kolom varian harus ada." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: columns.map((col, ci) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-[#888] w-5 text-center", children: ci + 1 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                value: col.name,
                onChange: (e) => {
                  setIsDirty(true);
                  setColumns(
                    (cols) => cols.map(
                      (c, i) => i === ci ? { ...c, name: e.target.value } : c
                    )
                  );
                },
                placeholder: "Nama kolom varian",
                className: "flex-1 text-sm h-8",
                "data-ocid": `mmksi_spec.column_input.${ci + 1}`
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => moveColumn(ci, -1),
                disabled: ci === 0,
                className: "p-1 hover:bg-[#f0f0f0] disabled:opacity-30",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUp, { className: "w-3.5 h-3.5" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => moveColumn(ci, 1),
                disabled: ci === columns.length - 1,
                className: "p-1 hover:bg-[#f0f0f0] disabled:opacity-30",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowDown, { className: "w-3.5 h-3.5" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => removeColumn(ci),
                className: "p-1 hover:bg-red-50 text-red-500",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5" })
              }
            )
          ] }, col.id)) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs font-semibold uppercase tracking-wide text-[#888]", children: "Tab Seksi" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: addTab,
                className: "text-xs text-[#CC0000] flex items-center gap-1 hover:text-[#aa0000]",
                "data-ocid": "mmksi_spec.add_tab_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-3.5 h-3.5" }),
                  " Tambah Tab"
                ]
              }
            )
          ] }),
          tabs.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-[#aaa] py-2", children: "Belum ada tab. Minimal 1 tab harus ada." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: tabs.map((tab, ti) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "border border-[#e5e7eb] p-3",
              "data-ocid": `mmksi_spec.tab.${ti + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-[#888] w-5 text-center", children: ti + 1 }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      value: tab.name,
                      onChange: (e) => {
                        setIsDirty(true);
                        setTabs(
                          (ts) => ts.map(
                            (t, i) => i === ti ? { ...t, name: e.target.value } : t
                          )
                        );
                      },
                      placeholder: "Nama tab",
                      className: "flex-1 text-sm h-8",
                      "data-ocid": `mmksi_spec.tab_name_input.${ti + 1}`
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-1.5 text-xs text-[#666] cursor-pointer whitespace-nowrap", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "input",
                      {
                        type: "checkbox",
                        checked: tab.isDefaultOpen,
                        onChange: () => setDefaultTab(ti),
                        className: "accent-[#CC0000]"
                      }
                    ),
                    "Buka default"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "button",
                    {
                      type: "button",
                      onClick: () => setEditingTab(tab),
                      className: "text-xs flex items-center gap-1 px-2 py-1 border border-[#CC0000] text-[#CC0000] hover:bg-red-50",
                      "data-ocid": `mmksi_spec.edit_rows_button.${ti + 1}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "w-3 h-3" }),
                        " Edit Baris"
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => moveTab(ti, -1),
                      disabled: ti === 0,
                      className: "p-1 hover:bg-[#f0f0f0] disabled:opacity-30",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUp, { className: "w-3.5 h-3.5" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => moveTab(ti, 1),
                      disabled: ti === tabs.length - 1,
                      className: "p-1 hover:bg-[#f0f0f0] disabled:opacity-30",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowDown, { className: "w-3.5 h-3.5" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => removeTab(ti),
                      className: "p-1 hover:bg-red-50 text-red-500",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5" })
                    }
                  )
                ] }),
                tab.rows.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-[#888] mt-1.5 ml-7", children: [
                  tab.rows.length,
                  " baris data"
                ] })
              ]
            },
            tab.id
          )) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 py-3 border-t border-[#e5e7eb] flex justify-end gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            variant: "outline",
            onClick: () => setShowForm(false),
            children: "Batal"
          }
        ),
        editingHeaderId ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            type: "button",
            className: "bg-[#CC0000] hover:bg-[#aa0000] text-white",
            onClick: handleSave,
            disabled: !actor || isFetching,
            "data-ocid": "mmksi_spec.save_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { className: "w-4 h-4 mr-1" }),
              " Simpan"
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            type: "button",
            className: "bg-[#CC0000] hover:bg-[#aa0000] text-white",
            onClick: handleCreateNew,
            "data-ocid": "mmksi_spec.create_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 mr-1" }),
              " Buat Spesifikasi"
            ]
          }
        )
      ] })
    ] }) }),
    editingTab && /* @__PURE__ */ jsxRuntimeExports.jsx(
      RowEditor,
      {
        tab: editingTab,
        columns,
        onSave: (updated) => {
          setTabs((ts) => ts.map((t) => t.id === updated.id ? updated : t));
          setEditingTab(null);
          setIsDirty(true);
        },
        onCancel: () => setEditingTab(null)
      }
    ),
    previewHeader && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-[#f2f2f2] w-full max-w-3xl max-h-[90vh] flex flex-col", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 py-3 bg-white border-b border-[#e5e7eb]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-sm", children: "Preview Spesifikasi" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setPreviewHeader(null),
            className: "p-1.5 hover:bg-[#f0f0f0]",
            "aria-label": "Tutup",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-5 h-5" })
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 overflow-auto p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("style", { children: SPEC_CSS }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            dangerouslySetInnerHTML: {
              __html: buildSpecHtml(
                previewHeader.header,
                previewHeader.cols,
                previewHeader.localTabs
              )
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "script",
          {
            dangerouslySetInnerHTML: { __html: SPEC_JS }
          }
        )
      ] })
    ] }) })
  ] });
}
export {
  MmksiVehicleSpec as default
};
