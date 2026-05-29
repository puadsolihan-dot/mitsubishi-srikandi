import { b as useParams, d as useNavigate, e as useQueryClient, r as reactExports, j as jsxRuntimeExports } from "./index-CCHKn2xg.js";
import { u as useActor, a as useQuery, d as useMutation, c as createActor } from "./backend-CjLMck42.js";
import { B as Button } from "./button-B1km2g8v.js";
import { I as Input } from "./input-Bb2-9rsO.js";
import { L as Label } from "./label-DDwnP0Qo.js";
import { S as Switch } from "./switch-JaxpeNy8.js";
import { u as ue } from "./index-p-DJzLLc.js";
import { P as Plus } from "./plus-25Jw_v0P.js";
import { P as Pencil } from "./pencil-CmGDymy5.js";
import { T as Trash2 } from "./trash-2-b0KBPQuY.js";
import { C as ChevronRight } from "./chevron-right-DS5KIWzN.js";
import { A as ArrowLeft } from "./arrow-left-Bsxo4Jvz.js";
import { A as ArrowUp, a as ArrowDown } from "./arrow-up-DJ7F2sur.js";
import "./utils-2v2HxlWs.js";
import "./index-BZtuJiVm.js";
import "./index-tug3g4qO.js";
import "./createLucideIcon-DNEW2LbA.js";
const defaultStandardCells = () => [
  {
    cellType: "label",
    cellContent: "",
    isPrice: false,
    priceNote: "",
    sortOrder: 1
  },
  {
    cellType: "unit",
    cellContent: "",
    isPrice: false,
    priceNote: "",
    sortOrder: 2
  },
  {
    cellType: "value",
    cellContent: "",
    isPrice: false,
    priceNote: "",
    sortOrder: 3
  }
];
const defaultMergedCells = () => [
  {
    cellType: "value",
    cellContent: "",
    isPrice: false,
    priceNote: "",
    sortOrder: 1
  }
];
function rowDataToLocal(rd) {
  return {
    id: rd.id,
    rowType: rd.rowType,
    sortOrder: Number(rd.sortOrder),
    cells: rd.cells.sort((a, b) => Number(a.sortOrder) - Number(b.sortOrder)).map((c) => ({
      id: c.id,
      cellType: c.cellType,
      cellContent: c.cellContent,
      isPrice: c.isPrice,
      priceNote: c.priceNote,
      sortOrder: Number(c.sortOrder)
    }))
  };
}
function formatPrice(val) {
  const num = Number(val.replace(/\D/g, ""));
  if (Number.isNaN(num)) return val;
  return num.toLocaleString("id-ID");
}
function RowsEditor({
  group,
  onBack,
  actor,
  qc,
  vehicleId
}) {
  const [rows, setRows] = reactExports.useState(group.rows.map(rowDataToLocal));
  const [saving, setSaving] = reactExports.useState(false);
  const addRow = (type) => {
    setRows((rs) => [
      ...rs,
      {
        rowType: type,
        sortOrder: rs.length,
        cells: type === "standard" ? defaultStandardCells() : defaultMergedCells(),
        isNew: true,
        isDirty: true
      }
    ]);
  };
  const deleteRow = async (idx) => {
    const row = rows[idx];
    if (!window.confirm("Hapus baris ini?")) return;
    if (row.id && actor) {
      await actor.deleteFusoSpecRow(row.id);
      qc.invalidateQueries({ queryKey: ["fusoSpecs", vehicleId] });
    }
    setRows((rs) => rs.filter((_, i) => i !== idx));
  };
  const moveRow = (idx, dir) => {
    setRows((rs) => {
      const arr = [...rs];
      const t = idx + dir;
      if (t < 0 || t >= arr.length) return arr;
      [arr[idx], arr[t]] = [arr[t], arr[idx]];
      return arr.map((r, i) => ({ ...r, sortOrder: i, isDirty: true }));
    });
  };
  const updateCell = (rowIdx, cellIdx, field, val) => {
    setRows(
      (rs) => rs.map((row, ri) => {
        if (ri !== rowIdx) return row;
        const cells = row.cells.map(
          (c, ci) => ci === cellIdx ? { ...c, [field]: val } : c
        );
        return { ...row, cells, isDirty: true };
      })
    );
  };
  const handleSave = async () => {
    if (!actor) return;
    setSaving(true);
    try {
      for (const row of rows) {
        if (row.isNew) {
          const newRow = await actor.addFusoSpecRow(
            group.id,
            row.rowType,
            BigInt(row.sortOrder)
          );
          for (const cell of row.cells) {
            await actor.addFusoSpecCell(
              newRow.id,
              cell.cellType,
              cell.cellContent,
              cell.isPrice,
              cell.priceNote,
              BigInt(cell.sortOrder)
            );
          }
        } else if (row.isDirty && row.id) {
          await actor.updateFusoSpecRow(row.id, BigInt(row.sortOrder));
          for (const cell of row.cells) {
            if (cell.id) {
              await actor.updateFusoSpecCell(
                cell.id,
                cell.cellContent,
                cell.isPrice,
                cell.priceNote
              );
            }
          }
        }
      }
      qc.invalidateQueries({ queryKey: ["fusoSpecs", vehicleId] });
      ue.success("Baris tersimpan");
      onBack();
    } catch (e) {
      ue.error(`Gagal: ${e instanceof Error ? e.message : "Error"}`);
    } finally {
      setSaving(false);
    }
  };
  const renderPreview = () => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border border-[#e5e7eb] overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx("table", { className: "w-full text-sm border-collapse", children: /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: rows.map((row, ri) => {
    var _a, _b, _c, _d;
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "tr",
      {
        className: `border-b border-[#f0f0f0] ${ri % 2 === 0 ? "bg-white" : "bg-[#f9fafb]"}`,
        children: row.rowType === "merged" ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "td",
          {
            colSpan: 3,
            className: "px-4 py-2 font-semibold text-[#1a1c1e]",
            children: ((_a = row.cells[0]) == null ? void 0 : _a.isPrice) ? `Rp ${formatPrice(row.cells[0].cellContent)}` : ((_b = row.cells[0]) == null ? void 0 : _b.cellContent) || /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#ccc]", children: "(kosong)" })
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2 text-[#555] w-[45%]", children: ((_c = row.cells.find((c) => c.cellType === "label")) == null ? void 0 : _c.cellContent) || /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#ccc]", children: "(label)" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2 text-[#888] w-[15%]", children: ((_d = row.cells.find((c) => c.cellType === "unit")) == null ? void 0 : _d.cellContent) || /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#ccc]", children: "(satuan)" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2 font-semibold text-[#1a1c1e] w-[40%]", children: (() => {
            const vc = row.cells.find((c) => c.cellType === "value");
            if (!vc)
              return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#ccc]", children: "(nilai)" });
            if (vc.isPrice)
              return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[#CC0000]", children: [
                "Rp ",
                formatPrice(vc.cellContent)
              ] });
            return vc.cellContent || /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#ccc]", children: "(nilai)" });
          })() })
        ] })
      },
      row.id !== void 0 ? String(row.id) : `new-row-${ri}`
    );
  }) }) }) });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: onBack,
          className: "flex items-center gap-1 text-sm text-[#888] hover:text-[#CC0000]",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }),
            " Kembali ke Grup"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-3 h-3 text-[#888]" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-[#1a1c1e] text-sm", children: group.groupLabel })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white border border-[#e5e7eb] p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-sm text-[#1a1c1e] mb-3", children: "Edit Baris" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
          rows.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-[#aaa] py-4 text-center", children: "Belum ada baris." }),
          rows.map((row, ri) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "border border-[#e5e7eb] p-3",
              "data-ocid": `fuso_spec.row.${ri + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-[#888] uppercase", children: row.rowType === "standard" ? "Standard" : "Merge" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => moveRow(ri, -1),
                        disabled: ri === 0,
                        className: "p-1 hover:bg-[#f0f0f0] disabled:opacity-30",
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
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowDown, { className: "w-3.5 h-3.5" })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => deleteRow(ri),
                        className: "p-1 hover:bg-red-50 text-red-500",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5" })
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: row.cells.map((cell, ci) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-[#888] w-12 capitalize", children: cell.cellType }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "input",
                          {
                            type: cell.isPrice ? "number" : "text",
                            value: cell.cellContent,
                            onChange: (e) => updateCell(ri, ci, "cellContent", e.target.value),
                            placeholder: cell.cellType === "label" ? "Nama spesifikasi" : cell.cellType === "unit" ? "Satuan (mm, kg...)" : "Nilai",
                            className: "flex-1 border border-[#e5e7eb] px-2 py-1.5 text-sm focus:outline-none focus:border-[#CC0000]",
                            "data-ocid": `fuso_spec.cell_input.${ri + 1}.${ci + 1}`
                          }
                        ),
                        cell.cellType === "value" && /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-1 text-xs text-[#888] whitespace-nowrap cursor-pointer", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "input",
                            {
                              type: "checkbox",
                              checked: cell.isPrice,
                              onChange: (e) => updateCell(ri, ci, "isPrice", e.target.checked),
                              className: "accent-[#CC0000]"
                            }
                          ),
                          "Harga"
                        ] })
                      ] }),
                      cell.cellType === "value" && cell.isPrice && /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "input",
                        {
                          type: "text",
                          value: cell.priceNote,
                          onChange: (e) => updateCell(ri, ci, "priceNote", e.target.value),
                          placeholder: "Catatan harga (opsional)",
                          className: "mt-1 w-full border border-[#e5e7eb] px-2 py-1 text-xs focus:outline-none focus:border-[#CC0000]"
                        }
                      )
                    ]
                  },
                  cell.id !== void 0 ? String(cell.id) : `new-cell-${ci}`
                )) })
              ]
            },
            row.id !== void 0 ? String(row.id) : `new-row-${ri}`
          ))
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 mt-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => addRow("standard"),
              className: "flex items-center gap-1 text-xs px-3 py-1.5 border border-[#CC0000] text-[#CC0000] hover:bg-red-50",
              "data-ocid": "fuso_spec.add_standard_row_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-3.5 h-3.5" }),
                " Baris Standard"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => addRow("merged"),
              className: "flex items-center gap-1 text-xs px-3 py-1.5 border border-[#e5e7eb] hover:bg-[#f9f9f9]",
              "data-ocid": "fuso_spec.add_merged_row_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-3.5 h-3.5" }),
                " Baris Merge"
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white border border-[#e5e7eb] p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-sm text-[#1a1c1e] mb-3", children: "Preview" }),
        rows.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-[#aaa] text-center py-4", children: "Tambah baris untuk melihat preview" }) : renderPreview()
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex justify-end gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "button", variant: "outline", onClick: onBack, children: "Batal" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "button",
          disabled: saving || !actor,
          className: "bg-[#CC0000] hover:bg-[#aa0000] text-white",
          onClick: handleSave,
          "data-ocid": "fuso_spec.save_rows_button",
          children: saving ? "Menyimpan..." : "Simpan Baris"
        }
      )
    ] })
  ] });
}
function FusoVehicleSpec() {
  const { vehicleId } = useParams({ strict: false });
  const navigate = useNavigate();
  const { actor, isFetching } = useActor(createActor);
  const qc = useQueryClient();
  const [view, setView] = reactExports.useState("tabs");
  const [currentTab, setCurrentTab] = reactExports.useState(null);
  const [currentGroup, setCurrentGroup] = reactExports.useState(
    null
  );
  const [showTabForm, setShowTabForm] = reactExports.useState(false);
  const [editingTab, setEditingTab] = reactExports.useState(null);
  const [tabForm, setTabForm] = reactExports.useState({
    tabLabel: "",
    tabIcon: "",
    sortOrder: 0
  });
  const [showGroupForm, setShowGroupForm] = reactExports.useState(false);
  const [editingGroup, setEditingGroup] = reactExports.useState(null);
  const [groupForm, setGroupForm] = reactExports.useState({
    groupLabel: "",
    groupIcon: "",
    isDefaultOpen: false,
    sortOrder: 0
  });
  const {
    data: specsData,
    isLoading,
    refetch
  } = useQuery({
    queryKey: ["fusoSpecs", vehicleId],
    queryFn: async () => {
      if (!actor) return null;
      const r = await actor.getFusoSpecs(BigInt(vehicleId ?? "0"));
      return r;
    },
    enabled: !!actor && !isFetching
  });
  const tabs = (specsData == null ? void 0 : specsData.tabs) ?? [];
  const createTab = useMutation({
    mutationFn: async (f) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.createFusoSpecTab(
        BigInt(vehicleId ?? "0"),
        f.tabLabel,
        f.tabIcon,
        BigInt(f.sortOrder)
      );
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["fusoSpecs", vehicleId] });
      refetch();
    }
  });
  const updateTab = useMutation({
    mutationFn: async (f) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateFusoSpecTab(
        f.id,
        f.tabLabel,
        f.tabIcon,
        BigInt(f.sortOrder)
      );
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["fusoSpecs", vehicleId] });
      refetch();
    }
  });
  const deleteTab = useMutation({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteFusoSpecTab(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["fusoSpecs", vehicleId] });
      refetch();
    }
  });
  const createGroup = useMutation({
    mutationFn: async (f) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.createFusoSpecGroup(
        f.tabId,
        f.groupLabel,
        f.groupIcon,
        f.isDefaultOpen,
        BigInt(f.sortOrder)
      );
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["fusoSpecs", vehicleId] });
      refetch();
    }
  });
  const updateGroup = useMutation({
    mutationFn: async (f) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateFusoSpecGroup(
        f.id,
        f.groupLabel,
        f.groupIcon,
        f.isDefaultOpen,
        BigInt(f.sortOrder)
      );
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["fusoSpecs", vehicleId] });
      refetch();
    }
  });
  const deleteGroup = useMutation({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteFusoSpecGroup(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["fusoSpecs", vehicleId] });
      refetch();
    }
  });
  const handleTabSubmit = async () => {
    if (!tabForm.tabLabel.trim()) {
      ue.error("Label tab wajib diisi");
      return;
    }
    try {
      if (editingTab) {
        await updateTab.mutateAsync({ ...tabForm, id: editingTab.id });
        ue.success("Tab diperbarui");
      } else {
        await createTab.mutateAsync(tabForm);
        ue.success("Tab ditambahkan");
      }
      setShowTabForm(false);
      setEditingTab(null);
      setTabForm({ tabLabel: "", tabIcon: "", sortOrder: 0 });
    } catch (e) {
      ue.error(`Gagal: ${e instanceof Error ? e.message : "Error"}`);
    }
  };
  const handleDeleteTab = (tab) => {
    if (!window.confirm(
      `Hapus tab "${tab.tabLabel}"? Semua grup dan baris di dalamnya akan ikut terhapus.`
    ))
      return;
    deleteTab.mutate(tab.id);
  };
  const handleGroupSubmit = async () => {
    if (!groupForm.groupLabel.trim()) {
      ue.error("Label grup wajib diisi");
      return;
    }
    if (!currentTab) return;
    try {
      if (editingGroup) {
        await updateGroup.mutateAsync({ ...groupForm, id: editingGroup.id });
        ue.success("Grup diperbarui");
      } else {
        await createGroup.mutateAsync({ ...groupForm, tabId: currentTab.id });
        ue.success("Grup ditambahkan");
      }
      setShowGroupForm(false);
      setEditingGroup(null);
      setGroupForm({
        groupLabel: "",
        groupIcon: "",
        isDefaultOpen: false,
        sortOrder: 0
      });
    } catch (e) {
      ue.error(`Gagal: ${e instanceof Error ? e.message : "Error"}`);
    }
  };
  const handleDeleteGroup = (group) => {
    if (!window.confirm(
      `Hapus grup "${group.groupLabel}"? Semua baris di dalamnya akan ikut terhapus.`
    ))
      return;
    deleteGroup.mutate(group.id);
  };
  if (view === "rows" && currentGroup) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Breadcrumb,
        {
          parts: [
            { label: "Fuso", onClick: () => navigate({ to: "/admin/fuso" }) },
            {
              label: "Spesifikasi",
              onClick: () => {
                setView("tabs");
                setCurrentTab(null);
                setCurrentGroup(null);
              }
            },
            {
              label: (currentTab == null ? void 0 : currentTab.tabLabel) ?? "",
              onClick: () => {
                setView("groups");
                setCurrentGroup(null);
              }
            },
            { label: currentGroup.groupLabel }
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        RowsEditor,
        {
          group: currentGroup,
          onBack: () => {
            setView("groups");
            setCurrentGroup(null);
          },
          actor,
          qc,
          vehicleId: vehicleId ?? ""
        }
      )
    ] });
  }
  if (view === "groups" && currentTab) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Breadcrumb,
        {
          parts: [
            { label: "Fuso", onClick: () => navigate({ to: "/admin/fuso" }) },
            {
              label: "Spesifikasi",
              onClick: () => {
                setView("tabs");
                setCurrentTab(null);
              }
            },
            { label: currentTab.tabLabel }
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-bold text-[#262729]", children: "Kelola Grup" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-[#888] mt-0.5", children: [
            "Tab: ",
            currentTab.tabLabel
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            onClick: () => {
              setGroupForm({
                groupLabel: "",
                groupIcon: "",
                isDefaultOpen: false,
                sortOrder: currentTab.groups.length
              });
              setEditingGroup(null);
              setShowGroupForm(true);
            },
            className: "bg-[#CC0000] hover:bg-[#aa0000] text-white",
            type: "button",
            "data-ocid": "fuso_spec.add_group_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 mr-1" }),
              "Tambah Grup Baru"
            ]
          }
        )
      ] }),
      (() => {
        const freshTab = tabs.find((t) => t.id === currentTab.id);
        const groups = (freshTab == null ? void 0 : freshTab.groups) ?? currentTab.groups;
        return /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: groups.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "bg-white p-12 text-center",
            "data-ocid": "fuso_spec.groups.empty_state",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[#888] text-sm", children: 'Belum ada grup. Klik "Tambah Grup Baru".' })
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-white overflow-hidden border border-[#e5e7eb]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-[#f9f9f9] border-b border-[#e5e7eb]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left text-xs font-semibold text-[#888] uppercase tracking-wide", children: "Grup" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left text-xs font-semibold text-[#888] uppercase tracking-wide", children: "Icon" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left text-xs font-semibold text-[#888] uppercase tracking-wide", children: "Default" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left text-xs font-semibold text-[#888] uppercase tracking-wide", children: "Baris" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left text-xs font-semibold text-[#888] uppercase tracking-wide", children: "Aksi" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: groups.map((g, gi) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "tr",
            {
              className: "border-b border-[#f0f0f0] hover:bg-[#fafafa]",
              "data-ocid": `fuso_spec.group.item.${gi + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-medium text-[#1a1c1e]", children: g.groupLabel }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-[#888] text-xs font-mono", children: g.groupIcon || "—" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: g.isDefaultOpen && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block px-2 py-0.5 text-xs bg-green-100 text-green-700 font-semibold", children: "Default" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 text-[#888]", children: [
                  g.rows.length,
                  " baris"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "button",
                    {
                      type: "button",
                      onClick: () => {
                        setCurrentGroup(g);
                        setView("rows");
                      },
                      className: "flex items-center gap-1 px-2 py-1 text-xs border border-[#CC0000] text-[#CC0000] hover:bg-red-50",
                      "data-ocid": `fuso_spec.kelola_rows_button.${gi + 1}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "w-3 h-3" }),
                        " Kelola Baris"
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => {
                        setGroupForm({
                          groupLabel: g.groupLabel,
                          groupIcon: g.groupIcon,
                          isDefaultOpen: g.isDefaultOpen,
                          sortOrder: Number(g.sortOrder)
                        });
                        setEditingGroup({
                          id: g.id,
                          tabId: currentTab.id,
                          groupLabel: g.groupLabel,
                          groupIcon: g.groupIcon,
                          isDefaultOpen: g.isDefaultOpen,
                          sortOrder: g.sortOrder,
                          createdAt: 0n,
                          updatedAt: 0n
                        });
                        setShowGroupForm(true);
                      },
                      className: "p-1.5 border border-[#e5e7eb] hover:bg-[#f9f9f9]",
                      "data-ocid": `fuso_spec.edit_group_button.${gi + 1}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "w-3.5 h-3.5" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => handleDeleteGroup(g),
                      className: "p-1.5 border border-red-200 text-red-500 hover:bg-red-50",
                      "data-ocid": `fuso_spec.delete_group_button.${gi + 1}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5" })
                    }
                  )
                ] }) })
              ]
            },
            String(g.id)
          )) })
        ] }) }) });
      })(),
      showGroupForm && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        InlineForm,
        {
          title: editingGroup ? "Edit Grup" : "Tambah Grup Baru",
          onClose: () => {
            setShowGroupForm(false);
            setEditingGroup(null);
          },
          onSubmit: handleGroupSubmit,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(FormRow, { label: "Label Grup", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                value: groupForm.groupLabel,
                onChange: (e) => setGroupForm((f) => ({ ...f, groupLabel: e.target.value })),
                placeholder: "Contoh: Mesin, Dimensi",
                "data-ocid": "fuso_spec.group_label_input"
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(FormRow, { label: "Icon (Font Awesome class)", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                value: groupForm.groupIcon,
                onChange: (e) => setGroupForm((f) => ({ ...f, groupIcon: e.target.value })),
                placeholder: "Contoh: fas fa-gear"
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(FormRow, { label: "Sort Order", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                type: "number",
                value: groupForm.sortOrder,
                onChange: (e) => setGroupForm((f) => ({
                  ...f,
                  sortOrder: Number(e.target.value)
                }))
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(FormRow, { label: "Default Terbuka", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Switch,
              {
                checked: groupForm.isDefaultOpen,
                onCheckedChange: (v) => setGroupForm((f) => ({ ...f, isDefaultOpen: v }))
              }
            ) })
          ]
        }
      )
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Breadcrumb,
      {
        parts: [
          { label: "Fuso", onClick: () => navigate({ to: "/admin/fuso" }) },
          { label: "Spesifikasi" }
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-bold text-[#262729]", children: "Kelola Spesifikasi Kendaraan" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-[#888] mt-0.5", children: [
          "Fuso — Vehicle ID: ",
          vehicleId
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          onClick: () => {
            setTabForm({ tabLabel: "", tabIcon: "", sortOrder: tabs.length });
            setEditingTab(null);
            setShowTabForm(true);
          },
          className: "bg-[#CC0000] hover:bg-[#aa0000] text-white",
          type: "button",
          "data-ocid": "fuso_spec.add_tab_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 mr-1" }),
            "Tambah Tab Baru"
          ]
        }
      )
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-white p-12 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "animate-spin w-8 h-8 border-4 border-[#CC0000] border-t-transparent rounded-full" }) }) : tabs.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "bg-white p-12 text-center",
        "data-ocid": "fuso_spec.tabs.empty_state",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[#888] text-sm", children: 'Belum ada tab spesifikasi. Klik "Tambah Tab Baru".' })
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-white overflow-hidden border border-[#e5e7eb]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-[#f9f9f9] border-b border-[#e5e7eb]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left text-xs font-semibold text-[#888] uppercase tracking-wide", children: "Tab" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left text-xs font-semibold text-[#888] uppercase tracking-wide", children: "Icon" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left text-xs font-semibold text-[#888] uppercase tracking-wide", children: "Urutan" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left text-xs font-semibold text-[#888] uppercase tracking-wide", children: "Grup" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left text-xs font-semibold text-[#888] uppercase tracking-wide", children: "Aksi" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: tabs.map((tab, ti) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "tr",
        {
          className: "border-b border-[#f0f0f0] hover:bg-[#fafafa]",
          "data-ocid": `fuso_spec.tab.item.${ti + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-medium text-[#1a1c1e]", children: tab.tabLabel }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-[#888] text-xs font-mono", children: tab.tabIcon || "—" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-[#888]", children: Number(tab.sortOrder) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 text-[#888]", children: [
              tab.groups.length,
              " grup"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    setCurrentTab(tab);
                    setView("groups");
                  },
                  className: "flex items-center gap-1 px-2 py-1 text-xs border border-[#CC0000] text-[#CC0000] hover:bg-red-50",
                  "data-ocid": `fuso_spec.kelola_groups_button.${ti + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "w-3 h-3" }),
                    " Kelola Grup"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    setTabForm({
                      tabLabel: tab.tabLabel,
                      tabIcon: tab.tabIcon,
                      sortOrder: Number(tab.sortOrder)
                    });
                    const matchingTab = tabs.find((t) => t.id === tab.id);
                    setEditingTab(
                      matchingTab ? {
                        id: matchingTab.id,
                        vehicleId: BigInt(vehicleId ?? "0"),
                        tabLabel: matchingTab.tabLabel,
                        tabIcon: matchingTab.tabIcon,
                        sortOrder: matchingTab.sortOrder,
                        createdAt: 0n,
                        updatedAt: 0n
                      } : null
                    );
                    setShowTabForm(true);
                  },
                  className: "p-1.5 border border-[#e5e7eb] hover:bg-[#f9f9f9]",
                  "data-ocid": `fuso_spec.edit_tab_button.${ti + 1}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "w-3.5 h-3.5" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => handleDeleteTab(tab),
                  className: "p-1.5 border border-red-200 text-red-500 hover:bg-red-50",
                  "data-ocid": `fuso_spec.delete_tab_button.${ti + 1}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5" })
                }
              )
            ] }) })
          ]
        },
        String(tab.id)
      )) })
    ] }) }),
    showTabForm && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      InlineForm,
      {
        title: editingTab ? "Edit Tab" : "Tambah Tab Baru",
        onClose: () => {
          setShowTabForm(false);
          setEditingTab(null);
        },
        onSubmit: handleTabSubmit,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(FormRow, { label: "Label Tab", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              value: tabForm.tabLabel,
              onChange: (e) => setTabForm((f) => ({ ...f, tabLabel: e.target.value })),
              placeholder: "Contoh: Spesifikasi, Harga",
              "data-ocid": "fuso_spec.tab_label_input"
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(FormRow, { label: "Icon (Font Awesome class)", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              value: tabForm.tabIcon,
              onChange: (e) => setTabForm((f) => ({ ...f, tabIcon: e.target.value })),
              placeholder: "Contoh: fas fa-list-check"
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(FormRow, { label: "Sort Order", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              type: "number",
              value: tabForm.sortOrder,
              onChange: (e) => setTabForm((f) => ({ ...f, sortOrder: Number(e.target.value) }))
            }
          ) })
        ]
      }
    )
  ] });
}
function Breadcrumb({
  parts
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2 mb-4 text-sm text-[#888]", children: parts.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
    i > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-3 h-3" }),
    p.onClick ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        onClick: p.onClick,
        className: "hover:text-[#CC0000] transition-colors",
        children: p.label
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#1a1c1e] font-semibold", children: p.label })
  ] }, p.label ?? String(i))) });
}
function InlineForm({
  title,
  onClose,
  onSubmit,
  children
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white w-full max-w-md", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-5 py-4 border-b border-[#e5e7eb] bg-[#f9f9f9]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-bold text-[#1a1c1e]", children: title }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: onClose,
          className: "p-1.5 hover:bg-[#f0f0f0]",
          "aria-label": "Tutup",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" })
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-5 py-4 space-y-4", children }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 py-3 border-t border-[#e5e7eb] flex justify-end gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "button", variant: "outline", onClick: onClose, children: "Batal" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "button",
          className: "bg-[#CC0000] hover:bg-[#aa0000] text-white",
          onClick: onSubmit,
          "data-ocid": "fuso_spec.form_submit_button",
          children: "Simpan"
        }
      )
    ] })
  ] }) });
}
function FormRow({
  label,
  children
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs font-semibold uppercase tracking-wide text-[#888] mb-1 block", children: label }),
    children
  ] });
}
export {
  FusoVehicleSpec as default
};
