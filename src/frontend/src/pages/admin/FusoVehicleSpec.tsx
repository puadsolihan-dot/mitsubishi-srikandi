import { createActor } from "@/backend";
import type {
  FusoSpecCell,
  FusoSpecCellData,
  FusoSpecGroup,
  FusoSpecGroupData,
  FusoSpecRow,
  FusoSpecRowData,
  FusoSpecTab,
  FusoSpecTabData,
  backendInterface,
} from "@/backend";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate, useParams } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  ChevronRight,
  Pencil,
  Plus,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

// ─── Types ────────────────────────────────────────────────────────────────────

type ViewState = "tabs" | "groups" | "rows";

interface TabForm {
  tabLabel: string;
  tabIcon: string;
  sortOrder: number;
}

interface GroupForm {
  groupLabel: string;
  groupIcon: string;
  isDefaultOpen: boolean;
  sortOrder: number;
}

interface LocalRow {
  id?: bigint;
  rowType: "standard" | "merged";
  sortOrder: number;
  cells: LocalCell[];
  isDirty?: boolean;
  isNew?: boolean;
}

interface LocalCell {
  id?: bigint;
  cellType: "label" | "unit" | "value";
  cellContent: string;
  isPrice: boolean;
  priceNote: string;
  sortOrder: number;
}

const defaultStandardCells = (): LocalCell[] => [
  {
    cellType: "label",
    cellContent: "",
    isPrice: false,
    priceNote: "",
    sortOrder: 1,
  },
  {
    cellType: "unit",
    cellContent: "",
    isPrice: false,
    priceNote: "",
    sortOrder: 2,
  },
  {
    cellType: "value",
    cellContent: "",
    isPrice: false,
    priceNote: "",
    sortOrder: 3,
  },
];

const defaultMergedCells = (): LocalCell[] => [
  {
    cellType: "value",
    cellContent: "",
    isPrice: false,
    priceNote: "",
    sortOrder: 1,
  },
];

function rowDataToLocal(rd: FusoSpecRowData): LocalRow {
  return {
    id: rd.id,
    rowType: rd.rowType as "standard" | "merged",
    sortOrder: Number(rd.sortOrder),
    cells: rd.cells
      .sort((a, b) => Number(a.sortOrder) - Number(b.sortOrder))
      .map((c) => ({
        id: c.id as bigint | undefined,
        cellType: c.cellType as "label" | "unit" | "value",
        cellContent: c.cellContent,
        isPrice: c.isPrice,
        priceNote: c.priceNote,
        sortOrder: Number(c.sortOrder),
      })),
  };
}

function formatPrice(val: string): string {
  const num = Number(val.replace(/\D/g, ""));
  if (Number.isNaN(num)) return val;
  return num.toLocaleString("id-ID");
}

// ─── Row Editor ───────────────────────────────────────────────────────────────

function RowsEditor({
  group,
  onBack,
  actor,
  qc,
  vehicleId,
}: {
  group: FusoSpecGroupData;
  onBack: () => void;
  actor: backendInterface | null;
  qc: ReturnType<typeof useQueryClient>;
  vehicleId: string;
}) {
  const [rows, setRows] = useState<LocalRow[]>(group.rows.map(rowDataToLocal));
  const [saving, setSaving] = useState(false);

  const addRow = (type: "standard" | "merged") => {
    setRows((rs) => [
      ...rs,
      {
        rowType: type,
        sortOrder: rs.length,
        cells:
          type === "standard" ? defaultStandardCells() : defaultMergedCells(),
        isNew: true,
        isDirty: true,
      },
    ]);
  };

  const deleteRow = async (idx: number) => {
    const row = rows[idx];
    if (!window.confirm("Hapus baris ini?")) return;
    if (row.id && actor) {
      await actor.deleteFusoSpecRow(row.id!);
      qc.invalidateQueries({ queryKey: ["fusoSpecs", vehicleId] });
    }
    setRows((rs) => rs.filter((_, i) => i !== idx));
  };

  const moveRow = (idx: number, dir: -1 | 1) => {
    setRows((rs) => {
      const arr = [...rs];
      const t = idx + dir;
      if (t < 0 || t >= arr.length) return arr;
      [arr[idx], arr[t]] = [arr[t], arr[idx]];
      return arr.map((r, i) => ({ ...r, sortOrder: i, isDirty: true }));
    });
  };

  const updateCell = (
    rowIdx: number,
    cellIdx: number,
    field: keyof LocalCell,
    val: string | boolean,
  ) => {
    setRows((rs) =>
      rs.map((row, ri) => {
        if (ri !== rowIdx) return row;
        const cells = row.cells.map((c, ci) =>
          ci === cellIdx ? { ...c, [field]: val } : c,
        );
        return { ...row, cells, isDirty: true };
      }),
    );
  };

  const handleSave = async () => {
    if (!actor) return;
    setSaving(true);
    try {
      for (const row of rows) {
        if (row.isNew) {
          const newRow = await actor.addFusoSpecRow(
            group.id!,
            row.rowType,
            BigInt(row.sortOrder),
          );
          for (const cell of row.cells) {
            await actor.addFusoSpecCell(
              newRow.id!,
              cell.cellType,
              cell.cellContent,
              cell.isPrice,
              cell.priceNote,
              BigInt(cell.sortOrder),
            );
          }
        } else if (row.isDirty && row.id) {
          await actor.updateFusoSpecRow(row.id!, BigInt(row.sortOrder));
          for (const cell of row.cells) {
            if (cell.id) {
              await actor.updateFusoSpecCell(
                cell.id!,
                cell.cellContent,
                cell.isPrice,
                cell.priceNote,
              );
            }
          }
        }
      }
      qc.invalidateQueries({ queryKey: ["fusoSpecs", vehicleId] });
      toast.success("Baris tersimpan");
      onBack();
    } catch (e) {
      toast.error(`Gagal: ${e instanceof Error ? e.message : "Error"}`);
    } finally {
      setSaving(false);
    }
  };

  // Preview render
  const renderPreview = () => (
    <div className="border border-[#e5e7eb] overflow-x-auto">
      <table className="w-full text-sm border-collapse">
        <tbody>
          {rows.map((row, ri) => (
            <tr
              key={row.id !== undefined ? String(row.id) : `new-row-${ri}`}
              className={`border-b border-[#f0f0f0] ${ri % 2 === 0 ? "bg-white" : "bg-[#f9fafb]"}`}
            >
              {row.rowType === "merged" ? (
                <td
                  colSpan={3}
                  className="px-4 py-2 font-semibold text-[#1a1c1e]"
                >
                  {row.cells[0]?.isPrice
                    ? `Rp ${formatPrice(row.cells[0].cellContent)}`
                    : row.cells[0]?.cellContent || (
                        <span className="text-[#ccc]">(kosong)</span>
                      )}
                </td>
              ) : (
                <>
                  <td className="px-4 py-2 text-[#555] w-[45%]">
                    {row.cells.find((c) => c.cellType === "label")
                      ?.cellContent || (
                      <span className="text-[#ccc]">(label)</span>
                    )}
                  </td>
                  <td className="px-4 py-2 text-[#888] w-[15%]">
                    {row.cells.find((c) => c.cellType === "unit")
                      ?.cellContent || (
                      <span className="text-[#ccc]">(satuan)</span>
                    )}
                  </td>
                  <td className="px-4 py-2 font-semibold text-[#1a1c1e] w-[40%]">
                    {(() => {
                      const vc = row.cells.find((c) => c.cellType === "value");
                      if (!vc)
                        return <span className="text-[#ccc]">(nilai)</span>;
                      if (vc.isPrice)
                        return (
                          <span className="text-[#CC0000]">
                            Rp {formatPrice(vc.cellContent)}
                          </span>
                        );
                      return (
                        vc.cellContent || (
                          <span className="text-[#ccc]">(nilai)</span>
                        )
                      );
                    })()}
                  </td>
                </>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <div>
      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-1 text-sm text-[#888] hover:text-[#CC0000]"
        >
          <ArrowLeft className="w-4 h-4" /> Kembali ke Grup
        </button>
        <ChevronRight className="w-3 h-3 text-[#888]" />
        <span className="font-semibold text-[#1a1c1e] text-sm">
          {group.groupLabel}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Editor */}
        <div className="bg-white border border-[#e5e7eb] p-4">
          <h3 className="font-semibold text-sm text-[#1a1c1e] mb-3">
            Edit Baris
          </h3>
          <div className="space-y-3">
            {rows.length === 0 && (
              <p className="text-xs text-[#aaa] py-4 text-center">
                Belum ada baris.
              </p>
            )}
            {rows.map((row, ri) => (
              <div
                key={row.id !== undefined ? String(row.id) : `new-row-${ri}`}
                className="border border-[#e5e7eb] p-3"
                data-ocid={`fuso_spec.row.${ri + 1}`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-[#888] uppercase">
                    {row.rowType === "standard" ? "Standard" : "Merge"}
                  </span>
                  <div className="flex gap-1">
                    <button
                      type="button"
                      onClick={() => moveRow(ri, -1)}
                      disabled={ri === 0}
                      className="p-1 hover:bg-[#f0f0f0] disabled:opacity-30"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveRow(ri, 1)}
                      disabled={ri === rows.length - 1}
                      className="p-1 hover:bg-[#f0f0f0] disabled:opacity-30"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteRow(ri)}
                      className="p-1 hover:bg-red-50 text-red-500"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
                <div className="space-y-2">
                  {row.cells.map((cell, ci) => (
                    <div
                      key={
                        cell.id !== undefined
                          ? String(cell.id)
                          : `new-cell-${ci}`
                      }
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-[#888] w-12 capitalize">
                          {cell.cellType}
                        </span>
                        <input
                          type={cell.isPrice ? "number" : "text"}
                          value={cell.cellContent}
                          onChange={(e) =>
                            updateCell(ri, ci, "cellContent", e.target.value)
                          }
                          placeholder={
                            cell.cellType === "label"
                              ? "Nama spesifikasi"
                              : cell.cellType === "unit"
                                ? "Satuan (mm, kg...)"
                                : "Nilai"
                          }
                          className="flex-1 border border-[#e5e7eb] px-2 py-1.5 text-sm focus:outline-none focus:border-[#CC0000]"
                          data-ocid={`fuso_spec.cell_input.${ri + 1}.${ci + 1}`}
                        />
                        {cell.cellType === "value" && (
                          <label className="flex items-center gap-1 text-xs text-[#888] whitespace-nowrap cursor-pointer">
                            <input
                              type="checkbox"
                              checked={cell.isPrice}
                              onChange={(e) =>
                                updateCell(ri, ci, "isPrice", e.target.checked)
                              }
                              className="accent-[#CC0000]"
                            />
                            Harga
                          </label>
                        )}
                      </div>
                      {cell.cellType === "value" && cell.isPrice && (
                        <input
                          type="text"
                          value={cell.priceNote}
                          onChange={(e) =>
                            updateCell(ri, ci, "priceNote", e.target.value)
                          }
                          placeholder="Catatan harga (opsional)"
                          className="mt-1 w-full border border-[#e5e7eb] px-2 py-1 text-xs focus:outline-none focus:border-[#CC0000]"
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="flex gap-2 mt-3">
            <button
              type="button"
              onClick={() => addRow("standard")}
              className="flex items-center gap-1 text-xs px-3 py-1.5 border border-[#CC0000] text-[#CC0000] hover:bg-red-50"
              data-ocid="fuso_spec.add_standard_row_button"
            >
              <Plus className="w-3.5 h-3.5" /> Baris Standard
            </button>
            <button
              type="button"
              onClick={() => addRow("merged")}
              className="flex items-center gap-1 text-xs px-3 py-1.5 border border-[#e5e7eb] hover:bg-[#f9f9f9]"
              data-ocid="fuso_spec.add_merged_row_button"
            >
              <Plus className="w-3.5 h-3.5" /> Baris Merge
            </button>
          </div>
        </div>

        {/* Preview */}
        <div className="bg-white border border-[#e5e7eb] p-4">
          <h3 className="font-semibold text-sm text-[#1a1c1e] mb-3">Preview</h3>
          {rows.length === 0 ? (
            <p className="text-xs text-[#aaa] text-center py-4">
              Tambah baris untuk melihat preview
            </p>
          ) : (
            renderPreview()
          )}
        </div>
      </div>

      {/* Save */}
      <div className="mt-4 flex justify-end gap-2">
        <Button type="button" variant="outline" onClick={onBack}>
          Batal
        </Button>
        <Button
          type="button"
          disabled={saving || !actor}
          className="bg-[#CC0000] hover:bg-[#aa0000] text-white"
          onClick={handleSave}
          data-ocid="fuso_spec.save_rows_button"
        >
          {saving ? "Menyimpan..." : "Simpan Baris"}
        </Button>
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function FusoVehicleSpec() {
  const { vehicleId } = useParams({ strict: false });
  const navigate = useNavigate();
  const { actor, isFetching } = useActor(createActor);
  const qc = useQueryClient();

  const [view, setView] = useState<ViewState>("tabs");
  const [currentTab, setCurrentTab] = useState<FusoSpecTabData | null>(null);
  const [currentGroup, setCurrentGroup] = useState<FusoSpecGroupData | null>(
    null,
  );

  // Tab form
  const [showTabForm, setShowTabForm] = useState(false);
  const [editingTab, setEditingTab] = useState<FusoSpecTab | null>(null);
  const [tabForm, setTabForm] = useState<TabForm>({
    tabLabel: "",
    tabIcon: "",
    sortOrder: 0,
  });

  // Group form
  const [showGroupForm, setShowGroupForm] = useState(false);
  const [editingGroup, setEditingGroup] = useState<FusoSpecGroup | null>(null);
  const [groupForm, setGroupForm] = useState<GroupForm>({
    groupLabel: "",
    groupIcon: "",
    isDefaultOpen: false,
    sortOrder: 0,
  });

  // ── Query ──────────────────────────────────────────────────────────────
  const {
    data: specsData,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["fusoSpecs", vehicleId],
    queryFn: async () => {
      if (!actor) return null;
      const r = await actor.getFusoSpecs(BigInt(vehicleId ?? "0"));
      return r;
    },
    enabled: !!actor && !isFetching,
  });

  const tabs = specsData?.tabs ?? [];

  // ── Tab Mutations ──────────────────────────────────────────────────────
  const createTab = useMutation({
    mutationFn: async (f: TabForm) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.createFusoSpecTab(
        BigInt(vehicleId ?? "0"),
        f.tabLabel,
        f.tabIcon,
        BigInt(f.sortOrder),
      );
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["fusoSpecs", vehicleId] });
      refetch();
    },
  });

  const updateTab = useMutation({
    mutationFn: async (f: TabForm & { id: bigint }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateFusoSpecTab(
        f.id,
        f.tabLabel,
        f.tabIcon,
        BigInt(f.sortOrder),
      );
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["fusoSpecs", vehicleId] });
      refetch();
    },
  });

  const deleteTab = useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteFusoSpecTab(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["fusoSpecs", vehicleId] });
      refetch();
    },
  });

  // ── Group Mutations ────────────────────────────────────────────────────
  const createGroup = useMutation({
    mutationFn: async (f: GroupForm & { tabId: bigint }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.createFusoSpecGroup(
        f.tabId,
        f.groupLabel,
        f.groupIcon,
        f.isDefaultOpen,
        BigInt(f.sortOrder),
      );
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["fusoSpecs", vehicleId] });
      refetch();
    },
  });

  const updateGroup = useMutation({
    mutationFn: async (f: GroupForm & { id: bigint }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateFusoSpecGroup(
        f.id,
        f.groupLabel,
        f.groupIcon,
        f.isDefaultOpen,
        BigInt(f.sortOrder),
      );
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["fusoSpecs", vehicleId] });
      refetch();
    },
  });

  const deleteGroup = useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteFusoSpecGroup(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["fusoSpecs", vehicleId] });
      refetch();
    },
  });

  // ── Tab Handlers ───────────────────────────────────────────────────────
  const handleTabSubmit = async () => {
    if (!tabForm.tabLabel.trim()) {
      toast.error("Label tab wajib diisi");
      return;
    }
    try {
      if (editingTab) {
        await updateTab.mutateAsync({ ...tabForm, id: editingTab.id });
        toast.success("Tab diperbarui");
      } else {
        await createTab.mutateAsync(tabForm);
        toast.success("Tab ditambahkan");
      }
      setShowTabForm(false);
      setEditingTab(null);
      setTabForm({ tabLabel: "", tabIcon: "", sortOrder: 0 });
    } catch (e) {
      toast.error(`Gagal: ${e instanceof Error ? e.message : "Error"}`);
    }
  };

  const handleDeleteTab = (tab: FusoSpecTabData) => {
    if (
      !window.confirm(
        `Hapus tab "${tab.tabLabel}"? Semua grup dan baris di dalamnya akan ikut terhapus.`,
      )
    )
      return;
    deleteTab.mutate(tab.id);
  };

  // ── Group Handlers ─────────────────────────────────────────────────────
  const handleGroupSubmit = async () => {
    if (!groupForm.groupLabel.trim()) {
      toast.error("Label grup wajib diisi");
      return;
    }
    if (!currentTab) return;
    try {
      if (editingGroup) {
        await updateGroup.mutateAsync({ ...groupForm, id: editingGroup.id });
        toast.success("Grup diperbarui");
      } else {
        await createGroup.mutateAsync({ ...groupForm, tabId: currentTab.id });
        toast.success("Grup ditambahkan");
      }
      setShowGroupForm(false);
      setEditingGroup(null);
      setGroupForm({
        groupLabel: "",
        groupIcon: "",
        isDefaultOpen: false,
        sortOrder: 0,
      });
    } catch (e) {
      toast.error(`Gagal: ${e instanceof Error ? e.message : "Error"}`);
    }
  };

  const handleDeleteGroup = (group: FusoSpecGroupData) => {
    if (
      !window.confirm(
        `Hapus grup "${group.groupLabel}"? Semua baris di dalamnya akan ikut terhapus.`,
      )
    )
      return;
    deleteGroup.mutate(group.id);
  };

  // ── Render: Rows ───────────────────────────────────────────────────────
  if (view === "rows" && currentGroup) {
    return (
      <div className="max-w-4xl mx-auto">
        <Breadcrumb
          parts={[
            { label: "Fuso", onClick: () => navigate({ to: "/admin/fuso" }) },
            {
              label: "Spesifikasi",
              onClick: () => {
                setView("tabs");
                setCurrentTab(null);
                setCurrentGroup(null);
              },
            },
            {
              label: currentTab?.tabLabel ?? "",
              onClick: () => {
                setView("groups");
                setCurrentGroup(null);
              },
            },
            { label: currentGroup.groupLabel },
          ]}
        />
        <RowsEditor
          group={currentGroup}
          onBack={() => {
            setView("groups");
            setCurrentGroup(null);
          }}
          actor={actor as backendInterface | null}
          qc={qc}
          vehicleId={vehicleId ?? ""}
        />
      </div>
    );
  }

  // ── Render: Groups ─────────────────────────────────────────────────────
  if (view === "groups" && currentTab) {
    return (
      <div className="max-w-4xl mx-auto">
        <Breadcrumb
          parts={[
            { label: "Fuso", onClick: () => navigate({ to: "/admin/fuso" }) },
            {
              label: "Spesifikasi",
              onClick: () => {
                setView("tabs");
                setCurrentTab(null);
              },
            },
            { label: currentTab.tabLabel },
          ]}
        />

        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-xl font-bold text-[#262729]">Kelola Grup</h1>
            <p className="text-sm text-[#888] mt-0.5">
              Tab: {currentTab.tabLabel}
            </p>
          </div>
          <Button
            onClick={() => {
              setGroupForm({
                groupLabel: "",
                groupIcon: "",
                isDefaultOpen: false,
                sortOrder: currentTab.groups.length,
              });
              setEditingGroup(null);
              setShowGroupForm(true);
            }}
            className="bg-[#CC0000] hover:bg-[#aa0000] text-white"
            type="button"
            data-ocid="fuso_spec.add_group_button"
          >
            <Plus className="w-4 h-4 mr-1" />
            Tambah Grup Baru
          </Button>
        </div>

        {/* Refresh current tab from specsData */}
        {(() => {
          const freshTab = tabs.find((t) => t.id === currentTab.id);
          const groups = freshTab?.groups ?? currentTab.groups;
          return (
            <>
              {groups.length === 0 ? (
                <div
                  className="bg-white p-12 text-center"
                  data-ocid="fuso_spec.groups.empty_state"
                >
                  <p className="text-[#888] text-sm">
                    Belum ada grup. Klik "Tambah Grup Baru".
                  </p>
                </div>
              ) : (
                <div className="bg-white overflow-hidden border border-[#e5e7eb]">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-[#f9f9f9] border-b border-[#e5e7eb]">
                        <th className="px-4 py-3 text-left text-xs font-semibold text-[#888] uppercase tracking-wide">
                          Grup
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-semibold text-[#888] uppercase tracking-wide">
                          Icon
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-semibold text-[#888] uppercase tracking-wide">
                          Default
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-semibold text-[#888] uppercase tracking-wide">
                          Baris
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-semibold text-[#888] uppercase tracking-wide">
                          Aksi
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {groups.map((g, gi) => (
                        <tr
                          key={String(g.id)}
                          className="border-b border-[#f0f0f0] hover:bg-[#fafafa]"
                          data-ocid={`fuso_spec.group.item.${gi + 1}`}
                        >
                          <td className="px-4 py-3 font-medium text-[#1a1c1e]">
                            {g.groupLabel}
                          </td>
                          <td className="px-4 py-3 text-[#888] text-xs font-mono">
                            {g.groupIcon || "—"}
                          </td>
                          <td className="px-4 py-3">
                            {g.isDefaultOpen && (
                              <span className="inline-block px-2 py-0.5 text-xs bg-green-100 text-green-700 font-semibold">
                                Default
                              </span>
                            )}
                          </td>
                          <td className="px-4 py-3 text-[#888]">
                            {g.rows.length} baris
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex gap-2">
                              <button
                                type="button"
                                onClick={() => {
                                  setCurrentGroup(g);
                                  setView("rows");
                                }}
                                className="flex items-center gap-1 px-2 py-1 text-xs border border-[#CC0000] text-[#CC0000] hover:bg-red-50"
                                data-ocid={`fuso_spec.kelola_rows_button.${gi + 1}`}
                              >
                                <Pencil className="w-3 h-3" /> Kelola Baris
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setGroupForm({
                                    groupLabel: g.groupLabel,
                                    groupIcon: g.groupIcon,
                                    isDefaultOpen: g.isDefaultOpen,
                                    sortOrder: Number(g.sortOrder),
                                  });
                                  setEditingGroup({
                                    id: g.id,
                                    tabId: currentTab.id,
                                    groupLabel: g.groupLabel,
                                    groupIcon: g.groupIcon,
                                    isDefaultOpen: g.isDefaultOpen,
                                    sortOrder: g.sortOrder,
                                    createdAt: 0n,
                                    updatedAt: 0n,
                                  });
                                  setShowGroupForm(true);
                                }}
                                className="p-1.5 border border-[#e5e7eb] hover:bg-[#f9f9f9]"
                                data-ocid={`fuso_spec.edit_group_button.${gi + 1}`}
                              >
                                <Pencil className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteGroup(g)}
                                className="p-1.5 border border-red-200 text-red-500 hover:bg-red-50"
                                data-ocid={`fuso_spec.delete_group_button.${gi + 1}`}
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </>
          );
        })()}

        {/* Group Form */}
        {showGroupForm && (
          <InlineForm
            title={editingGroup ? "Edit Grup" : "Tambah Grup Baru"}
            onClose={() => {
              setShowGroupForm(false);
              setEditingGroup(null);
            }}
            onSubmit={handleGroupSubmit}
          >
            <FormRow label="Label Grup">
              <Input
                value={groupForm.groupLabel}
                onChange={(e) =>
                  setGroupForm((f) => ({ ...f, groupLabel: e.target.value }))
                }
                placeholder="Contoh: Mesin, Dimensi"
                data-ocid="fuso_spec.group_label_input"
              />
            </FormRow>
            <FormRow label="Icon (Font Awesome class)">
              <Input
                value={groupForm.groupIcon}
                onChange={(e) =>
                  setGroupForm((f) => ({ ...f, groupIcon: e.target.value }))
                }
                placeholder="Contoh: fas fa-gear"
              />
            </FormRow>
            <FormRow label="Sort Order">
              <Input
                type="number"
                value={groupForm.sortOrder}
                onChange={(e) =>
                  setGroupForm((f) => ({
                    ...f,
                    sortOrder: Number(e.target.value),
                  }))
                }
              />
            </FormRow>
            <FormRow label="Default Terbuka">
              <Switch
                checked={groupForm.isDefaultOpen}
                onCheckedChange={(v) =>
                  setGroupForm((f) => ({ ...f, isDefaultOpen: v }))
                }
              />
            </FormRow>
          </InlineForm>
        )}
      </div>
    );
  }

  // ── Render: Tabs ───────────────────────────────────────────────────────
  return (
    <div className="max-w-4xl mx-auto">
      <Breadcrumb
        parts={[
          { label: "Fuso", onClick: () => navigate({ to: "/admin/fuso" }) },
          { label: "Spesifikasi" },
        ]}
      />

      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-[#262729]">
            Kelola Spesifikasi Kendaraan
          </h1>
          <p className="text-sm text-[#888] mt-0.5">
            Fuso — Vehicle ID: {vehicleId}
          </p>
        </div>
        <Button
          onClick={() => {
            setTabForm({ tabLabel: "", tabIcon: "", sortOrder: tabs.length });
            setEditingTab(null);
            setShowTabForm(true);
          }}
          className="bg-[#CC0000] hover:bg-[#aa0000] text-white"
          type="button"
          data-ocid="fuso_spec.add_tab_button"
        >
          <Plus className="w-4 h-4 mr-1" />
          Tambah Tab Baru
        </Button>
      </div>

      {isLoading ? (
        <div className="bg-white p-12 flex items-center justify-center">
          <div className="animate-spin w-8 h-8 border-4 border-[#CC0000] border-t-transparent rounded-full" />
        </div>
      ) : tabs.length === 0 ? (
        <div
          className="bg-white p-12 text-center"
          data-ocid="fuso_spec.tabs.empty_state"
        >
          <p className="text-[#888] text-sm">
            Belum ada tab spesifikasi. Klik "Tambah Tab Baru".
          </p>
        </div>
      ) : (
        <div className="bg-white overflow-hidden border border-[#e5e7eb]">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#f9f9f9] border-b border-[#e5e7eb]">
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#888] uppercase tracking-wide">
                  Tab
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#888] uppercase tracking-wide">
                  Icon
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#888] uppercase tracking-wide">
                  Urutan
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#888] uppercase tracking-wide">
                  Grup
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#888] uppercase tracking-wide">
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody>
              {tabs.map((tab, ti) => (
                <tr
                  key={String(tab.id)}
                  className="border-b border-[#f0f0f0] hover:bg-[#fafafa]"
                  data-ocid={`fuso_spec.tab.item.${ti + 1}`}
                >
                  <td className="px-4 py-3 font-medium text-[#1a1c1e]">
                    {tab.tabLabel}
                  </td>
                  <td className="px-4 py-3 text-[#888] text-xs font-mono">
                    {tab.tabIcon || "—"}
                  </td>
                  <td className="px-4 py-3 text-[#888]">
                    {Number(tab.sortOrder)}
                  </td>
                  <td className="px-4 py-3 text-[#888]">
                    {tab.groups.length} grup
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setCurrentTab(tab);
                          setView("groups");
                        }}
                        className="flex items-center gap-1 px-2 py-1 text-xs border border-[#CC0000] text-[#CC0000] hover:bg-red-50"
                        data-ocid={`fuso_spec.kelola_groups_button.${ti + 1}`}
                      >
                        <Pencil className="w-3 h-3" /> Kelola Grup
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setTabForm({
                            tabLabel: tab.tabLabel,
                            tabIcon: tab.tabIcon,
                            sortOrder: Number(tab.sortOrder),
                          });
                          const matchingTab = tabs.find((t) => t.id === tab.id);
                          setEditingTab(
                            matchingTab
                              ? {
                                  id: matchingTab.id,
                                  vehicleId: BigInt(vehicleId ?? "0"),
                                  tabLabel: matchingTab.tabLabel,
                                  tabIcon: matchingTab.tabIcon,
                                  sortOrder: matchingTab.sortOrder,
                                  createdAt: 0n,
                                  updatedAt: 0n,
                                }
                              : null,
                          );
                          setShowTabForm(true);
                        }}
                        className="p-1.5 border border-[#e5e7eb] hover:bg-[#f9f9f9]"
                        data-ocid={`fuso_spec.edit_tab_button.${ti + 1}`}
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteTab(tab)}
                        className="p-1.5 border border-red-200 text-red-500 hover:bg-red-50"
                        data-ocid={`fuso_spec.delete_tab_button.${ti + 1}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Tab Form */}
      {showTabForm && (
        <InlineForm
          title={editingTab ? "Edit Tab" : "Tambah Tab Baru"}
          onClose={() => {
            setShowTabForm(false);
            setEditingTab(null);
          }}
          onSubmit={handleTabSubmit}
        >
          <FormRow label="Label Tab">
            <Input
              value={tabForm.tabLabel}
              onChange={(e) =>
                setTabForm((f) => ({ ...f, tabLabel: e.target.value }))
              }
              placeholder="Contoh: Spesifikasi, Harga"
              data-ocid="fuso_spec.tab_label_input"
            />
          </FormRow>
          <FormRow label="Icon (Font Awesome class)">
            <Input
              value={tabForm.tabIcon}
              onChange={(e) =>
                setTabForm((f) => ({ ...f, tabIcon: e.target.value }))
              }
              placeholder="Contoh: fas fa-list-check"
            />
          </FormRow>
          <FormRow label="Sort Order">
            <Input
              type="number"
              value={tabForm.sortOrder}
              onChange={(e) =>
                setTabForm((f) => ({ ...f, sortOrder: Number(e.target.value) }))
              }
            />
          </FormRow>
        </InlineForm>
      )}
    </div>
  );
}

// ─── Small helper components ──────────────────────────────────────────────────

function Breadcrumb({
  parts,
}: { parts: Array<{ label: string; onClick?: () => void }> }) {
  return (
    <div className="flex items-center gap-2 mb-4 text-sm text-[#888]">
      {parts.map((p, i) => (
        <span key={p.label ?? String(i)} className="flex items-center gap-2">
          {i > 0 && <ChevronRight className="w-3 h-3" />}
          {p.onClick ? (
            <button
              type="button"
              onClick={p.onClick}
              className="hover:text-[#CC0000] transition-colors"
            >
              {p.label}
            </button>
          ) : (
            <span className="text-[#1a1c1e] font-semibold">{p.label}</span>
          )}
        </span>
      ))}
    </div>
  );
}

function InlineForm({
  title,
  onClose,
  onSubmit,
  children,
}: {
  title: string;
  onClose: () => void;
  onSubmit: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#e5e7eb] bg-[#f9f9f9]">
          <h3 className="font-bold text-[#1a1c1e]">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 hover:bg-[#f0f0f0]"
            aria-label="Tutup"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>
        <div className="px-5 py-4 space-y-4">{children}</div>
        <div className="px-5 py-3 border-t border-[#e5e7eb] flex justify-end gap-2">
          <Button type="button" variant="outline" onClick={onClose}>
            Batal
          </Button>
          <Button
            type="button"
            className="bg-[#CC0000] hover:bg-[#aa0000] text-white"
            onClick={onSubmit}
            data-ocid="fuso_spec.form_submit_button"
          >
            Simpan
          </Button>
        </div>
      </div>
    </div>
  );
}

function FormRow({
  label,
  children,
}: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <Label className="text-xs font-semibold uppercase tracking-wide text-[#888] mb-1 block">
        {label}
      </Label>
      {children}
    </div>
  );
}
